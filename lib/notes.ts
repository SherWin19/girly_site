import fs from "node:fs";
import path from "node:path";

export type Note = { slug: string; title: string; date: string; category: string; excerpt: string; color: string; html: string };

function escapeHtml(text: string) {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function markdown(source: string) {
  const lines = escapeHtml(source.trim()).split("\n");
  let list = false;
  const out: string[] = [];
  const inline = (s: string) => s
    .replace(/!\[([^\]]*)\]\(([^)]+)\)/g, '<figure><img src="$2" alt="$1" loading="lazy"><figcaption>$1</figcaption></figure>')
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/`([^`]+)`/g, "<code>$1</code>");
  for (const raw of lines) {
    const line = raw.trim();
    if (line.startsWith("- ")) { if (!list) { out.push("<ul>"); list = true; } out.push(`<li>${inline(line.slice(2))}</li>`); continue; }
    if (list) { out.push("</ul>"); list = false; }
    if (!line) continue;
    if (line.startsWith("### ")) out.push(`<h3>${inline(line.slice(4))}</h3>`);
    else if (line.startsWith("## ")) out.push(`<h2>${inline(line.slice(3))}</h2>`);
    else if (line.startsWith("> ")) out.push(`<blockquote>${inline(line.slice(2))}</blockquote>`);
    else out.push(`<p>${inline(line)}</p>`);
  }
  if (list) out.push("</ul>");
  return out.join("");
}

export function getNotes(): Note[] {
  const directory = path.join(process.cwd(), "content", "notes");
  return fs.readdirSync(directory).filter(file => file.endsWith(".md")).map(file => {
    const source = fs.readFileSync(path.join(directory, file), "utf8");
    const [, head = "", body = source] = source.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/) || [];
    const meta = Object.fromEntries(head.split("\n").filter(Boolean).map(line => { const i = line.indexOf(":"); return [line.slice(0, i).trim(), line.slice(i + 1).trim().replace(/^['"]|['"]$/g, "")]; }));
    return { slug: file.replace(/\.md$/, ""), title: meta.title || "یادداشت بی‌عنوان", date: meta.date || "", category: meta.category || "روزمره", excerpt: meta.excerpt || "برای خواندن بازش کن…", color: meta.color || "#ef7f9a", html: markdown(body) };
  }).sort((a, b) => b.date.localeCompare(a.date));
}
