import vercel from "../vercel.json" with { type: "json" };

export const previewHeaders = Object.fromEntries(
  vercel.headers.flatMap((rule) =>
    rule.headers.map(({ key, value }) => [key, value]),
  ),
);
