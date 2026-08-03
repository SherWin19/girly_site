import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const output = path.join(root, "docs");
const source = path.join(root, "github-pages");

function escapeHtml(text) { return text.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"); }
function markdown(input) {
  const out = []; let list = false;
  const inline = value => value.replace(/!\[([^\]]*)\]\(([^)]+)\)/g,'<figure><img src="$2" alt="$1" loading="lazy"><figcaption>$1</figcaption></figure>').replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>").replace(/`([^`]+)`/g,"<code>$1</code>");
  for (const raw of escapeHtml(input.trim()).split("\n")) {
    const line = raw.trim();
    if (line.startsWith("- ")) { if (!list) { out.push("<ul>"); list=true; } out.push(`<li>${inline(line.slice(2))}</li>`); continue; }
    if (list) { out.push("</ul>"); list=false; }
    if (!line) continue;
    if (line.startsWith("### ")) out.push(`<h3>${inline(line.slice(4))}</h3>`);
    else if (line.startsWith("## ")) out.push(`<h2>${inline(line.slice(3))}</h2>`);
    else if (line.startsWith("> ")) out.push(`<blockquote>${inline(line.slice(2))}</blockquote>`);
    else out.push(`<p>${inline(line)}</p>`);
  }
  if (list) out.push("</ul>");
  return out.join("");
}
function note(file) {
  const raw = fs.readFileSync(file,"utf8");
  const match = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/); const head = match?.[1] || ""; const body = match?.[2] || raw;
  const meta = Object.fromEntries(head.split("\n").filter(Boolean).map(line => { const i=line.indexOf(":"); return [line.slice(0,i).trim(),line.slice(i+1).trim().replace(/^['"]|['"]$/g,"")]; }));
  return { slug:path.basename(file,".md"), title:meta.title||"یادداشت بی‌عنوان", date:meta.date||"", category:meta.category||"روزمره", excerpt:meta.excerpt||"برای خواندن بازش کن…", color:meta.color||"#ef7f9a", html:markdown(body) };
}

fs.rmSync(output,{recursive:true,force:true}); fs.mkdirSync(output,{recursive:true});
for (const name of ["index.html","app.js"]) fs.copyFileSync(path.join(source,name),path.join(output,name));
let css = fs.readFileSync(path.join(root,"app/globals.css"),"utf8").replace('@import "tailwindcss";','');
fs.writeFileSync(path.join(output,"style.css"),css);
const notes = fs.readdirSync(path.join(root,"content/notes")).filter(name=>name.endsWith(".md")).map(name=>note(path.join(root,"content/notes",name))).sort((a,b)=>b.date.localeCompare(a.date));
fs.writeFileSync(path.join(output,"notes.js"),`window.DIARY_NOTES=${JSON.stringify(notes)};\n`);
const images = path.join(root,"public/images"); if (fs.existsSync(images)) fs.cpSync(images,path.join(output,"images"),{recursive:true});
fs.writeFileSync(path.join(output,".nojekyll"),"");
console.log(`GitHub Pages site built in docs/ with ${notes.length} notes.`);
