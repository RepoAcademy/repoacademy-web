// Compile only the contract installed at the revision recorded in the lockfile.
import "@repoacademy/spec/scripts/build.cjs";

import { createRequire } from "node:module";
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { URL } from "node:url";

const require = createRequire(import.meta.url);
const specPath = require.resolve("@repoacademy/spec/package.json");
const fromSpec = createRequire(specPath);
const { Ajv2020, _ } = fromSpec("ajv/dist/2020");
const standalone = fromSpec("ajv/dist/standalone").default;
const spec = dirname(specPath);
const common = JSON.parse(
  readFileSync(join(spec, "schemas/v1.0.0/common.schema.json"), "utf8"),
);
const activity = JSON.parse(
  readFileSync(new URL("./racs-activity.schema.json", import.meta.url), "utf8"),
);
const ajv = new Ajv2020({
  strict: true,
  code: { source: true, formats: _`require("../scripts/formats.cjs")` },
  formats: fromSpec("./scripts/formats.cjs"),
});
ajv.addSchema(common);
const validateActivity = ajv.compile(activity);
writeFileSync(
  join(spec, "dist/activity-validator.cjs"),
  standalone(ajv, validateActivity),
);
const flashcards = JSON.parse(
  readFileSync(
    new URL("./racs-flashcards.schema.json", import.meta.url),
    "utf8",
  ),
);
writeFileSync(
  join(spec, "dist/flashcards-validator.cjs"),
  standalone(ajv, ajv.compile(flashcards)),
);

const { rabfSchema } = await import("./rabf-schema.mjs");
writeFileSync(
  join(spec, "dist/backup-validator.cjs"),
  standalone(ajv, ajv.compile(rabfSchema)),
);
