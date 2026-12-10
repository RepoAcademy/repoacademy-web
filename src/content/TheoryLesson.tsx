import Markdown from "react-markdown";
import type { Components, Options } from "react-markdown";
import rehypeSanitize from "rehype-sanitize";
import remarkGfm from "remark-gfm";
import { externalHttpsUrl } from "./theory-markdown";
import type { TheoryMarkdown } from "./theory-markdown";

const remarkPlugins: Options["remarkPlugins"] = [remarkGfm];
const rehypePlugins: Options["rehypePlugins"] = [
  [
    rehypeSanitize,
    {
      tagNames: [
        "a",
        "blockquote",
        "br",
        "code",
        "del",
        "em",
        "h1",
        "h2",
        "h3",
        "h4",
        "h5",
        "h6",
        "hr",
        "input",
        "li",
        "ol",
        "p",
        "pre",
        "strong",
        "table",
        "tbody",
        "td",
        "th",
        "thead",
        "tr",
        "ul",
      ],
      attributes: {
        a: ["href", "title"],
        code: [["className", /^language-[a-z0-9_+-]{1,32}$/i]],
        input: [["type", "checkbox"], "checked", "disabled"],
        ol: ["start"],
      },
      protocols: { href: ["https"] },
      required: { input: { type: "checkbox", disabled: true } },
      strip: ["script", "style", "iframe", "object", "embed"],
    },
  ],
];

const components: Components = {
  h1: ({ children }) => <h2>{children}</h2>,
  h2: ({ children }) => <h3>{children}</h3>,
  h3: ({ children }) => <h4>{children}</h4>,
  h4: ({ children }) => <h5>{children}</h5>,
  h5: ({ children }) => <h6>{children}</h6>,
  table: ({ children }) => (
    <div
      className="theory-table"
      tabIndex={0}
      role="region"
      aria-label="Tabela da aula"
    >
      <table>{children}</table>
    </div>
  ),
  a({ href, title, children }) {
    const url = href && externalHttpsUrl(href);
    if (!url) return <>{children}</>;
    return (
      <a href={url} title={title} target="_blank" rel="noopener noreferrer">
        {children} <span>(link externo)</span>
      </a>
    );
  },
  input({ checked }) {
    return (
      <input type="checkbox" checked={Boolean(checked)} readOnly disabled />
    );
  },
};

export function TheoryLesson({ markdown }: { markdown: TheoryMarkdown }) {
  return (
    <Markdown
      skipHtml
      remarkPlugins={remarkPlugins}
      rehypePlugins={rehypePlugins}
      components={components}
      urlTransform={(url, key) =>
        key === "href" ? (externalHttpsUrl(url) ?? "") : ""
      }
    >
      {markdown}
    </Markdown>
  );
}
