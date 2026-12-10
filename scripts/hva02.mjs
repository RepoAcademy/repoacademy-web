import assert from "node:assert/strict";
import process from "node:process";
import { chromium } from "@playwright/test";
import { preview } from "vite";

const contents = [
  {
    repository: "course-repoacademy-guide",
    sha: "ee4ca800a5f5a6d429bb82858814621a2ea3a6d0",
    title: "Primeiros passos no RepoAcademy",
    course: "Como usar o RepoAcademy",
    lessons: [
      "Escolha um repositório compatível",
      "Confira a prévia e importe",
      "Abra um curso e percorra as aulas",
      "Gerencie versões na biblioteca",
    ],
    requests: 14,
  },
  {
    repository: "course-leitura-de-mapas",
    sha: "7fedda543bb969a750e9a1f14f69dbeb32258cfe",
    title: "Leitura de mapas",
    course: "Legenda e escala",
    lessons: ["Leia a legenda do mapa", "Estime distâncias pela escala"],
    requests: 9,
  },
];
const host = "127.0.0.1";
const server = await preview({ preview: { host, port: 0, strictPort: true } });
try {
  const address = server.httpServer.address();
  assert(address && typeof address === "object");
  const origin = `http://${host}:${address.port}`;
  const browser = await chromium.launch(
    process.argv.includes("--chrome") ? { channel: "chrome" } : {},
  );
  try {
    const page = await browser.newPage();
    page.setDefaultTimeout(30_000);
    const requests = [];
    const responses = [];
    page.on("request", (request) => {
      if (request.url().startsWith("https://")) {
        requests.push(
          request.allHeaders().then((headers) => ({
            url: request.url(),
            credentials: Boolean(headers.authorization || headers.cookie),
            referrer: Boolean(headers.referer),
          })),
        );
      }
    });
    page.on("response", (response) => {
      if (response.url().startsWith("https://"))
        responses.push(response.status());
    });

    const opening = await page.goto(origin + "/explorar/importar");
    assert(
      (await opening?.headerValue("content-security-policy"))?.includes(
        "script-src 'self'",
      ),
      "O preview local deve servir a CSP da aplicação.",
    );
    const evidence = [];
    for (const content of contents) {
      const slug = `RepoAcademy/${content.repository}`;
      const rest = `https://api.github.com/repos/${slug}`;
      const raw = `https://raw.githubusercontent.com/${slug}/${content.sha}/`;
      const start = requests.length;
      const responseStart = responses.length;
      await page
        .getByLabel("URL do repositório")
        .fill(`https://github.com/${slug}`);
      await page.getByRole("button", { name: "Verificar conteúdo" }).click();
      await page
        .getByRole("heading", { name: content.title, exact: true })
        .waitFor();
      await page
        .getByRole("button", { name: "Adicionar à biblioteca", exact: true })
        .click();
      await page.getByText("Conteúdo adicionado à biblioteca.").waitFor();

      const observed = await Promise.all(requests.slice(start));
      assert.equal(observed.length, content.requests);
      assert(
        observed.every(
          ({ credentials, referrer }) => !credentials && !referrer,
        ),
      );
      assert.equal(observed[0]?.url, rest);
      assert.equal(observed[1]?.url, rest + "/git/ref/heads/main");
      assert(observed.slice(2).every(({ url }) => url.startsWith(raw)));
      assert.deepEqual(
        responses.slice(responseStart),
        Array(content.requests).fill(200),
      );
      evidence.push({
        slug,
        sha: content.sha,
        requests: observed.length,
        lessons: content.lessons.length,
      });
    }

    const afterImport = requests.length;
    for (const content of contents) {
      await page.goto(origin + "/biblioteca");
      const list = page.getByRole("list", { name: "Conteúdos ativos" });
      await list.waitFor();
      assert.equal(await list.getByRole("listitem").count(), contents.length);
      await page
        .getByRole("link", { name: content.title, exact: true })
        .click();
      await page.waitForURL((url) => url.pathname.endsWith("/" + content.sha));
      await page
        .getByRole("link", { name: content.course, exact: true })
        .click();
      for (const [index, lesson] of content.lessons.entries()) {
        await page
          .getByRole("link", {
            name: index ? "Próxima: " + lesson : lesson,
            exact: true,
          })
          .click();
        await page.getByRole("heading", { name: lesson, level: 1 }).waitFor();
      }
      await page.reload();
      await page
        .getByRole("heading", { name: content.lessons.at(-1), level: 1 })
        .waitFor();
    }
    assert.equal(requests.length, afterImport);
    process.stdout.write(
      JSON.stringify(
        {
          browser: browser.version(),
          evidence,
          githubRequestsAfterImport: requests.length - afterImport,
        },
        null,
        2,
      ) + "\n",
    );
  } finally {
    await browser.close();
  }
} finally {
  await server.close();
}
