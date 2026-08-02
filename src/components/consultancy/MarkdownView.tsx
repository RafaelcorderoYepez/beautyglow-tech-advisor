const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const inline = (s: string) =>
  esc(s)
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/_(.+?)_/g, "<em>$1</em>");

export function mdToHtml(md: string): string {
  const lines = md.split("\n");
  const out: string[] = [];
  let inList = false;
  let table: string[][] = [];

  const flushList = () => {
    if (inList) {
      out.push("</ul>");
      inList = false;
    }
  };
  const flushTable = () => {
    if (!table.length) return;
    const [head, ...rest] = table;
    const headCells = head ?? [];
    const body = rest.filter((r) => !r.every((c) => /^:?-{2,}:?$/.test(c.trim())));
    out.push(
      `<table><thead><tr>${headCells.map((c) => `<th>${inline(c.trim())}</th>`).join("")}</tr></thead><tbody>${body
        .map((r) => `<tr>${r.map((c) => `<td>${inline(c.trim())}</td>`).join("")}</tr>`)

        .join("")}</tbody></table>`,
    );
    table = [];
  };

  for (const line of lines) {
    const t = line.trim();
    if (t.startsWith("|")) {
      flushList();
      table.push(t.replace(/^\||\|$/g, "").split("|"));
      continue;
    }
    flushTable();
    if (!t) {
      flushList();
      continue;
    }
    if (t === "---") {
      flushList();
      out.push("<hr/>");
    } else if (t.startsWith("### ")) {
      flushList();
      out.push(`<h3>${inline(t.slice(4))}</h3>`);
    } else if (t.startsWith("## ")) {
      flushList();
      out.push(`<h2>${inline(t.slice(3))}</h2>`);
    } else if (t.startsWith("# ")) {
      flushList();
      out.push(`<h1>${inline(t.slice(2))}</h1>`);
    } else if (t.startsWith("- ")) {
      if (!inList) {
        out.push("<ul>");
        inList = true;
      }
      out.push(`<li>${inline(t.slice(2))}</li>`);
    } else {
      flushList();
      out.push(`<p>${inline(t)}</p>`);
    }
  }
  flushList();
  flushTable();
  return out.join("\n");
}

export function MarkdownView({ markdown }: { markdown: string }) {
  return <div className="doc-preview" dangerouslySetInnerHTML={{ __html: mdToHtml(markdown) }} />;
}
