import assert from "node:assert/strict";
import console from "node:console";
import { once } from "node:events";
import { readFileSync } from "node:fs";
import { createServer } from "node:http";
import process from "node:process";
import { URL } from "node:url";
import { chromium } from "@playwright/test";

const repository = "RepoAcademy/repoacademy-web";
const sha = "77765f88c8f12cd8ea9a7c977cea177c7b8e14b9";
const api = `https://api.github.com/repos/${repository}`;
const policy = JSON.parse(
  readFileSync(new URL("../vercel.json", import.meta.url), "utf8"),
).headers[0].headers.find(({ key }) => key === "Content-Security-Policy").value;
const reset = String(Math.floor(Date.now() / 1000) + 300);
const fixtures = new Map([
  [
    "/primary-limit",
    {
      status: 403,
      headers: { "x-ratelimit-remaining": "0", "x-ratelimit-reset": reset },
    },
  ],
  ["/secondary-limit", { status: 429, headers: { "retry-after": "60" } }],
  ["/redirect", { status: 302, headers: { location: "/redirect-target" } }],
]);
let redirectedRequests = 0;
const server = createServer((request, response) => {
  if (request.url === "/network-failure") return request.socket.destroy();
  if (request.url === "/redirect-target") redirectedRequests += 1;
  const fixture = fixtures.get(request.url);
  response
    .writeHead(fixture?.status ?? 200, {
      "content-type": "text/html; charset=utf-8",
      "content-security-policy": policy,
      ...fixture?.headers,
    })
    .end("<!doctype html><title>RepoAcademy HVA01</title>");
});
server.listen(0, "127.0.0.1");
await once(server, "listening");

try {
  const browser = await chromium.launch(
    process.argv.includes("--chrome") ? { channel: "chrome" } : {},
  );
  try {
    const page = await browser.newPage();
    const network = [];
    page.on("response", (response) => {
      if (!response.url().startsWith(api + "/") && response.url() !== api)
        return;
      network.push({
        path: new URL(response.url()).pathname,
        status: response.status(),
      });
    });
    const externalRequests = [];
    page.on("request", (request) => {
      if (!request.url().startsWith("https://")) return;
      externalRequests.push(
        request.allHeaders().then((headers) => ({
          origin: new URL(request.url()).origin,
          credentials: Boolean(headers.cookie || headers.authorization),
          referrer: Boolean(headers.referer),
        })),
      );
    });
    await page.goto(`http://127.0.0.1:${server.address().port}`);
    const result = await page.evaluate(
      async ({ api, repository, sha }) => {
        const headerNames = [
          "content-type",
          "content-length",
          "x-ratelimit-limit",
          "x-ratelimit-remaining",
          "x-ratelimit-reset",
          "retry-after",
        ];
        async function probe(url, select = () => undefined) {
          const start = globalThis.performance.now();
          try {
            const response = await globalThis.fetch(url, {
              mode: "cors",
              credentials: "omit",
              redirect: "error",
              referrerPolicy: "no-referrer",
              signal: globalThis.AbortSignal.timeout(8000),
            });
            const reader = response.body?.getReader();
            const decoder = new globalThis.TextDecoder();
            let bytes = 0;
            let content = "";
            while (reader) {
              const { done, value } = await reader.read();
              if (done) break;
              bytes += value.byteLength;
              if (bytes > 256 * 1024) {
                await reader.cancel();
                return {
                  status: response.status,
                  error: "limite da PoC",
                  bytes,
                };
              }
              content += decoder.decode(value, { stream: true });
            }
            content += decoder.decode();
            return {
              status: response.status,
              type: response.type,
              bytes,
              elapsedMs: Math.round(globalThis.performance.now() - start),
              headers: Object.fromEntries(
                headerNames.flatMap((name) => {
                  const value = response.headers.get(name);
                  return value === null ? [] : [[name, value]];
                }),
              ),
              data: response.ok ? select(content) : undefined,
            };
          } catch (error) {
            return { error: error.name };
          }
        }
        const local = {
          primary: await probe("/primary-limit"),
          secondary: await probe("/secondary-limit"),
          redirect: await probe("/redirect"),
          network: await probe("/network-failure"),
        };
        const metadata = await probe(api, (content) => {
          const data = JSON.parse(content);
          return {
            id: data.id,
            fullName: data.full_name,
            private: data.private,
          };
        });
        if (metadata.status !== 200) return { metadata, local };
        const revision = await probe(
          `${api}/git/commits/${sha}`,
          (content) => JSON.parse(content).sha,
        );
        if (revision.status !== 200 || revision.data !== sha)
          return { metadata, revision, local };
        const raw = await probe(
          `https://raw.githubusercontent.com/${repository}/${revision.data}/index.html`,
          (content) => content.includes("<title>RepoAcademy</title>"),
        );
        const releases = await probe(`${api}/releases/latest`);
        const archive =
          releases.status === 403 || releases.status === 429
            ? { skipped: "limite REST" }
            : await probe(`${api}/zipball/${sha}`);
        return { metadata, revision, raw, releases, archive, local };
      },
      { api, repository, sha },
    );
    const requests = await Promise.all(externalRequests);
    console.log(
      JSON.stringify(
        {
          node: process.version,
          chromium: browser.version(),
          repository,
          sha,
          requests,
          network,
          redirectedRequests,
          ...result,
        },
        null,
        2,
      ),
    );
    assert.equal(result.metadata.status, 200);
    assert.equal(result.metadata.type, "cors");
    assert(Number.isSafeInteger(result.metadata.data.id));
    assert.equal(result.metadata.data.fullName, repository);
    assert.equal(result.metadata.data.private, false);
    assert.equal(result.revision.data, sha);
    assert.equal(result.raw.status, 200);
    assert.equal(result.raw.type, "cors");
    assert.equal(result.raw.data, true);
    assert.equal(result.local.primary.status, 403);
    assert.equal(result.local.primary.headers["x-ratelimit-remaining"], "0");
    assert.equal(result.local.primary.headers["x-ratelimit-reset"], reset);
    assert.equal(result.local.secondary.status, 429);
    assert.equal(result.local.secondary.headers["retry-after"], "60");
    assert.equal(result.local.redirect.error, "TypeError");
    assert.equal(redirectedRequests, 0);
    assert.equal(result.local.network.error, "TypeError");
    assert(requests.length >= 3 && requests.length <= 5);
    assert(
      requests.every((request) => !request.credentials && !request.referrer),
    );
  } finally {
    await browser.close();
  }
} finally {
  server.close();
}
