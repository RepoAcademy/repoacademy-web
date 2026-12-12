import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  writeFileSync,
} from "node:fs";
import { join } from "node:path";
import { fileURLToPath, URL } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const lock = JSON.parse(readFileSync(join(root, "package-lock.json"), "utf8"));
const notices = new Map();
for (const [path, entry] of Object.entries(lock.packages)) {
  if (!path || entry.dev) continue;
  const directory = join(root, path);
  const manifest = join(directory, "package.json");
  if (!existsSync(manifest)) continue; // Optional package for another platform.
  const { name, version, license } = JSON.parse(readFileSync(manifest, "utf8"));
  const noticeFiles = readdirSync(directory, { withFileTypes: true })
    .filter(
      (file) =>
        file.isFile() && /^(licen[cs]e|copying|notice)/i.test(file.name),
    )
    .map(({ name }) => name)
    .sort();
  const label = `${name}@${version}`;
  if (!noticeFiles.length && license !== "CC0-1.0")
    throw new Error(`Texto de licença ausente para ${label}.`);
  const texts = noticeFiles.map((file) =>
    readFileSync(join(directory, file), "utf8").trim(),
  );
  const notice =
    texts.join("\n\n") || "https://creativecommons.org/publicdomain/zero/1.0/";
  notices.set(label, `${label} (${license})\n\n${notice}`);
}

const destination = join(root, "dist", "assets");
mkdirSync(destination, { recursive: true });
writeFileSync(
  join(destination, "THIRD-PARTY-NOTICES.txt"),
  [
    "RepoAcademy — Licenças da aplicação e avisos de terceiros.",
    readFileSync(join(root, "LICENSE"), "utf8").trim(),
    ...[...notices.keys()].sort().map((label) => notices.get(label)),
  ].join("\n\n----------------------------------------\n\n") + "\n",
);
