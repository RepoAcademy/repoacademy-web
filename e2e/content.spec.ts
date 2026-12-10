import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { expect, test } from "@playwright/test";
import type { Page } from "@playwright/test";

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
const probe = "http://127.0.0.1:43174/e2e/fixtures/content.html";
const files = [
  "repoacademy.json",
  "courses/fundamentos/course.json",
  "modules/primeiros-passos.json",
  "lessons/rede-local.json",
  "lessons/rede-local.md",
];

function record(path: string) {
  return readFile(join(fixtures, path), "utf8").then(
    (value) => JSON.parse(value) as Record<string, unknown>,
  );
}

async function stubRepository(page: Page) {
  const paths: string[] = [];
  const privacy: string[] = [];
  const replacements = new Map<string, string | number>();

  await page.route(`${repoApi}**`, async (route) => {
    const url = route.request().url();
    expect([repoApi, `${repoApi}/git/ref/heads/main`]).toContain(url);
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
          : { ref: "refs/heads/main", object: { type: "commit", sha } },
      headers: cors,
    });
  });
  await page.route(`${raw}/**`, async (route) => {
    expect(route.request().url()).toContain(`${raw}/${sha}/`);
    const path = new URL(route.request().url()).pathname
      .split("/")
      .slice(4)
      .join("/");
    expect(files).toContain(path);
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
  return { paths, privacy, replacements };
}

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
