import { randomBytes } from "node:crypto";
import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { expect, test } from "@playwright/test";
import type { Page } from "@playwright/test";
import application from "../package.json" with { type: "json" };

const address = "https://github.com/RepoAcademy/fixture";
const repoApi = "https://api.github.com/repos/RepoAcademy/fixture";
const raw = "https://raw.githubusercontent.com/RepoAcademy/fixture";
const sha = "a".repeat(40);
const require = createRequire(import.meta.url);
const fixtures = join(
  dirname(require.resolve("@repoacademy/spec/package.json")),
  "conformance/valid/curso-minimo",
);
const cors = { "access-control-allow-origin": "*" };
const fixturePort = Number(process.env.PLAYWRIGHT_PORT ?? 43173) + 1;
const probe = `http://127.0.0.1:${fixturePort}/e2e/fixtures/content.html`;
const files = [
  "repoacademy.json",
  "courses/fundamentos/course.json",
  "modules/primeiros-passos.json",
  "lessons/rede-local.json",
  "lessons/rede-local.md",
  "lessons/enderecos.json",
  "lessons/enderecos.md",
];

function record(path: string) {
  return readFile(join(fixtures, path), "utf8").then(
    (value) => JSON.parse(value) as Record<string, unknown>,
  );
}

async function stubRepository(page: Page, pinned?: string) {
  const paths: string[] = [];
  const requests: string[] = [];
  const privacy: string[] = [];
  const replacements = new Map<string, string | number>();
  const revision = { sha, pinned };

  await page.route(`${repoApi}**`, async (route) => {
    const url = route.request().url();
    requests.push(url);
    expect(
      pinned ? [repoApi] : [repoApi, `${repoApi}/git/ref/heads/main`],
    ).toContain(url);
    const headers = await route.request().allHeaders();
    privacy.push(
      headers.authorization ?? "",
      headers.cookie ?? "",
      headers.referer ?? "",
    );
    await route.fulfill({
      json:
        url === repoApi
          ? {
              id: 123,
              full_name: "RepoAcademy/fixture",
              default_branch: "main",
              private: false,
            }
          : {
              ref: "refs/heads/main",
              object: { type: "commit", sha: revision.sha },
            },
      headers: cors,
    });
  });
  await page.route(`${raw}/**`, async (route) => {
    expect(route.request().url()).toContain(
      `${raw}/${revision.pinned ?? revision.sha}/`,
    );
    const path = new URL(route.request().url()).pathname
      .split("/")
      .slice(4)
      .join("/");
    expect(files.includes(path) || replacements.has(path)).toBe(true);
    paths.push(path);
    const headers = await route.request().allHeaders();
    privacy.push(
      headers.authorization ?? "",
      headers.cookie ?? "",
      headers.referer ?? "",
    );
    const replacement = replacements.get(path);
    if (typeof replacement === "number") {
      await route.fulfill({ status: replacement, headers: cors });
    } else {
      await route.fulfill({
        body: replacement ?? (await readFile(join(fixtures, path))),
        headers: cors,
      });
    }
  });
  return { paths, privacy, replacements, revision, requests };
}

async function stubCatalog(
  page: Page,
  overrides: Record<string, unknown> = {},
) {
  const name = "RepoAcademy/repoacademy-catalog";
  const api = `https://api.github.com/repos/${name}`;
  const catalog = {
    sha: "b".repeat(40),
    invalid: false,
    downloads: 0,
    checks: 0,
  };
  const reviewedAt = "2026-12-10T14:45:10Z";
  const {
    id,
    schemaVersion,
    contentVersion,
    title,
    description,
    language,
    authors,
    license,
  } = await record("repoacademy.json");
  await page.route(`${api}**`, async (route) => {
    const metadata = route.request().url() === api;
    if (metadata) catalog.checks += 1;
    await route.fulfill({
      headers: cors,
      json: metadata
        ? {
            id: 1491437335,
            full_name: name,
            private: false,
            default_branch: "main",
          }
        : {
            ref: "refs/heads/main",
            object: { type: "commit", sha: catalog.sha },
          },
    });
  });
  await page.route(
    `https://raw.githubusercontent.com/${name}/**`,
    async (route) => {
      expect(route.request().url()).toBe(
        `https://raw.githubusercontent.com/${name}/${catalog.sha}/catalog.json`,
      );
      catalog.downloads += 1;
      await route.fulfill({
        headers: cors,
        json: {
          catalogSchemaVersion: catalog.invalid ? "2.0.0" : "1.0.0",
          updatedAt: reviewedAt,
          entries: [
            {
              schemaVersion,
              contentVersion,
              title,
              description,
              language,
              authors,
              license,
              contentId: id,
              reviewedAt,
              source: {
                provider: "github",
                repositoryId: "123",
                owner: "RepoAcademy",
                repository: "fixture",
                commitSha: sha,
              },
              ...overrides,
            },
          ],
        },
      });
    },
  );
  return catalog;
}

test("descobre o curso recomendado e importa apenas o commit aprovado", async ({
  page,
}) => {
  const catalog = await stubCatalog(page);
  const course = await stubRepository(page, sha);
  course.revision.sha = "c".repeat(40);
  await page.goto("/explorar");
  await expect(
    page.getByRole("link", { name: "Importar de outro repositório" }),
  ).toHaveAttribute("href", "/explorar/importar");
  await page.getByRole("link", { name: "Uma rede pequena" }).click();
  await expect(page).toHaveURL(/\/explorar\/github\/123\/rede-de-exemplo$/);
  await expect(
    page.getByRole("heading", { name: "Uma rede pequena" }),
  ).toBeVisible();
  expect(course.requests).toEqual([]);
  expect(course.paths).toEqual([]);
  await page
    .getByRole("button", { name: "Verificar curso recomendado" })
    .click();
  await expect(page.getByText(sha.slice(0, 12), { exact: true })).toBeVisible();
  expect(course.requests).toEqual([repoApi]);
  await page.getByRole("button", { name: "Adicionar à biblioteca" }).click();
  await expect(
    page.getByText("Conteúdo adicionado à biblioteca."),
  ).toBeVisible();
  await page.getByRole("link", { name: "Voltar ao catálogo" }).click();
  await expect(page.getByText("Na sua biblioteca")).toBeVisible();

  await page.reload();
  await expect(
    page.getByRole("link", { name: "Uma rede pequena" }),
  ).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Atualizar catálogo" }),
  ).toBeEnabled();
  expect(catalog.checks).toBe(1);
  catalog.invalid = true;
  catalog.sha = "d".repeat(40);
  await page.getByRole("button", { name: "Atualizar catálogo" }).click();
  await expect(
    page.getByText(
      "A última consulta falhou. Exibindo o último catálogo validado.",
    ),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Uma rede pequena" }),
  ).toBeVisible();
  expect(catalog.downloads).toBe(2);

  catalog.invalid = false;
  await page.clock.setFixedTime(Date.now() + 25 * 60 * 60 * 1000);
  await page.reload();
  await expect(
    page.getByRole("button", { name: "Atualizar catálogo" }),
  ).toBeEnabled();
  expect(catalog.downloads).toBe(3);
  await expect(
    page.getByText("A última consulta falhou.", { exact: false }),
  ).toHaveCount(0);
});

test("bloqueia a inclusão se o manifesto divergir do catálogo", async ({
  page,
}) => {
  await stubCatalog(page, { title: "Curso com título divergente" });
  await stubRepository(page, sha);
  await page.goto("/explorar/github/123/rede-de-exemplo");
  await expect(
    page.getByRole("heading", { name: "Curso com título divergente" }),
  ).toBeVisible();
  await page
    .getByRole("button", { name: "Verificar curso recomendado" })
    .click();
  await expect(page.getByRole("alert")).toContainText(
    "A revisão do curso não corresponde aos dados do catálogo oficial.",
  );
  await expect(
    page.getByRole("button", { name: "Adicionar à biblioteca" }),
  ).toHaveCount(0);
});

async function openProbe(page: Page) {
  const response = await page.goto(probe);
  expect(await response?.headerValue("content-security-policy")).toContain(
    "script-src 'self'",
  );
  await page.waitForFunction(() => typeof window.contentProbe === "function");
}

test("renderiza Markdown declarativo sob CSP sem consultar o destino externo", async ({
  page,
}) => {
  const external: string[] = [];
  await page.route("https://**/*", async (route) => {
    external.push(route.request().url());
    await route.abort();
  });
  await openProbe(page);
  const markdown = [
    "# Uma rede local",
    "",
    "| Serviço | Porta |",
    "| --- | --- |",
    "| HTTPS | 443 |",
    "",
    "- [x] Conexão ~~temporária~~",
    "",
    "[Documentação][docs]",
    "",
    "[docs]: https://example.org/manual",
    "",
    "```html",
    "<script>exemplo</script>",
    "```",
  ].join("\n");
  expect(
    await page.evaluate((source) => window.renderTheory(source), markdown),
  ).toEqual({ rendered: true });
  await expect(
    page.getByRole("heading", { name: "Uma rede local" }),
  ).toBeVisible();
  await expect(
    page.getByRole("table").getByRole("columnheader", { name: "Porta" }),
  ).toBeVisible();
  const task = page.getByRole("checkbox");
  await expect(task).toBeDisabled();
  await expect(task).toBeChecked();
  const link = page.getByRole("link", { name: "Documentação (link externo)" });
  await expect(link).toHaveAttribute("href", "https://example.org/manual");
  await expect(link).toHaveAttribute("target", "_blank");
  await expect(link).toHaveAttribute("rel", "noopener noreferrer");
  await expect(page.locator("article pre code")).toContainText(
    "<script>exemplo</script>",
  );
  await expect(page.locator("article script")).toHaveCount(0);
  expect(external).toEqual([]);
});

test("HTML, destinos proibidos, imagens e notas não chegam ao renderizador", async ({
  page,
}) => {
  await openProbe(page);
  for (const [source, code] of [
    ['<iframe src="https://example.org"></iframe>', "RACS-SEC-003"],
    ["[Abrir](http://example.org)", "RACS-SEC-002"],
    ["[Abrir](#interno)", "RACS-SEC-002"],
    ["[Abrir][x]\n\n[x]: javascript:alert%281%29", "RACS-SEC-002"],
    ["![Diagrama](https://example.org/figura.png)", "RACS-VER-002"],
    ["Veja a nota[^a].\n\n[^a]: Exemplo", "RACS-VER-002"],
    ["> [!NOTE]\n> Texto", "RACS-VER-002"],
  ] as const) {
    expect(
      await page.evaluate((value) => window.renderTheory(value), source),
    ).toEqual({
      error: { code, file: "lesson.md" },
    });
  }
  await expect(page.locator("article")).toBeEmpty();
});

test("inspeciona o curso teórico fixado por SHA sob a CSP da aplicação", async ({
  page,
}) => {
  const { paths, privacy } = await stubRepository(page);
  const runtimeErrors: string[] = [];
  page.on("pageerror", (error) => runtimeErrors.push(error.message));
  await openProbe(page);
  const result = await page.evaluate(
    (url) => window.contentProbe(url),
    address,
  );
  expect(result).toMatchObject({
    inspection: {
      snapshot: { provider: "github", repositoryId: "123", sha },
      contentId: "rede-de-exemplo",
      courses: [{ id: "fundamentos", modules: 1, lessons: 1 }],
    },
  });
  expect(paths).toHaveLength(5);
  expect(privacy.every((header) => header === "")).toBe(true);
  expect(runtimeErrors).toEqual([]);
});

test("rejeita chave JSON duplicada mesmo quando o ID usa escape", async ({
  page,
}) => {
  const { paths, replacements } = await stubRepository(page);
  const manifest = JSON.stringify(await record("repoacademy.json"));
  replacements.set(
    "repoacademy.json",
    manifest.replace(/^\{/, '{"i\\u0064":"outro-id",'),
  );
  await openProbe(page);
  expect(
    await page.evaluate((url) => window.contentProbe(url), address),
  ).toEqual({
    error: { code: "RACS-SYN-002", file: "repoacademy.json" },
  });
  expect(paths).toEqual(["repoacademy.json"]);
});

test("versões novas e caminhos proibidos param no manifesto", async ({
  page,
}) => {
  const { paths, replacements } = await stubRepository(page);
  const manifest = await record("repoacademy.json");
  await openProbe(page);
  replacements.set(
    "repoacademy.json",
    JSON.stringify({ ...manifest, schemaVersion: "1.1.0" }),
  );
  expect(
    await page.evaluate((url) => window.contentProbe(url), address),
  ).toEqual({
    error: { code: "RACS-VER-001", file: "repoacademy.json" },
  });
  replacements.set(
    "repoacademy.json",
    JSON.stringify({
      ...manifest,
      courses: [{ id: "fundamentos", path: "courses/../fora.json" }],
    }),
  );
  expect(
    await page.evaluate((url) => window.contentProbe(url), address),
  ).toEqual({
    error: { code: "RACS-STR-002", file: "repoacademy.json" },
  });
  expect(paths).toEqual(["repoacademy.json", "repoacademy.json"]);
});

test("um ID referenciado divergente ou uma teoria ausente impede o resultado", async ({
  page,
}) => {
  const { paths, replacements } = await stubRepository(page);
  const lessonPath = "lessons/rede-local.json";
  await openProbe(page);
  replacements.set(
    lessonPath,
    JSON.stringify({ ...(await record(lessonPath)), id: "outro-id" }),
  );
  expect(
    await page.evaluate((url) => window.contentProbe(url), address),
  ).toEqual({
    error: { code: "RACS-SEM-002", file: lessonPath },
  });
  expect(paths).not.toContain("lessons/rede-local.md");
  replacements.delete(lessonPath);
  replacements.set("lessons/rede-local.md", 404);
  expect(
    await page.evaluate((url) => window.contentProbe(url), address),
  ).toEqual({
    error: { code: "RACS-REF-001", file: "lessons/rede-local.md" },
  });
});

test("a inspeção rejeita HTML no arquivo teórico antes de devolver o resumo", async ({
  page,
}) => {
  const { replacements } = await stubRepository(page);
  replacements.set("lessons/rede-local.md", "<script>exemplo</script>");
  await openProbe(page);
  expect(
    await page.evaluate((url) => window.contentProbe(url), address),
  ).toEqual({
    error: { code: "RACS-SEC-003", file: "lessons/rede-local.md" },
  });
});

async function checkLibraryImport(page: Page) {
  await page.goto("/explorar/importar");
  await page.getByLabel("URL do repositório").fill(address);
  await page.getByRole("button", { name: "Verificar conteúdo" }).click();
}

function lessonRoute(revision = sha, lesson = "rede-local") {
  return `/biblioteca/github/123/rede-de-exemplo/${revision}/cursos/fundamentos/aulas/${lesson}`;
}

async function addOptionalLesson(replacements: Map<string, string | number>) {
  const modulePath = "modules/primeiros-passos.json";
  const module = await record(modulePath);
  replacements.set(
    modulePath,
    JSON.stringify({
      ...module,
      lessons: [
        ...(module.lessons as object[]),
        { id: "enderecos", path: "lessons/enderecos.json" },
      ],
    }),
  );
  replacements.set(
    "lessons/enderecos.json",
    JSON.stringify({
      id: "enderecos",
      title: "Endereços na rede",
      revision: 1,
      required: false,
      content: "lessons/enderecos.md",
    }),
  );
  replacements.set(
    "lessons/enderecos.md",
    "Cada dispositivo precisa de um endereço.",
  );
}

async function learningRecords(page: Page) {
  return page.evaluate(
    () =>
      new Promise<{
        progress: {
          status: string;
          snapshotKey: string;
          completedAt?: number;
        }[];
        positions: { lessonId: string }[];
        rewards: { amount: number }[];
      }>((resolve, reject) => {
        const open = indexedDB.open("repoacademy");
        open.onerror = () => reject(open.error);
        open.onsuccess = () => {
          const db = open.result;
          const tx = db.transaction([
            "lessonProgress",
            "studyPositions",
            "xpEvents",
          ]);
          const progress = tx.objectStore("lessonProgress").getAll();
          const positions = tx.objectStore("studyPositions").getAll();
          const rewards = tx.objectStore("xpEvents").getAll();
          tx.oncomplete = () => {
            db.close();
            resolve({
              progress: progress.result,
              positions: positions.result,
              rewards: rewards.result,
            });
          };
          tx.onabort = () => {
            db.close();
            reject(tx.error);
          };
        };
      }),
  );
}

test("salva a posição, conclui em duas abas e concede XP uma vez entre versões", async ({
  page,
  context,
}) => {
  const { replacements, revision } = await stubRepository(page);
  await addOptionalLesson(replacements);
  await checkLibraryImport(page);
  await page
    .getByRole("button", { name: "Adicionar à biblioteca", exact: true })
    .click();
  await expect(
    page.getByText("Conteúdo adicionado à biblioteca."),
  ).toBeVisible();
  await page.goto(lessonRoute());
  const other = await context.newPage();
  await other.goto(lessonRoute());
  const conclude = (tab: Page) =>
    tab.getByRole("button", { name: "Concluir aula" });
  await expect(conclude(page)).toBeEnabled();
  await expect(conclude(other)).toBeEnabled();
  await expect
    .poll(async () => (await learningRecords(page)).positions[0]?.lessonId)
    .toBe("rede-local");
  const opened = await learningRecords(page);
  expect(opened.progress.map((item) => item.status)).toEqual(["in-progress"]);
  expect(opened.rewards).toEqual([]);
  const controls = await Promise.all(
    [page, other].map((tab) => conclude(tab).elementHandle()),
  );
  await Promise.all(
    controls.map((control) =>
      control.evaluate((button: HTMLButtonElement) => button.click()),
    ),
  );
  for (const tab of [page, other])
    await expect(
      tab.getByText("Aula concluída.", { exact: false }),
    ).toBeVisible();
  const completed = await learningRecords(page);
  expect(completed.progress).toHaveLength(1);
  expect(completed.progress[0]?.status).toBe("completed");
  expect(completed.rewards).toEqual([expect.objectContaining({ amount: 10 })]);
  await other.close();
  await page.reload();
  await expect(
    page.getByText("Aula concluída.", { exact: true }),
  ).toBeVisible();
  await page.getByRole("link", { name: "Próxima: Endereços na rede" }).click();
  await expect
    .poll(async () => (await learningRecords(page)).positions[0]?.lessonId)
    .toBe("enderecos");
  await page.getByRole("link", { name: "Voltar ao curso Fundamentos" }).click();
  await expect(
    page.getByText("1 de 1 aulas obrigatórias concluídas"),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Continuar aula: Endereços na rede" }),
  ).toHaveAttribute("href", lessonRoute(sha, "enderecos"));
  await page.goto(lessonRoute(sha, "nao-existe"));
  await expect(page.getByRole("alert")).toContainText(
    "não pertence a esta revisão",
  );
  expect((await learningRecords(page)).positions[0]?.lessonId).toBe(
    "enderecos",
  );

  const manifest = await record("repoacademy.json");
  revision.sha = "b".repeat(40);
  replacements.set(
    "repoacademy.json",
    JSON.stringify({ ...manifest, contentVersion: "1.1.0" }),
  );
  await checkLibraryImport(page);
  await page
    .getByRole("button", { name: "Adicionar à biblioteca", exact: true })
    .click();
  await expect(
    page.getByText("Conteúdo adicionado à biblioteca."),
  ).toBeVisible();
  await page.goto(lessonRoute(revision.sha));
  await conclude(page).click();
  await expect(
    page.getByText("Aula concluída.", { exact: true }),
  ).toBeVisible();
  const acrossVersions = await learningRecords(page);
  expect(acrossVersions.progress).toHaveLength(3);
  expect(
    acrossVersions.progress.filter((item) => item.status === "completed"),
  ).toHaveLength(2);
  expect(acrossVersions.rewards).toHaveLength(1);
});

test("reverte posição e XP quando falha a gravação e permite tentar de novo", async ({
  page,
}) => {
  await page.addInitScript(() => {
    const originalPut = IDBObjectStore.prototype.put;
    const originalAdd = IDBObjectStore.prototype.add;
    IDBObjectStore.prototype.put = function (value, key) {
      if (
        this.name === "studyPositions" &&
        sessionStorage.getItem("failPosition")
      )
        throw new DOMException("Falha de teste", "QuotaExceededError");
      return originalPut.call(this, value, key);
    };
    IDBObjectStore.prototype.add = function (value, key) {
      if (this.name === "xpEvents" && sessionStorage.getItem("failReward"))
        throw new DOMException("Falha de teste", "QuotaExceededError");
      return originalAdd.call(this, value, key);
    };
  });
  await stubRepository(page);
  await checkLibraryImport(page);
  await page
    .getByRole("button", { name: "Adicionar à biblioteca", exact: true })
    .click();
  await expect(
    page.getByText("Conteúdo adicionado à biblioteca."),
  ).toBeVisible();
  await page.evaluate(() => {
    sessionStorage.setItem("failPosition", "1");
    sessionStorage.setItem("failReward", "1");
  });
  await page.goto(lessonRoute());
  await expect(page.getByRole("alert")).toContainText(
    "A posição de estudo não foi salva",
  );
  await expect(
    page.getByRole("heading", { name: "Uma rede local", level: 2 }),
  ).toBeVisible();
  expect((await learningRecords(page)).positions).toEqual([]);
  expect((await learningRecords(page)).progress).toEqual([]);
  const conclude = page.getByRole("button", { name: "Concluir aula" });
  await conclude.click();
  await expect(
    page.getByText("Não foi possível salvar a conclusão. Tente novamente."),
  ).toBeVisible();
  expect(await learningRecords(page)).toEqual({
    progress: [],
    positions: [],
    rewards: [],
  });
  await page.evaluate(() => {
    sessionStorage.removeItem("failPosition");
    sessionStorage.removeItem("failReward");
  });
  await page.reload();
  await expect
    .poll(async () => (await learningRecords(page)).positions.length)
    .toBe(1);
  await conclude.click();
  await expect(
    page.getByText("Aula concluída. +10 XP", { exact: true }),
  ).toBeVisible();
});

test("confirmar importa uma vez, atualiza outra aba e permite readição", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await stubRepository(page);
  await checkLibraryImport(page);
  await expect(
    page.getByRole("heading", { name: "Uma rede pequena" }),
  ).toBeFocused();
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(390);

  const second = await page.context().newPage();
  await second.goto("/biblioteca");
  await expect(second.getByText("Sua biblioteca está vazia.")).toBeVisible();
  await page
    .getByRole("button", { name: "Adicionar à biblioteca", exact: true })
    .click();
  await expect(page.getByRole("status")).toContainText("Conteúdo adicionado");
  const title = second.getByRole("heading", { name: "Uma rede pequena" });
  await expect(title).toHaveCount(1);
  await second.reload();
  await expect(title).toHaveCount(1);

  await checkLibraryImport(page);
  await expect(page.getByRole("status")).toContainText(
    "já está na sua biblioteca",
  );
  await expect(
    page.getByRole("button", { name: "Adicionar à biblioteca", exact: true }),
  ).toHaveCount(0);
  await expect(title).toHaveCount(1);
  await second.getByRole("button", { name: "Remover da biblioteca" }).click();
  await second.getByRole("button", { name: "Confirmar remoção" }).click();
  await expect(second.getByText("Sua biblioteca está vazia.")).toBeVisible();
  await expect(second.getByText("Conteúdos removidos (1)")).toBeVisible();
  await checkLibraryImport(page);
  await page.getByRole("button", { name: "Readicionar à biblioteca" }).click();
  await expect(page.getByRole("status")).toContainText("Conteúdo readicionado");
  await expect(title).toHaveCount(1);
});

test("uma versão inválida ou com SHA conflitante preserva a anterior", async ({
  page,
}) => {
  const { replacements, revision } = await stubRepository(page);
  await checkLibraryImport(page);
  await page
    .getByRole("button", { name: "Adicionar à biblioteca", exact: true })
    .click();
  await expect(page.getByRole("status")).toContainText("Conteúdo adicionado");

  revision.sha = "b".repeat(40);
  replacements.set(
    "lessons/rede-local.md",
    '<iframe src="https://example.org"></iframe>',
  );
  await checkLibraryImport(page);
  await expect(page.getByRole("alert")).toContainText("HTML do autor");
  replacements.delete("lessons/rede-local.md");
  await checkLibraryImport(page);
  await expect(page.getByRole("status")).toContainText(
    "versão com outro commit",
  );
  await expect(
    page.getByRole("button", { name: "Adicionar à biblioteca", exact: true }),
  ).toHaveCount(0);

  const manifest = await record("repoacademy.json");
  replacements.set(
    "repoacademy.json",
    JSON.stringify({ ...manifest, contentVersion: "1.1.0" }),
  );
  await checkLibraryImport(page);
  await expect(page.getByRole("status")).toContainText(
    "As duas versões ficarão disponíveis",
  );
  await page
    .getByRole("button", { name: "Adicionar à biblioteca", exact: true })
    .click();
  await expect(page.getByRole("status")).toContainText("Conteúdo adicionado");
  await page.getByRole("link", { name: "Abrir biblioteca" }).click();
  const active = page.getByRole("list", { name: "Conteúdos ativos" });
  await expect(
    active.getByRole("heading", { name: "Uma rede pequena" }),
  ).toHaveCount(2);
  await expect(active.getByText(/Versão 1\.0\.0/)).toBeVisible();
  await expect(active.getByText(/Versão 1\.1\.0/)).toBeVisible();
});

test("uma falha de escrita reverte referência, caches e entrada no IndexedDB", async ({
  page,
}) => {
  await page.addInitScript(() => {
    const add = IDBObjectStore.prototype.add;
    IDBObjectStore.prototype.add = function (value, key) {
      if (this.name === "libraryEntries")
        throw new DOMException("Falha de quota simulada", "QuotaExceededError");
      return add.call(this, value, key);
    };
  });
  await stubRepository(page);
  await checkLibraryImport(page);
  await page
    .getByRole("button", { name: "Adicionar à biblioteca", exact: true })
    .click();
  await expect(page.getByRole("alert")).toContainText(
    "Não foi possível salvar",
  );
  const counts = await page.evaluate(
    () =>
      new Promise<number[]>((resolve, reject) => {
        const request = indexedDB.open("repoacademy");
        request.onerror = () => reject(request.error);
        request.onsuccess = () => {
          const db = request.result;
          const stores = [
            "contentReferences",
            "libraryEntries",
            "manifestCache",
            "resourceCache",
          ];
          const transaction = db.transaction(stores, "readonly");
          const counters = stores.map((store) =>
            transaction.objectStore(store).count(),
          );
          transaction.oncomplete = () => {
            db.close();
            resolve(counters.map((counter) => counter.result));
          };
          transaction.onabort = () => {
            db.close();
            reject(transaction.error);
          };
        };
      }),
  );
  expect(counts).toEqual([0, 0, 0, 0]);
});

test("sob pressão de quota descarta primeiro o arquivo mais antigo da inclusão removida", async ({
  page,
}) => {
  await page.addInitScript(() => {
    const estimate = navigator.storage.estimate.bind(navigator.storage);
    navigator.storage.estimate = async () => {
      const headroom = sessionStorage.getItem("cache-budget");
      return headroom === null
        ? estimate()
        : { quota: 2_500_000, usage: 2_000_000 - Number(headroom) };
    };
  });
  const { replacements, revision } = await stubRepository(page);
  const manifest = await record("repoacademy.json");
  const add = () =>
    page.getByRole("button", { name: "Adicionar à biblioteca", exact: true });
  async function save() {
    await checkLibraryImport(page);
    await add().click();
    await expect(
      page.getByRole("status").filter({ hasText: "Conteúdo adicionado" }),
    ).toBeVisible();
  }
  await save();
  await page.getByRole("link", { name: "Abrir biblioteca" }).click();
  await page.getByRole("button", { name: "Remover da biblioteca" }).click();
  await page.getByRole("button", { name: "Confirmar remoção" }).click();
  await expect(page.getByRole("status")).toContainText(
    "Conteúdo removido da biblioteca.",
  );
  revision.sha = "b".repeat(40);
  replacements.set(
    "repoacademy.json",
    JSON.stringify({ ...manifest, contentVersion: "1.1.0" }),
  );
  await save();

  const firstKey = JSON.stringify(["github", "123", "rede-de-exemplo", sha]);
  const secondKey = JSON.stringify([
    "github",
    "123",
    "rede-de-exemplo",
    revision.sha,
  ]);
  const oldest = "lessons/rede-local.md";
  const seed = ({
    firstKey,
    secondKey,
    oldest,
  }: {
    firstKey: string;
    secondKey: string;
    oldest: string;
  }) =>
    new Promise<number>((resolve, reject) => {
      const request = indexedDB.open("repoacademy");
      request.onerror = () => reject(request.error);
      request.onsuccess = () => {
        const db = request.result;
        const tx = db.transaction(
          ["resourceCache", "manifestCache"],
          "readwrite",
        );
        const files = tx.objectStore("resourceCache");
        const removed = files.get([firstKey, oldest]);
        const active = files.get([secondKey, oldest]);
        const rows = files.index("snapshotKey").getAll(secondKey);
        const manifest = tx.objectStore("manifestCache").get(secondKey);
        removed.onsuccess = () =>
          files.put({ ...removed.result, lastAccessedAt: 2 });
        active.onsuccess = () =>
          files.put({ ...active.result, lastAccessedAt: 1 });
        tx.oncomplete = () => {
          db.close();
          resolve(
            rows.result.reduce(
              (bytes, row) => bytes + row.byteLength,
              manifest.result.byteLength,
            ),
          );
        };
        tx.onabort = () => {
          db.close();
          reject(tx.error);
        };
      };
    });
  const bytes = await page.evaluate(seed, { firstKey, secondKey, oldest });
  await page.evaluate(
    (headroom) => sessionStorage.setItem("cache-budget", String(headroom)),
    bytes - 1,
  );
  revision.sha = "c".repeat(40);
  replacements.set(
    "repoacademy.json",
    JSON.stringify({ ...manifest, contentVersion: "1.2.0" }),
  );
  await save();

  const state = await page.evaluate(
    ({ firstKey, secondKey, oldest }) =>
      new Promise((resolve, reject) => {
        const request = indexedDB.open("repoacademy");
        request.onerror = () => reject(request.error);
        request.onsuccess = () => {
          const db = request.result;
          const tx = db.transaction(
            [
              "resourceCache",
              "manifestCache",
              "systemMetadata",
              "libraryEntries",
              "contentReferences",
            ],
            "readonly",
          );
          const removed = tx
            .objectStore("resourceCache")
            .get([firstKey, oldest]);
          const active = tx
            .objectStore("resourceCache")
            .get([secondKey, oldest]);
          const files = tx.objectStore("resourceCache").getAll();
          const manifests = tx.objectStore("manifestCache").getAll();
          const bytes = tx
            .objectStore("systemMetadata")
            .get("contentCacheBytes");
          const entry = tx.objectStore("libraryEntries").get(firstKey);
          const references = tx.objectStore("contentReferences").count();
          tx.oncomplete = () => {
            db.close();
            const actual = [...files.result, ...manifests.result].reduce(
              (sum, record) => sum + record.byteLength,
              0,
            );
            resolve({
              removedFile: Boolean(removed.result),
              activeFile: Boolean(active.result),
              removedStatus: entry.result.status,
              references: references.result,
              balanced: actual === bytes.result.value,
            });
          };
          tx.onabort = () => {
            db.close();
            reject(tx.error);
          };
        };
      }),
    { firstKey, secondKey, oldest },
  );
  expect(state).toEqual({
    removedFile: false,
    activeFile: true,
    removedStatus: "removed",
    references: 3,
    balanced: true,
  });
});

test("aceita Markdown de 512 KiB e rejeita um byte além do limite", async ({
  page,
}) => {
  const { replacements } = await stubRepository(page);
  const markdown = "lessons/rede-local.md";
  const limit = 512 * 1024;
  replacements.set(markdown, "a".repeat(limit));
  await checkLibraryImport(page);
  await expect(
    page.getByRole("button", { name: "Adicionar à biblioteca" }),
  ).toBeEnabled();
  replacements.set(markdown, "a".repeat(limit + 1));
  await checkLibraryImport(page);
  await expect(page.getByRole("alert")).toContainText(
    "O arquivo excede o limite de bytes.",
  );
  await expect(
    page.getByRole("button", { name: "Adicionar à biblioteca" }),
  ).toHaveCount(0);
});

test("quota do navegador reverte a importação e preserva a revisão já salva", async ({
  page,
  context,
  browserName,
}) => {
  test.skip(browserName !== "chromium", "A cota nativa é controlada via CDP.");
  await page.addInitScript(() => {
    // Exercise the storage engine's limit independently of the application's estimate.
    navigator.storage.estimate = async () => ({});
    const transaction = IDBDatabase.prototype.transaction;
    IDBDatabase.prototype.transaction = function (
      ...args: Parameters<typeof transaction>
    ) {
      const tx = transaction.apply(this, args);
      tx.addEventListener("abort", () => {
        if (tx.error?.name === "QuotaExceededError") {
          const previous = Number(
            sessionStorage.getItem("nativeQuotaAborts") || 0,
          );
          sessionStorage.setItem("nativeQuotaAborts", String(previous + 1));
        }
      });
      return tx;
    };
  });
  const { replacements, revision } = await stubRepository(page);
  await page.goto("/");
  const origin = new URL(page.url()).origin;
  const cdp = await context.newCDPSession(page);
  await cdp.send("Storage.overrideQuotaForOrigin", {
    origin,
    quotaSize: 256 * 1024,
  });
  await checkLibraryImport(page);
  const add = () =>
    page.getByRole("button", { name: "Adicionar à biblioteca", exact: true });
  await expect(add()).toBeEnabled();
  await add().click();
  await expect(page.getByRole("status")).toContainText("Conteúdo adicionado");
  revision.sha = "b".repeat(40);
  const manifest = await record("repoacademy.json");
  replacements.set(
    "repoacademy.json",
    JSON.stringify({ ...manifest, contentVersion: "1.1.0" }),
  );
  replacements.set(
    "lessons/rede-local.md",
    randomBytes(384 * 1024).toString("base64"),
  );
  await checkLibraryImport(page);
  await expect(add()).toBeEnabled();

  try {
    await add().click();
    await expect(page.getByRole("alert")).toContainText(
      "Não foi possível salvar",
    );
    const aborts = await page.evaluate(() =>
      Number(sessionStorage.getItem("nativeQuotaAborts") || 0),
    );
    expect(aborts).toBe(2);
    await page.getByRole("link", { name: "Biblioteca", exact: true }).click();
    await expect(
      page.getByRole("link", { name: "Uma rede pequena" }),
    ).toHaveCount(1);
    await expect(page.getByText(/Versão 1\.0\.0/)).toBeVisible();
    await expect(page.getByText(/Versão 1\.1\.0/)).toHaveCount(0);
  } finally {
    await cdp.send("Storage.overrideQuotaForOrigin", { origin });
  }
  await page.goto(
    `/biblioteca/github/123/rede-de-exemplo/${sha}/cursos/fundamentos/aulas/rede-local`,
  );
  await expect(
    page.getByRole("heading", { level: 2, name: "Uma rede local" }),
  ).toBeVisible();
});

test("abre cursos e aulas salvos, conserva a revisão e reage à remoção em outra aba", async ({
  page,
}) => {
  const { paths, privacy, replacements } = await stubRepository(page);
  await addOptionalLesson(replacements);

  await checkLibraryImport(page);
  await page
    .getByRole("button", { name: "Adicionar à biblioteca", exact: true })
    .click();
  await expect(page.getByRole("status")).toContainText("Conteúdo adicionado");
  const importedPaths = paths.length;
  const importedRequests = privacy.length;

  await page.getByRole("link", { name: "Abrir biblioteca" }).click();
  await page.getByRole("link", { name: "Uma rede pequena" }).click();
  await expect(page).toHaveURL(
    new RegExp(`/biblioteca/github/123/rede-de-exemplo/${sha}$`),
  );
  await page.getByRole("link", { name: "Fundamentos", exact: true }).click();
  await expect(page.getByText("Opcional")).toBeVisible();
  await page.getByRole("link", { name: "O que é uma rede local?" }).click();
  await expect(
    page.getByRole("heading", { level: 1, name: "O que é uma rede local?" }),
  ).toBeFocused();
  await expect(
    page.getByRole("heading", { level: 2, name: "Uma rede local" }),
  ).toBeVisible();
  await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
  await page.getByRole("link", { name: "Próxima: Endereços na rede" }).click();
  await page.reload();
  await expect(
    page.getByText("Cada dispositivo precisa de um endereço."),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Anterior: O que é uma rede local?" }),
  ).toBeVisible();
  expect(paths).toHaveLength(importedPaths);
  expect(privacy).toHaveLength(importedRequests);

  const other = await page.context().newPage();
  await other.goto("/biblioteca");
  await other.getByRole("button", { name: "Remover da biblioteca" }).click();
  await other.getByRole("button", { name: "Confirmar remoção" }).click();
  await expect(page.getByRole("alert")).toHaveText(
    "Esta revisão foi removida da sua biblioteca.",
  );
  await expect(
    page.getByText("Cada dispositivo precisa de um endereço."),
  ).toHaveCount(0);
});

test("rejeita Markdown corrompido e recupera apenas o arquivo no SHA salvo", async ({
  page,
}) => {
  const { paths, requests, replacements, revision } =
    await stubRepository(page);
  await checkLibraryImport(page);
  await page
    .getByRole("button", { name: "Adicionar à biblioteca", exact: true })
    .click();
  await expect(page.getByRole("status")).toContainText("Conteúdo adicionado");
  await page.evaluate(
    (revision) =>
      new Promise<void>((resolve, reject) => {
        const request = indexedDB.open("repoacademy");
        request.onerror = () => reject(request.error);
        request.onsuccess = () => {
          const db = request.result;
          const transaction = db.transaction("resourceCache", "readwrite");
          const cache = transaction.objectStore("resourceCache");
          const snapshotKey = JSON.stringify([
            "github",
            "123",
            "rede-de-exemplo",
            revision,
          ]);
          const lookup = cache.get([snapshotKey, "lessons/rede-local.md"]);
          lookup.onsuccess = () => {
            cache.put({
              ...lookup.result,
              payload: '<iframe src="https://example.org"></iframe>',
            });
          };
          transaction.oncomplete = () => {
            db.close();
            resolve();
          };
          transaction.onabort = () => {
            db.close();
            reject(transaction.error);
          };
        };
      }),
    sha,
  );
  await page.goto(
    `/biblioteca/github/123/rede-de-exemplo/${sha}/cursos/fundamentos/aulas/rede-local`,
  );
  await expect(page.getByRole("alert")).toContainText(
    "Os arquivos desta revisão não estão disponíveis",
  );
  await expect(page.locator("iframe")).toHaveCount(0);
  const before = paths.length;
  const beforeRest = requests.length;
  revision.pinned = sha;
  revision.sha = "b".repeat(40);
  const recover = page.getByRole("button", {
    name: "Recuperar arquivos da revisão",
  });
  const markdown = "lessons/rede-local.md";
  replacements.set(markdown, "<iframe>Recurso inválido</iframe>");
  await recover.click();
  await expect(
    page.getByRole("alert").filter({ hasText: "HTML do autor" }),
  ).toBeVisible();
  await expect(page.locator("iframe")).toHaveCount(0);
  await expect(recover).toBeEnabled();
  replacements.delete(markdown);
  await recover.click();
  await expect(
    page.getByRole("heading", { name: "Uma rede local", level: 2 }),
  ).toBeVisible();
  expect(paths.slice(before)).toEqual([markdown, markdown]);
  expect(requests.slice(beforeRest)).toEqual([repoApi, repoApi]);
  await page.reload();
  await expect(
    page.getByRole("heading", { name: "Uma rede local", level: 2 }),
  ).toBeVisible();
  expect(paths).toHaveLength(before + 2);
});

test("percorre uma trilha fora de ordem e retoma a posição após reabrir", async ({
  page,
  context,
}) => {
  const { replacements } = await stubRepository(page);
  const manifest = await record("repoacademy.json");
  const course = await record("courses/fundamentos/course.json");
  const module = await record("modules/primeiros-passos.json");
  const lesson = await record("lessons/rede-local.json");
  const put = (path: string, data: object) =>
    replacements.set(path, JSON.stringify(data));
  put("repoacademy.json", {
    ...manifest,
    trails: [{ id: "trilha-rede", path: "trilhas/rede.json" }],
    courses: [
      ...(manifest.courses as object[]),
      { id: "aplicacao", path: "courses/aplicacao.json" },
    ],
  });
  put("trilhas/rede.json", {
    id: "trilha-rede",
    title: "Trilha de redes",
    description: "Aulas recomendadas da trilha.",
    objectives: ["Praticar"],
    courses: ["aplicacao", "fundamentos"],
  });
  put("courses/aplicacao.json", {
    ...course,
    id: "aplicacao",
    title: "Aplicação",
    modules: [{ id: "pratica", path: "modules/pratica.json" }],
  });
  put("modules/pratica.json", {
    ...module,
    id: "pratica",
    lessons: [{ id: "aplicar", path: "lessons/aplicar.json" }],
  });
  put("lessons/aplicar.json", {
    ...lesson,
    id: "aplicar",
    title: "Aplicar o conteúdo",
  });

  await checkLibraryImport(page);
  await page
    .getByRole("button", { name: "Adicionar à biblioteca", exact: true })
    .click();
  await page.getByRole("link", { name: "Abrir biblioteca" }).click();
  await page.getByRole("link", { name: "Uma rede pequena" }).click();
  await page.getByRole("link", { name: "Trilha de redes" }).click();
  const trailUrl = page.url();
  await expect(
    page.getByRole("heading", { name: "Trilha de redes" }),
  ).toBeFocused();
  await expect(
    page.getByText("0 de 2 aulas obrigatórias concluídas"),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Aula recomendada: Aplicar o conteúdo" }),
  ).toBeVisible();
  await page.getByRole("link", { name: "Fundamentos", exact: true }).click();
  await page.getByRole("link", { name: "O que é uma rede local?" }).click();
  await page.getByRole("button", { name: "Concluir aula" }).click();
  await expect(page.getByText("Aula concluída. +10 XP")).toBeVisible();
  await page.close();
  const reopened = await context.newPage();
  await reopened.goto(trailUrl);
  await expect(
    reopened.getByText("1 de 2 aulas obrigatórias concluídas"),
  ).toBeVisible();
  await reopened
    .getByRole("link", { name: "Continuar aula: O que é uma rede local?" })
    .click();
  await expect(
    reopened.getByText("Aula concluída.", { exact: true }),
  ).toBeVisible();
});

test("carrega YouTube somente por ação, mantém um player e oferece transcrição sem rede", async ({
  page,
  context,
}) => {
  await page.setViewportSize({ width: 360, height: 780 });
  const { replacements } = await stubRepository(page);
  const lesson = await record("lessons/rede-local.json");
  delete lesson.content;
  replacements.set(
    "lessons/rede-local.json",
    JSON.stringify({
      ...lesson,
      videos: [
        {
          id: "primeiro",
          title: "Primeiro vídeo",
          provider: "youtube",
          url: "https://youtu.be/M7lc1UVf-VE?autoplay=1&si=autor",
          durationSeconds: 30,
          startSeconds: 4,
          transcript: "lessons/rede-local.md",
        },
        {
          id: "segundo",
          title: "Segundo vídeo",
          provider: "youtube",
          url: "https://www.youtube.com/watch?v=aqz-KE-bpKQ",
        },
      ],
    }),
  );
  const providerRequests: { url: string; referer?: string }[] = [];
  await page.route("https://www.youtube-nocookie.com/**", async (route) => {
    const request = route.request();
    providerRequests.push({
      url: request.url(),
      referer: (await request.allHeaders()).referer,
    });
    await route.fulfill({
      contentType: "text/html",
      body: "<h1>Player de teste</h1>",
    });
  });
  await checkLibraryImport(page);
  await page
    .getByRole("button", { name: "Adicionar à biblioteca", exact: true })
    .click();
  await expect(
    page.getByText("Conteúdo adicionado à biblioteca."),
  ).toBeVisible();
  const response = await page.goto(lessonRoute());
  expect(await response?.headerValue("content-security-policy")).toContain(
    "frame-src https://www.youtube-nocookie.com",
  );
  const load = page.getByRole("button", {
    name: "Carregar vídeo: Primeiro vídeo",
  });
  await expect(load).toBeVisible();
  await page.getByText("Transcrição", { exact: true }).click();
  await expect(
    page.getByRole("heading", { name: "Uma rede local", level: 2 }),
  ).toBeVisible();
  expect(providerRequests).toEqual([]);
  await context.setOffline(true);
  await load.click();
  await expect(page.getByRole("alert")).toContainText(
    "Não foi possível carregar",
  );
  expect(providerRequests).toEqual([]);
  await context.setOffline(false);

  await load.focus();
  await page.keyboard.press("Enter");
  await expect(
    page
      .frameLocator('iframe[title="YouTube: Primeiro vídeo"]')
      .getByRole("heading", { name: "Player de teste" }),
  ).toBeVisible();
  expect(providerRequests).toEqual([
    {
      url: "https://www.youtube-nocookie.com/embed/M7lc1UVf-VE?playsinline=1&start=4",
      referer: new URL(page.url()).origin + "/",
    },
  ]);
  await page
    .getByRole("button", { name: "Carregar vídeo: Segundo vídeo" })
    .click();
  await expect(page.locator("iframe")).toHaveCount(1);
  await expect(page.locator("iframe")).toHaveAttribute(
    "title",
    "YouTube: Segundo vídeo",
  );
  await page
    .getByRole("button", { name: "Encerrar vídeo: Segundo vídeo" })
    .click();
  await expect(page.locator("iframe")).toHaveCount(0);
  await expect(
    page.getByRole("link", { name: "Abrir no YouTube (nova aba)" }).first(),
  ).toHaveAttribute("href", "https://www.youtube.com/watch?v=M7lc1UVf-VE&t=4");
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(360);
  await page.getByRole("button", { name: "Concluir aula" }).click();
  await expect(page.getByText("Aula concluída. +10 XP")).toBeVisible();
  await page.reload();
  await expect(load).toBeVisible();
  await expect(page.locator("iframe")).toHaveCount(0);
  expect(providerRequests).toHaveLength(2);
});

test("recusa origens de vídeo fora do contrato antes de importar", async ({
  page,
}) => {
  const { replacements } = await stubRepository(page);
  const lesson = await record("lessons/rede-local.json");
  replacements.set(
    "lessons/rede-local.json",
    JSON.stringify({
      ...lesson,
      videos: [
        {
          id: "externo",
          title: "Origem inválida",
          provider: "youtube",
          url: "https://www.youtube.com.example.org/watch?v=M7lc1UVf-VE",
        },
      ],
    }),
  );
  const external: string[] = [];
  await page.route("https://www.youtube.com.example.org/**", async (route) => {
    external.push(route.request().url());
    await route.abort();
  });
  await checkLibraryImport(page);
  await expect(page.getByRole("alert")).toContainText(
    "Estrutura RACS inválida",
  );
  await expect(
    page.getByRole("button", { name: "Adicionar à biblioteca" }),
  ).toHaveCount(0);
  expect(external).toEqual([]);
});

const quizLesson = `/biblioteca/github/123/rede-de-exemplo/${sha}/cursos/fundamentos/aulas/rede-local`;
const quizActivity = quizLesson + "/atividades/exercicio";
const quizFile = "activities/exercicio.json";

function sampleQuiz() {
  return {
    id: "exercicio",
    title: "Revisão de redes",
    questions: [
      {
        id: "rede",
        revision: 1,
        type: "multiple-choice",
        statement: "Qual opção representa uma rede local?",
        options: [
          { id: "lan", text: "LAN" },
          { id: "wan", text: "WAN" },
        ],
        correctOptionId: "lan",
        hint: "Pense na abrangência da rede.",
        explanation: "LAN indica uma rede de alcance local.",
      },
      {
        id: "alcance",
        revision: 1,
        type: "true-false",
        statement: "Uma LAN pode conectar computadores da mesma sala.",
        correctAnswer: true,
      },
    ],
  };
}

async function installQuiz(
  page: Page,
  activity = sampleQuiz(),
  onlyActivity = false,
) {
  const { replacements } = await stubRepository(page);
  const lesson = await record("lessons/rede-local.json");
  if (onlyActivity) delete lesson.content;
  replacements.set(
    "lessons/rede-local.json",
    JSON.stringify({
      ...lesson,
      activities: [{ id: "exercicio", path: quizFile }],
    }),
  );
  replacements.set(quizFile, JSON.stringify(activity));
  await checkLibraryImport(page);
}

async function startQuizInBrowser(page: Page) {
  await page
    .getByRole("button", { name: "Adicionar à biblioteca", exact: true })
    .click();
  await expect(
    page.getByText("Conteúdo adicionado à biblioteca."),
  ).toBeVisible();
  await page.goto(quizLesson);
  await page.getByRole("link", { name: "Revisão de redes" }).click();
  await page.getByRole("button", { name: "Iniciar questionário" }).click();
  await expect(
    page.getByRole("heading", { name: "Questão 1 de 2" }),
  ).toBeVisible();
}

test("corrige após confirmar, retoma o rascunho e preserva o resultado ao repetir", async ({
  page,
}) => {
  await installQuiz(page, sampleQuiz(), true);
  await startQuizInBrowser(page);
  const firstSession = page.url();
  await expect(page.getByText("Gabarito", { exact: true })).toHaveCount(0);
  await page.getByRole("button", { name: "Mostrar dica" }).click();
  await expect(page.getByText("Pense na abrangência da rede.")).toBeVisible();
  await page.getByRole("radio", { name: "WAN", exact: true }).check();
  await expect(
    page.getByRole("button", { name: "Confirmar resposta" }),
  ).toBeEnabled();
  await page.reload();
  await expect(
    page.getByRole("radio", { name: "WAN", exact: true }),
  ).toBeChecked();
  await expect(page.getByText("Gabarito", { exact: true })).toHaveCount(0);
  await page.getByRole("button", { name: "Confirmar resposta" }).click();
  await expect(page.getByText("Resposta incorreta.")).toBeVisible();
  await expect(
    page.getByText("LAN indica uma rede de alcance local."),
  ).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Finalizar questionário" }),
  ).toBeDisabled();
  await page.getByRole("button", { name: "Próxima questão" }).click();
  await page.getByRole("radio", { name: "Verdadeiro", exact: true }).check();
  await expect(
    page.getByRole("button", { name: "Confirmar resposta" }),
  ).toBeEnabled();
  await page.getByRole("link", { name: "Voltar à atividade" }).click();
  await page.getByRole("link", { name: "Retomar questionário" }).click();
  await expect(
    page.getByRole("heading", { name: "Questão 2 de 2" }),
  ).toBeVisible();
  await expect(
    page.getByRole("radio", { name: "Verdadeiro", exact: true }),
  ).toBeChecked();
  await page.getByRole("button", { name: "Confirmar resposta" }).click();
  await expect(
    page.getByText("Resposta correta.", { exact: true }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Finalizar questionário" }).click();
  await expect(page).toHaveURL(firstSession + "/resultado");
  await expect(page.getByText("Aproveitamento: 50%")).toBeVisible();
  await page.getByRole("button", { name: "Refazer questionário" }).click();
  await expect(
    page.getByRole("heading", { name: "Questão 1 de 2" }),
  ).toBeVisible();
  expect(page.url()).not.toBe(firstSession);
  await page.getByRole("button", { name: "Abandonar questionário" }).click();
  await page.getByRole("button", { name: "Confirmar abandono" }).click();
  await expect(
    page.getByRole("heading", { name: "Sessão abandonada" }),
  ).toBeVisible();
  await expect(page.getByText("Gabarito", { exact: true })).toHaveCount(0);
  await page.goto(quizActivity);
  await expect(page.getByRole("link", { name: /Resultado/ })).toHaveAttribute(
    "href",
    new URL(firstSession).pathname + "/resultado",
  );
  await page.goto(firstSession + "/resultado");
  await expect(page.getByText("Aproveitamento: 50%")).toBeVisible();
  await page.evaluate(
    (file) =>
      new Promise<void>((resolve, reject) => {
        const request = indexedDB.open("repoacademy");
        request.onerror = () => reject(request.error);
        request.onsuccess = () => {
          const db = request.result;
          const tx = db.transaction("resourceCache", "readwrite");
          const cursor = tx.objectStore("resourceCache").openCursor();
          cursor.onsuccess = () => {
            const record = cursor.result;
            if (record) {
              if (record.value.resourcePath === file) record.delete();
              record.continue();
            }
          };
          tx.oncomplete = () => {
            db.close();
            resolve();
          };
          tx.onabort = () => {
            db.close();
            reject(tx.error);
          };
        };
      }),
    quizFile,
  );
  await page.goto(quizActivity);
  await expect(page.getByRole("alert")).toContainText("não estão disponíveis");
  await page.getByRole("link", { name: /Resultado/ }).click();
  await expect(page.getByText("Aproveitamento: 50%")).toBeVisible();
  await expect(
    page.getByText("O conteúdo original está indisponível.", { exact: false }),
  ).toBeVisible();
  await page.getByText("Incorreta · rede", { exact: true }).click();
  await expect(page.getByText("lan", { exact: true })).toBeVisible();
});

test("preserva a seleção após rollback e impede tentativa duplicada entre abas", async ({
  page,
  context,
}) => {
  await context.addInitScript(() => {
    const put = IDBObjectStore.prototype.put;
    IDBObjectStore.prototype.put = function (value, key) {
      if (
        this.name === "quizSessions" &&
        sessionStorage.getItem("blockQuiz") &&
        value?.draftAnswers &&
        Object.keys(value.draftAnswers).length === 0
      ) {
        throw new DOMException("Falha controlada", "QuotaExceededError");
      }
      return put.call(this, value, key);
    };
  });
  await installQuiz(page);
  await startQuizInBrowser(page);
  await page.getByRole("radio", { name: "LAN", exact: true }).check();
  const confirm = page.getByRole("button", { name: "Confirmar resposta" });
  await expect(confirm).toBeEnabled();
  await page.evaluate(() => sessionStorage.setItem("blockQuiz", "1"));
  await confirm.click();
  await expect(page.getByRole("alert")).toContainText("não foi salva");
  await expect(
    page.getByRole("radio", { name: "LAN", exact: true }),
  ).toBeChecked();
  await expect(page.getByText("0 de 2 questões confirmadas")).toBeVisible();
  await page.evaluate(() => sessionStorage.removeItem("blockQuiz"));
  const second = await context.newPage();
  await second.goto(page.url());
  const otherConfirm = second.getByRole("button", {
    name: "Confirmar resposta",
  });
  await expect(otherConfirm).toBeEnabled();
  await Promise.all(
    [confirm, otherConfirm].map((locator) =>
      locator.evaluate((button: HTMLButtonElement) => button.click()),
    ),
  );
  await expect(page.getByText("1 de 2 questões confirmadas")).toBeVisible();
  await expect(second.getByText("1 de 2 questões confirmadas")).toBeVisible();
  await expect(
    page.getByText("Resposta correta.", { exact: true }),
  ).toBeVisible();
  await expect(
    second.getByText("Resposta correta.", { exact: true }),
  ).toBeVisible();
  await second.close();
});

test("rejeita atividade cujo gabarito não refere uma alternativa", async ({
  page,
}) => {
  const activity = sampleQuiz();
  activity.questions[0]!.correctOptionId = "fora-da-lista";
  await installQuiz(page, activity);
  await expect(page.getByRole("alert")).toContainText(
    "IDs das opções ou gabarito inválidos",
  );
  await expect(
    page.getByRole("button", { name: "Adicionar à biblioteca" }),
  ).toHaveCount(0);
});

const cardLesson = `/biblioteca/github/123/rede-de-exemplo/${sha}/cursos/fundamentos/aulas/rede-local`;

async function addCards(replacements: Map<string, string | number>) {
  const lesson = await record("lessons/rede-local.json");
  replacements.set(
    "lessons/rede-local.json",
    JSON.stringify({ ...lesson, flashcards: "cards/rede.json" }),
  );
  replacements.set(
    "cards/rede.json",
    JSON.stringify({
      flashcards: [
        {
          id: "lan",
          revision: 1,
          front: "O que significa LAN?",
          back: "Rede de área local.",
        },
      ],
    }),
  );
}

async function installCards(page: Page) {
  const { replacements } = await stubRepository(page);
  await addCards(replacements);
  await checkLibraryImport(page);
  await page
    .getByRole("button", { name: "Adicionar à biblioteca", exact: true })
    .click();
  await expect(
    page.getByText("Conteúdo adicionado à biblioteca."),
  ).toBeVisible();
  await page.goto(cardLesson);
  await page.getByRole("link", { name: "Abrir cartões da aula" }).click();
}

async function cardRecords(page: Page) {
  return page.evaluate(
    () =>
      new Promise<{
        dueAt: number;
        states: number;
        logs: number;
        xp: number;
        configurations: number;
      }>((resolve, reject) => {
        const request = indexedDB.open("repoacademy");
        request.onerror = () => reject(request.error);
        request.onsuccess = () => {
          const db = request.result;
          const tx = db.transaction([
            "flashcardStates",
            "reviewLogs",
            "xpEvents",
            "schedulerConfigurations",
          ]);
          const state = tx.objectStore("flashcardStates").getAll();
          const logs = tx.objectStore("reviewLogs").count();
          const xp = tx.objectStore("xpEvents").count();
          const configurations = tx
            .objectStore("schedulerConfigurations")
            .count();
          tx.oncomplete = () => {
            db.close();
            resolve({
              dueAt: state.result[0]?.dueAt ?? 0,
              states: state.result.length,
              logs: logs.result,
              xp: xp.result,
              configurations: configurations.result,
            });
          };
          tx.onabort = () => {
            db.close();
            reject(tx.error);
          };
        };
      }),
  );
}

test("estuda cartão novo após revelar e preserva a agenda ao reabrir", async ({
  page,
}) => {
  const now = Date.parse("2026-12-11T12:00:00Z");
  await page.clock.setFixedTime(now);
  await installCards(page);
  await page.getByRole("button", { name: "Estudar cartões novos" }).click();
  await expect(page.getByText("O que significa LAN?")).toBeVisible();
  await expect(page.getByText("Rede de área local.")).toHaveCount(0);
  await page.getByRole("button", { name: "Revelar verso" }).click();
  await expect(page.getByRole("heading", { name: "Verso" })).toBeFocused();
  await expect(page.getByText("Rede de área local.")).toBeVisible();
  expect((await cardRecords(page)).states).toBe(0);
  await page.getByRole("button", { name: "Bom", exact: true }).click();
  await expect(page.getByText(/Avaliação salva/)).toBeVisible();
  const expected = {
    dueAt: now + 600_000,
    states: 1,
    logs: 1,
    xp: 0,
    configurations: 1,
  };
  expect(await cardRecords(page)).toEqual(expected);
  await page.reload();
  await expect(
    page.getByText("Você já estudou os cartões desta aula."),
  ).toBeVisible();
  expect(await cardRecords(page)).toEqual(expected);
});

test("abre a revisão no vencimento, preserva a suspensão e recompensa uma única avaliação regular", async ({
  page,
  context,
}) => {
  await page.addInitScript(() => {
    const add = IDBObjectStore.prototype.add;
    IDBObjectStore.prototype.add = function (value, key) {
      if (
        this.name === "xpEvents" &&
        sessionStorage.getItem("failReviewReward")
      )
        throw new DOMException("Falha de teste", "QuotaExceededError");
      return add.call(this, value, key);
    };
  });
  const now = Date.parse("2026-12-11T12:00:00Z");
  const day = 86_400_000;
  await page.clock.setFixedTime(now);
  await installCards(page);
  await page.getByRole("button", { name: "Estudar cartões novos" }).click();
  await page.getByRole("button", { name: "Revelar verso" }).click();
  await page.getByRole("button", { name: "Fácil", exact: true }).click();
  await expect(page.getByText(/Avaliação salva/)).toBeVisible();
  const before = await cardRecords(page);
  expect(before).toEqual({
    dueAt: now + 8 * day,
    states: 1,
    logs: 1,
    xp: 0,
    configurations: 1,
  });

  await page.getByRole("link", { name: "Revisões desta aula" }).click();
  await expect(page.getByText("0 cartões vencidos · 1 futuro")).toBeVisible();
  await expect(page.getByText("Depois · 1")).toBeVisible();
  await page.clock.setFixedTime(before.dueAt - 1);
  await page.reload();
  await expect(page.getByText("0 cartões vencidos · 1 futuro")).toBeVisible();
  await expect(page.getByRole("link", { name: "Começar revisão" })).toHaveCount(
    0,
  );

  await page.goto("/biblioteca");
  await page.getByRole("button", { name: "Remover da biblioteca" }).click();
  await page.getByRole("button", { name: "Confirmar remoção" }).click();
  await expect(
    page.getByText("Conteúdo removido da biblioteca."),
  ).toBeVisible();
  await page.clock.setFixedTime(before.dueAt);
  await page.goto("/revisoes");
  await expect(page.getByText(/1 cartão suspenso/)).toBeVisible();
  await expect(page.getByText("0 cartões vencidos · 0 futuros")).toBeVisible();
  expect(await cardRecords(page)).toEqual(before);

  await checkLibraryImport(page);
  await page.getByRole("button", { name: /Readicionar à biblioteca/ }).click();
  await expect(
    page.getByText("Conteúdo readicionado à biblioteca."),
  ).toBeVisible();
  await page.goto("/revisoes");
  await expect(page.getByText("1 cartão vencido · 0 futuros")).toBeVisible();
  await page.getByRole("link", { name: "Começar revisão" }).click();
  await page.getByRole("button", { name: "Revelar verso" }).click();
  await page.evaluate(() => sessionStorage.setItem("failReviewReward", "1"));
  await page.getByRole("button", { name: "Errei", exact: true }).click();
  await expect(page.getByRole("alert")).toContainText(
    "A avaliação não foi salva",
  );
  expect(await cardRecords(page)).toEqual(before);
  await page.evaluate(() => sessionStorage.removeItem("failReviewReward"));
  await page.reload();

  const other = await context.newPage();
  await other.clock.setFixedTime(before.dueAt);
  await other.goto(page.url());
  await Promise.all(
    [page, other].map((tab) =>
      tab.getByRole("button", { name: "Revelar verso" }).click(),
    ),
  );
  const again = (tab: Page) =>
    tab.getByRole("button", { name: "Errei", exact: true });
  await Promise.all(
    [page, other].map((tab) =>
      again(tab).evaluate((button: HTMLButtonElement) => button.click()),
    ),
  );
  await expect.poll(async () => (await cardRecords(page)).logs).toBe(2);
  await expect.poll(async () => (await cardRecords(page)).xp).toBe(1);
  await expect
    .poll(async () => {
      const awards = await Promise.all(
        [page, other].map((tab) => tab.getByText(/\+5 XP/).count()),
      );
      return awards.reduce((total, count) => total + count, 0);
    })
    .toBe(1);
  const review = await cardRecords(page);
  expect(review).toEqual({
    ...before,
    dueAt: before.dueAt + 600_000,
    logs: 2,
    xp: 1,
  });
  await other.close();
  await page.clock.setFixedTime(review.dueAt);
  await page.goto("/revisoes");
  await page.getByRole("link", { name: "Começar revisão" }).click();
  await page.getByRole("button", { name: "Revelar verso" }).click();
  await page.getByRole("button", { name: "Bom", exact: true }).click();
  await expect(page.getByText(/Avaliação salva/)).toBeVisible();
  const result = await cardRecords(page);
  expect(result.logs).toBe(3);
  expect(result.xp).toBe(1);
});

test("reconcilia os indicadores do painel e retoma aula e questionário após recarregar", async ({
  page,
  context,
}) => {
  const now = Date.parse("2026-12-11T12:00:00Z");
  await page.clock.setFixedTime(now);
  const { replacements } = await stubRepository(page);
  await addOptionalLesson(replacements);
  const modulePath = "modules/primeiros-passos.json";
  const module = JSON.parse(String(replacements.get(modulePath)));
  module.lessons.push({ id: "topologia", path: "lessons/topologia.json" });
  replacements.set(modulePath, JSON.stringify(module));
  replacements.set(
    "lessons/topologia.json",
    JSON.stringify({
      id: "topologia",
      revision: 1,
      title: "Topologia",
      required: true,
      content: "lessons/topologia.md",
    }),
  );
  replacements.set("lessons/topologia.md", "# Topologia");
  const lesson = await record("lessons/rede-local.json");
  const cardsFile = "cards/rede.json";
  replacements.set(
    "lessons/rede-local.json",
    JSON.stringify({
      ...lesson,
      activities: [{ id: "exercicio", path: quizFile }],
      flashcards: cardsFile,
    }),
  );
  replacements.set(quizFile, JSON.stringify(sampleQuiz()));
  replacements.set(
    cardsFile,
    JSON.stringify({
      flashcards: [
        {
          id: "lan",
          revision: 1,
          front: "O que significa LAN?",
          back: "Rede de área local.",
        },
        {
          id: "wan",
          revision: 1,
          front: "O que significa WAN?",
          back: "Rede de longa distância.",
        },
      ],
    }),
  );
  await checkLibraryImport(page);
  await page
    .getByRole("button", { name: "Adicionar à biblioteca", exact: true })
    .click();
  await expect(
    page.getByText("Conteúdo adicionado à biblioteca."),
  ).toBeVisible();

  await page.goto(lessonRoute(sha, "enderecos"));
  await page.getByRole("button", { name: "Concluir aula" }).click();
  await expect(page.getByText("Aula concluída. +10 XP")).toBeVisible();
  await page.goto(quizLesson);
  await page.getByRole("button", { name: "Concluir aula" }).click();
  await expect(page.getByText("Aula concluída. +10 XP")).toBeVisible();
  await page.getByRole("link", { name: "Revisão de redes" }).click();
  await page.getByRole("button", { name: "Iniciar questionário" }).click();
  await page.getByRole("radio", { name: "LAN", exact: true }).check();
  await page.getByRole("button", { name: "Confirmar resposta" }).click();
  await expect(page.getByText("Resposta correta.")).toBeVisible();
  await page.getByRole("button", { name: "Abandonar questionário" }).click();
  await page.getByRole("button", { name: "Confirmar abandono" }).click();
  await expect(
    page.getByRole("heading", { name: "Sessão abandonada" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Refazer questionário" }).click();
  await expect(
    page.getByRole("heading", { name: "Questão 1 de 2" }),
  ).toBeVisible();
  const sessionUrl = page.url();
  await page.getByRole("radio", { name: "WAN", exact: true }).check();
  await page.getByRole("button", { name: "Confirmar resposta" }).click();
  await expect(page.getByText("Resposta incorreta.")).toBeVisible();
  await page.getByRole("button", { name: "Próxima questão" }).click();
  await page.getByRole("radio", { name: "Verdadeiro", exact: true }).check();
  await expect(
    page.getByRole("button", { name: "Confirmar resposta" }),
  ).toBeEnabled();

  await page.goto(quizLesson);
  await page.getByRole("link", { name: "Abrir cartões da aula" }).click();
  await page.getByRole("button", { name: "Estudar cartões novos" }).click();
  await page.getByRole("button", { name: "Revelar verso" }).click();
  await page.getByRole("button", { name: "Bom", exact: true }).click();
  await page.getByRole("button", { name: "Próximo cartão" }).click();
  await page.getByRole("button", { name: "Estudar cartões novos" }).click();
  await page.getByRole("button", { name: "Revelar verso" }).click();
  await page.getByRole("button", { name: "Fácil", exact: true }).click();
  await expect(page.getByText(/Avaliação salva/)).toBeVisible();

  await page.clock.setFixedTime(now + 600_000);
  await page.goto("/dashboard");
  const expectIndicators = async () => {
    await expect(
      page.getByText("1 de 2 aulas obrigatórias concluídas"),
    ).toBeVisible();
    await expect(
      page.getByText("2 aulas concluídas registradas"),
    ).toBeVisible();
    await expect(page.getByText("50% de acertos")).toBeVisible();
    await expect(
      page.getByText("1 de 2 respostas válidas confirmadas"),
    ).toBeVisible();
    await expect(page.getByText(/1 de 2 respostas confirmadas/)).toBeVisible();
    const review = page.getByRole("region", { name: "Revisões" });
    await expect(review.getByRole("definition")).toHaveText(["1", "1"]);
    await expect(
      review.getByRole("link", { name: "Começar revisão" }),
    ).toHaveAttribute("href", "/revisoes/estudar");
  };
  await expectIndicators();
  await page.reload();
  await expectIndicators();
  await expect(
    page.getByRole("link", { name: "Rever aula concluída" }),
  ).toHaveAttribute("href", quizLesson);
  await page.getByRole("link", { name: "Retomar Revisão de redes" }).click();
  await expect(page).toHaveURL(sessionUrl);
  await expect(
    page.getByRole("heading", { name: "Questão 2 de 2" }),
  ).toBeVisible();
  await expect(
    page.getByRole("radio", { name: "Verdadeiro", exact: true }),
  ).toBeChecked();

  await page.goto("/dashboard");
  const library = await context.newPage();
  await stubRepository(library).then(({ replacements: same }) => {
    for (const [path, body] of replacements) same.set(path, body);
  });
  await library.goto("/biblioteca");
  await library.getByRole("button", { name: "Remover da biblioteca" }).click();
  await library.getByRole("button", { name: "Confirmar remoção" }).click();
  await expect(
    page.getByText("Você não tem conteúdos ativos.", { exact: false }),
  ).toBeVisible();
  await expect(
    page.getByText("Desempenho não disponível.", { exact: false }),
  ).toBeVisible();
  await expect(
    page.getByRole("region", { name: "Revisões" }).getByRole("definition"),
  ).toHaveText(["0", "0"]);
  await expect(
    page.getByRole("link", { name: "Retomar Revisão de redes" }),
  ).toHaveCount(0);
  await checkLibraryImport(library);
  await library
    .getByRole("button", { name: "Readicionar à biblioteca" })
    .click();
  await expectIndicators();
});

test("orienta o primeiro acesso ao painel em uma tela estreita", async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 780 });
  await page.goto("/");
  await page.getByRole("link", { name: "Começar a estudar" }).click();
  await expect(page).toHaveURL(/\/dashboard$/);
  await expect(
    page.getByRole("heading", { name: "Meu aprendizado" }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Explorar cursos" }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Importar conteúdo" }),
  ).toBeVisible();
  await expect(
    page.getByText("Desempenho não disponível.", { exact: false }),
  ).toBeVisible();
  await expect(
    page.getByRole("region", { name: "Revisões" }).getByRole("definition"),
  ).toHaveText(["0", "0"]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    360,
  );
});

test("sinaliza a falha de armazenamento no painel sem exibir números", async ({
  page,
}) => {
  await page.addInitScript(() => {
    Object.defineProperty(IDBFactory.prototype, "open", {
      value: () => {
        throw new DOMException("Armazenamento indisponível.", "SecurityError");
      },
    });
  });
  await page.goto("/dashboard");
  await expect(page.getByRole("alert")).toContainText(
    "Não foi possível ler seus dados",
  );
  await expect(page.getByRole("region", { name: "Revisões" })).toHaveCount(0);
});

test("distingue progresso não aplicável de estrutura indisponível no painel", async ({
  page,
}) => {
  const { replacements } = await stubRepository(page);
  const lesson = await record("lessons/rede-local.json");
  replacements.set(
    "lessons/rede-local.json",
    JSON.stringify({ ...lesson, required: false }),
  );
  await checkLibraryImport(page);
  await page
    .getByRole("button", { name: "Adicionar à biblioteca", exact: true })
    .click();
  await expect(
    page.getByText("Conteúdo adicionado à biblioteca."),
  ).toBeVisible();
  await page.goto("/dashboard");
  await expect(
    page.getByText("Progresso não aplicável. Sem aulas obrigatórias."),
  ).toBeVisible();
  await page.evaluate(
    () =>
      new Promise<void>((resolve, reject) => {
        const request = indexedDB.open("repoacademy");
        request.onerror = () => reject(request.error);
        request.onsuccess = () => {
          const db = request.result;
          const transaction = db.transaction("manifestCache", "readwrite");
          transaction.objectStore("manifestCache").clear();
          transaction.oncomplete = () => {
            db.close();
            resolve();
          };
          transaction.onabort = () => {
            db.close();
            reject(transaction.error);
          };
        };
      }),
  );
  await page.reload();
  await expect(
    page.getByText("Progresso indisponível nesta cópia."),
  ).toBeVisible();
  await expect(
    page.getByText("Progresso não aplicável.", { exact: false }),
  ).toHaveCount(0);
});

test("recompensa uma única revisão regular entre dois snapshots da mesma origem", async ({
  page,
  context,
}) => {
  const now = Date.parse("2026-12-11T12:00:00Z");
  await page.clock.setFixedTime(now);
  const { replacements, revision } = await stubRepository(page);
  await addCards(replacements);
  const learnCard = async (snapshot: string) => {
    await checkLibraryImport(page);
    await page
      .getByRole("button", { name: "Adicionar à biblioteca", exact: true })
      .click();
    await expect(
      page.getByText("Conteúdo adicionado à biblioteca."),
    ).toBeVisible();
    await page.goto(lessonRoute(snapshot));
    await page.getByRole("link", { name: "Abrir cartões da aula" }).click();
    await page.getByRole("button", { name: "Estudar cartões novos" }).click();
    await page.getByRole("button", { name: "Revelar verso" }).click();
    await page.getByRole("button", { name: "Fácil", exact: true }).click();
    await expect(page.getByText(/Avaliação salva/)).toBeVisible();
    await page.getByRole("link", { name: "Revisões desta aula" }).click();
    return page.url();
  };
  const first = await learnCard(sha);
  const manifest = await record("repoacademy.json");
  revision.sha = "b".repeat(40);
  replacements.set(
    "repoacademy.json",
    JSON.stringify({ ...manifest, contentVersion: "1.1.0" }),
  );
  const second = await learnCard(revision.sha);
  const before = await cardRecords(page);
  expect(before).toMatchObject({ states: 2, logs: 2, xp: 0 });

  const other = await context.newPage();
  await Promise.all(
    [page, other].map((tab) => tab.clock.setFixedTime(before.dueAt)),
  );
  await Promise.all([page.goto(first), other.goto(second)]);
  const tabs = [page, other];
  for (const tab of tabs) {
    await tab.getByRole("link", { name: "Começar revisão" }).click();
    await tab.getByRole("button", { name: "Revelar verso" }).click();
  }
  await Promise.all(
    tabs.map((tab) =>
      tab.getByRole("button", { name: "Bom", exact: true }).click(),
    ),
  );
  for (const tab of tabs)
    await expect(tab.getByText(/Avaliação salva/)).toBeVisible();
  expect(await cardRecords(page)).toMatchObject({ states: 2, logs: 4, xp: 1 });
  const rewardNotes = await Promise.all(
    tabs.map((tab) => tab.getByText(/\+5 XP/).count()),
  );
  expect(rewardNotes.reduce((total, count) => total + count, 0)).toBe(1);
});

test("acompanha a experiência entre abas e preserva o saldo após remover o conteúdo", async ({
  page,
  context,
}) => {
  const now = Date.parse("2026-12-11T12:00:00Z");
  const panel = await context.newPage();
  await panel.setViewportSize({ width: 360, height: 780 });
  await panel.goto("/dashboard");
  const experience = panel.getByRole("region", {
    name: "Experiência",
    exact: true,
  });
  const amounts = experience.getByRole("definition");
  await expect(amounts).toHaveText(["0 XP", "0 XP", "0 XP"]);
  await expect(experience.getByText(/Conclua uma aula/)).toBeVisible();
  await expect(experience.getByRole("table")).toHaveCount(0);

  await page.clock.setFixedTime(now);
  await installCards(page);
  await page.goto(lessonRoute());
  await page.getByRole("button", { name: "Concluir aula" }).click();
  await expect(
    page.getByText("Aula concluída. +10 XP", { exact: true }),
  ).toBeVisible();
  await expect(amounts).toHaveText(["10 XP", "10 XP", "0 XP"]);

  await page.getByRole("link", { name: "Abrir cartões da aula" }).click();
  await page.getByRole("button", { name: "Estudar cartões novos" }).click();
  await page.getByRole("button", { name: "Revelar verso" }).click();
  await page.getByRole("button", { name: "Fácil", exact: true }).click();
  await expect(page.getByText(/Avaliação salva/)).toBeVisible();
  const first = await cardRecords(page);
  expect(first.xp).toBe(1);
  await expect(amounts).toHaveText(["10 XP", "10 XP", "0 XP"]);

  await page.clock.setFixedTime(first.dueAt);
  await page.goto("/revisoes/estudar");
  await page.getByRole("button", { name: "Revelar verso" }).click();
  await page.getByRole("button", { name: "Bom", exact: true }).click();
  await expect(page.getByText(/\+5 XP/)).toBeVisible();
  await expect(amounts).toHaveText(["15 XP", "10 XP", "5 XP"]);
  const history = experience.getByRole("table", { name: /Evolução de XP/ });
  await expect(history.getByRole("cell")).toHaveText([
    "+10 XP",
    "10 XP",
    "+5 XP",
    "15 XP",
  ]);
  expect(await panel.evaluate(() => document.documentElement.scrollWidth)).toBe(
    360,
  );

  await page.goto("/biblioteca");
  await page.getByRole("button", { name: "Remover da biblioteca" }).click();
  await page.getByRole("button", { name: "Confirmar remoção" }).click();
  await expect(panel.getByText(/Você não tem conteúdos ativos/)).toBeVisible();
  await expect(amounts).toHaveText(["15 XP", "10 XP", "5 XP"]);
  await panel.reload();
  await expect(amounts).toHaveText(["15 XP", "10 XP", "5 XP"]);
  await expect(history.getByRole("row")).toHaveCount(3);
});

async function downloadStudyBackup(page: Page) {
  const download = page.waitForEvent("download");
  await page
    .getByRole("button", { name: "Exportar backup", exact: true })
    .click();
  const file = await download;
  expect(file.suggestedFilename()).toMatch(/^repoacademy-backup-.*\.json$/);
  const path = await file.path();
  if (!path) throw new Error("O navegador não disponibilizou o backup.");
  return readFile(path, "utf8");
}

test("exporta envelope RABF vazio e histórico local sem cache nem preferências do dispositivo", async ({
  page,
}) => {
  await page.goto("/configuracoes");
  await page.getByLabel("Tema visual").selectOption("dark");
  await page.getByRole("link", { name: "Backup dos estudos" }).click();
  const empty = JSON.parse(await downloadStudyBackup(page));
  expect(empty).toMatchObject({
    format: "repoacademy-backup",
    formatVersion: "1.0.0",
    applicationVersion: application.version,
    data: { portablePreferences: {}, libraryEntries: [] },
  });

  await installCards(page);
  await page.goto(lessonRoute());
  await page.getByRole("button", { name: "Concluir aula" }).click();
  await expect(
    page.getByText("Aula concluída. +10 XP", { exact: true }),
  ).toBeVisible();
  await page.getByRole("link", { name: "Abrir cartões da aula" }).click();
  await page.getByRole("button", { name: "Estudar cartões novos" }).click();
  await page.getByRole("button", { name: "Revelar verso" }).click();
  await page.getByRole("button", { name: "Fácil", exact: true }).click();
  await expect(page.getByText(/Avaliação salva/)).toBeVisible();

  await page.goto("/configuracoes/backup");
  const { data } = JSON.parse(await downloadStudyBackup(page));
  expect(Object.keys(data)).toEqual(Object.keys(empty.data));
  expect(data.contentReferences).toHaveLength(1);
  expect(data.contentReferences[0]).not.toHaveProperty("snapshotKey");
  expect(data.libraryEntries[0]).not.toHaveProperty("recordVersion");
  expect(data.lessonProgress[0]).toMatchObject({ status: "completed" });
  expect(data.flashcardStates).toHaveLength(1);
  expect(data.reviewLogs).toHaveLength(1);
  expect(data.schedulerConfigurations).toHaveLength(1);
  expect(data.xpEvents).toEqual([expect.objectContaining({ amount: 10 })]);
  expect(data.xpEvents[0]).not.toHaveProperty("rewardKey");
});

async function selectStudyBackup(page: Page, content: string | Buffer) {
  await page.getByLabel("Selecionar arquivo de backup").setInputFiles({
    name: "repoacademy-teste.json",
    mimeType: "application/json",
    buffer: Buffer.from(content),
  });
}

test("restaura progresso, quiz, agenda FSRS e XP em outro perfil sem acessar a rede", async ({
  page,
  browser,
}) => {
  const { replacements } = await stubRepository(page);
  await addCards(replacements);
  const lesson = JSON.parse(
    String(replacements.get("lessons/rede-local.json")),
  );
  replacements.set(
    "lessons/rede-local.json",
    JSON.stringify({
      ...lesson,
      activities: [{ id: "exercicio", path: quizFile }],
    }),
  );
  replacements.set(quizFile, JSON.stringify(sampleQuiz()));
  await page.clock.setFixedTime(Date.parse("2026-12-11T12:00:00Z"));
  await checkLibraryImport(page);
  await startQuizInBrowser(page);
  await page.getByRole("radio", { name: "LAN", exact: true }).check();
  await page.getByRole("button", { name: "Confirmar resposta" }).click();
  await expect(page.getByText("Resposta correta.")).toBeVisible();
  await page.getByRole("button", { name: "Próxima questão" }).click();
  await page.getByRole("radio", { name: "Verdadeiro", exact: true }).check();
  await expect(
    page.getByRole("button", { name: "Confirmar resposta" }),
  ).toBeEnabled();
  await page.goto(lessonRoute());
  await page.getByRole("button", { name: "Concluir aula" }).click();
  await expect(page.getByText("Aula concluída. +10 XP")).toBeVisible();
  await page.getByRole("link", { name: "Abrir cartões da aula" }).click();
  await page.getByRole("button", { name: "Estudar cartões novos" }).click();
  await page.getByRole("button", { name: "Revelar verso" }).click();
  await page.getByRole("button", { name: "Fácil", exact: true }).click();
  await expect(page.getByText(/Avaliação salva/)).toBeVisible();
  await page.clock.setFixedTime((await cardRecords(page)).dueAt);
  await page.goto("/revisoes/estudar");
  await page.getByRole("button", { name: "Revelar verso" }).click();
  await page.getByRole("button", { name: "Errei", exact: true }).click();
  await expect(page.getByText(/\+5 XP/)).toBeVisible();
  await page.goto("/configuracoes/backup");
  const backup = await downloadStudyBackup(page);

  const profile = await browser.newContext({
    baseURL: new URL(page.url()).origin,
  });
  try {
    const target = await profile.newPage();
    const gitRequests: string[] = [];
    await target.route(
      /https:\/\/(api\.github\.com|raw\.githubusercontent\.com)\//,
      (route) => {
        gitRequests.push(route.request().url());
        return route.abort();
      },
    );
    await target.goto("/configuracoes");
    await target.getByLabel("Tema visual").selectOption("light");
    await target.goto("/configuracoes/backup");
    await selectStudyBackup(target, backup);
    await expect(
      target.getByRole("heading", { name: "Prévia da restauração" }),
    ).toBeVisible();
    await expect(
      target.getByRole("row", { name: "XP acumulado 0 15" }),
    ).toBeVisible();
    expect(
      JSON.parse(await downloadStudyBackup(target)).data.libraryEntries,
    ).toEqual([]);
    await target
      .getByRole("button", { name: "Confirmar substituição" })
      .click();
    await expect(
      target.getByText("Backup restaurado.", { exact: false }),
    ).toBeVisible();
    expect(JSON.parse(await downloadStudyBackup(target)).data).toEqual(
      JSON.parse(backup).data,
    );
    await target.goto("/dashboard");
    await expect(target.getByText("100% de acertos")).toBeVisible();
    await expect(
      target
        .getByRole("region", { name: "Experiência" })
        .getByText("15 XP", { exact: true })
        .first(),
    ).toBeVisible();
    await expect(target.locator("html")).toHaveAttribute("data-theme", "light");
    expect(gitRequests).toEqual([]);
  } finally {
    await profile.close();
  }
});

test("rejeita backup inválido e restauração obsoleta e reverte falha de escrita", async ({
  page,
  context,
}) => {
  await page.addInitScript(() => {
    const put = IDBObjectStore.prototype.put;
    IDBObjectStore.prototype.put = function (value, key) {
      if (
        this.name === "systemMetadata" &&
        value?.key === "dataGenerationId" &&
        sessionStorage.getItem("failRestore")
      )
        throw new DOMException("Falha de teste", "QuotaExceededError");
      return put.call(this, value, key);
    };
  });
  await page.goto("/configuracoes/backup");
  const empty = await downloadStudyBackup(page);
  await installCards(page);
  await page.goto("/configuracoes/backup");
  await selectStudyBackup(
    page,
    empty.replace('"formatVersion":"1.0.0"', '"formatVersion":"2.0.0"'),
  );
  await expect(page.getByRole("alert")).toContainText("versão deste backup");
  await selectStudyBackup(
    page,
    '{"format":"repoacademy-backup","format":"repoacademy-backup"}',
  );
  await expect(page.getByRole("alert")).toContainText("Chave JSON duplicada");
  await selectStudyBackup(page, Buffer.from([0xff]));
  await expect(page.getByRole("alert")).toContainText("UTF-8");
  expect(
    JSON.parse(await downloadStudyBackup(page)).data.libraryEntries,
  ).toHaveLength(1);

  await selectStudyBackup(page, empty);
  await expect(
    page.getByText("Este backup está vazio.", { exact: false }),
  ).toBeVisible();
  const other = await context.newPage();
  await other.goto(lessonRoute());
  await other.getByRole("button", { name: "Concluir aula" }).click();
  await expect(other.getByText("Aula concluída. +10 XP")).toBeVisible();
  await page.getByRole("button", { name: "Confirmar substituição" }).click();
  await expect(page.getByRole("alert")).toContainText(
    "Os dados locais mudaram",
  );
  await expect(
    page.getByRole("row", { name: "XP acumulado 10 0" }),
  ).toBeVisible();
  const current = JSON.parse(await downloadStudyBackup(page)).data;

  await page.evaluate(() => sessionStorage.setItem("failRestore", "1"));
  await page.getByRole("button", { name: "Confirmar substituição" }).click();
  await expect(page.getByRole("alert")).toContainText(
    "A transação foi revertida",
  );
  expect(JSON.parse(await downloadStudyBackup(page)).data).toEqual(current);
  await page.evaluate(() => sessionStorage.removeItem("failRestore"));
  await page.getByRole("button", { name: "Confirmar substituição" }).click();
  await expect(
    page.getByText("Backup restaurado.", { exact: false }),
  ).toBeVisible();
  expect(JSON.parse(await downloadStudyBackup(page)).data).toEqual(
    JSON.parse(empty).data,
  );
});

test("protege o cache em uso e separa a limpeza da exclusão do histórico", async ({
  page,
  context,
}) => {
  await page.setViewportSize({ width: 360, height: 780 });
  await stubRepository(page);
  await checkLibraryImport(page);
  await page
    .getByRole("button", { name: "Adicionar à biblioteca", exact: true })
    .click();
  await expect(
    page.getByText("Conteúdo adicionado à biblioteca."),
  ).toBeVisible();
  await page.goto("/configuracoes");
  await page.getByLabel("Tema visual").selectOption("dark");

  const studying = await context.newPage();
  await studying.goto(lessonRoute());
  await studying.getByRole("button", { name: "Concluir aula" }).click();
  await expect(studying.getByText("Aula concluída. +10 XP")).toBeVisible();
  await page.goto("/configuracoes/backup");
  const backup = await downloadStudyBackup(page);
  const before = JSON.parse(backup).data;

  await page.goto("/configuracoes/armazenamento");
  const cleanup = page.getByRole("button", {
    name: "Limpar cache",
    exact: true,
  });
  await cleanup.click();
  const cacheDialog = page.getByRole("alertdialog", { name: /Limpar o cache/ });
  await expect(
    cacheDialog.getByRole("button", { name: "Cancelar" }),
  ).toBeFocused();
  await cacheDialog.getByRole("button", { name: "Confirmar limpeza" }).click();
  await expect(page.getByRole("alert")).toContainText(
    "Feche as telas de estudo",
  );
  await studying.close();
  await cleanup.click();
  await cacheDialog.getByRole("button", { name: "Confirmar limpeza" }).click();
  await expect(page.getByText("Cache limpo.", { exact: false })).toBeVisible();
  await page.goto("/configuracoes/backup");
  expect(JSON.parse(await downloadStudyBackup(page)).data).toEqual(before);
  await page.goto(lessonRoute());
  await expect(page.getByRole("alert")).toContainText(
    "Os arquivos desta revisão não estão disponíveis",
  );
  await page
    .getByRole("button", { name: "Recuperar arquivos da revisão" })
    .click();
  await expect(
    page.getByText("Aula concluída.", { exact: true }),
  ).toBeVisible();

  const oldLibrary = await context.newPage();
  await oldLibrary.goto("/biblioteca");
  await oldLibrary
    .getByRole("button", { name: "Remover da biblioteca" })
    .click();
  await page.goto("/configuracoes/backup");
  await selectStudyBackup(page, backup);
  await page.getByRole("button", { name: "Confirmar substituição" }).click();
  await expect(page.getByText(/Backup restaurado/)).toBeVisible();
  await oldLibrary.getByRole("button", { name: "Confirmar remoção" }).click();
  await expect(oldLibrary.getByRole("alert")).toContainText(
    "A biblioteca mudou",
  );
  await oldLibrary.close();

  const cacheRecords = () =>
    page.evaluate(
      () =>
        new Promise<number>((resolve, reject) => {
          const request = indexedDB.open("repoacademy");
          request.onerror = () => reject(request.error);
          request.onsuccess = () => {
            const db = request.result;
            const tx = db.transaction("resourceCache");
            const count = tx.objectStore("resourceCache").count();
            tx.oncomplete = () => {
              db.close();
              resolve(count.result);
            };
            tx.onabort = () => {
              db.close();
              reject(tx.error);
            };
          };
        }),
    );
  const retained = await cacheRecords();
  expect(retained).toBeGreaterThan(0);
  await page.goto("/configuracoes/dados");
  const remove = page.getByRole("button", {
    name: "Excluir dados de estudo",
    exact: true,
  });
  const deleteDialog = page.getByRole("alertdialog", {
    name: /Excluir todos os dados/,
  });
  await remove.click();
  await expect(
    deleteDialog.getByRole("button", { name: "Cancelar" }),
  ).toBeFocused();
  await deleteDialog.getByRole("button", { name: "Cancelar" }).click();
  await expect(remove).toBeFocused();
  expect((await learningRecords(page)).rewards).toHaveLength(1);
  await remove.click();
  await deleteDialog
    .getByRole("button", { name: "Confirmar exclusão" })
    .click();
  await expect(
    page.getByText("Dados de estudo excluídos deste navegador."),
  ).toBeVisible();
  expect(await cacheRecords()).toBe(retained);
  expect((await learningRecords(page)).rewards).toEqual([]);
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.goto("/configuracoes/backup");
  expect(
    JSON.parse(await downloadStudyBackup(page)).data.libraryEntries,
  ).toEqual([]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    360,
  );
});

test("oferece a próxima aula obrigatória e preserva a opção de rever a aula", async ({
  page,
}) => {
  const { replacements } = await stubRepository(page);
  await addOptionalLesson(replacements);
  const modulePath = "modules/primeiros-passos.json";
  const outline = JSON.parse(String(replacements.get(modulePath)));
  outline.lessons.push({ id: "topologia", path: "lessons/topologia.json" });
  replacements.set(modulePath, JSON.stringify(outline));
  replacements.set(
    "lessons/topologia.json",
    JSON.stringify({
      id: "topologia",
      revision: 1,
      title: "Topologia",
      required: true,
      content: "lessons/topologia.md",
    }),
  );
  replacements.set("lessons/topologia.md", "# Topologia da rede");
  await checkLibraryImport(page);
  await page
    .getByRole("button", { name: "Adicionar à biblioteca", exact: true })
    .click();
  await expect(
    page.getByText("Conteúdo adicionado à biblioteca."),
  ).toBeVisible();

  await page.goto(lessonRoute());
  await page.getByRole("button", { name: "Concluir aula" }).click();
  await expect(page.getByText("Aula concluída. +10 XP")).toBeVisible();
  const before = await learningRecords(page);

  await page.goto("/dashboard");
  await expect(
    page.getByRole("link", { name: "Rever aula concluída", exact: true }),
  ).toHaveAttribute("href", lessonRoute());
  const next = page.getByRole("link", {
    name: "Aula recomendada · Topologia",
    exact: true,
  });
  await expect(next).toHaveAttribute("href", lessonRoute(sha, "topologia"));
  expect(await learningRecords(page)).toEqual(before);

  await page.evaluate(
    (snapshot) =>
      new Promise<void>((resolve, reject) => {
        const open = indexedDB.open("repoacademy");
        open.onerror = () => reject(open.error);
        open.onsuccess = () => {
          const db = open.result;
          const transaction = db.transaction("resourceCache", "readwrite");
          transaction
            .objectStore("resourceCache")
            .delete([
              JSON.stringify(["github", "123", "rede-de-exemplo", snapshot]),
              "lessons/topologia.md",
            ]);
          transaction.oncomplete = () => {
            db.close();
            resolve();
          };
          transaction.onabort = () => {
            db.close();
            reject(transaction.error);
          };
        };
      }),
    sha,
  );
  await page.reload();
  await page
    .getByRole("link", {
      name: "Recuperar aula recomendada · Topologia",
      exact: true,
    })
    .click();
  await expect(page.getByRole("alert")).toContainText(
    "Os arquivos desta revisão não estão disponíveis",
  );
  await page
    .getByRole("button", { name: "Recuperar arquivos da revisão" })
    .click();
  await expect(
    page.getByRole("heading", { name: "Topologia", exact: true, level: 1 }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Concluir aula" }).click();
  await expect(page.getByText("Aula concluída. +10 XP")).toBeVisible();
  await page.goto("/dashboard");
  await expect(
    page.getByText("2 de 2 aulas obrigatórias concluídas"),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: /aula recomendada/i }),
  ).toHaveCount(0);
});
