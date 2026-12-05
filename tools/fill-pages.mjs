import fs from "fs";
import path from "path";

const root = path.resolve(import.meta.dirname, "..");
const oc3src = "/tmp/oc39/upload/catalog/view/theme/default/template";
const oc3dst = path.join(root, "packages/opencart3/upload/catalog/view/theme/nordic_form/template");
const oc4src = "/tmp/oc4104/upload/catalog/view/template";
const oc4dst = path.join(root, "packages/opencart4/catalog/view/template");

const oc3keep = new Set();
function walkTwig(dir, base, acc = []) {
  if (!fs.existsSync(dir)) return acc;
  for (const name of fs.readdirSync(dir)) {
    const p = path.join(dir, name);
    if (fs.statSync(p).isDirectory()) walkTwig(p, base, acc);
    else if (name.endsWith(".twig")) acc.push(path.relative(base, p).split(path.sep).join("/"));
  }
  return acc;
}

const skipOc4 = new Set([
  "common/header.twig",
  "common/footer.twig",
  "common/home.twig",
  "common/menu.twig",
  "common/search.twig",
]);

function polish(src) {
  return src
    .replace(/<h1>/g, '<h1 class="nf-display">')
    .replace(/<h2>/g, '<h2 class="nf-display">')
    .replace(/<h3>/g, '<h3 class="nf-display">')
    .replace(/<legend>/g, '<legend class="nf-legend">')
    .replace(/class="table table-bordered table-hover"/g, 'class="nf-table"')
    .replace(/class="table table-bordered"/g, 'class="nf-table"')
    .replace(/class="table table-hover"/g, 'class="nf-table"');
}

function transformPage(src) {
  const m = src.match(/\{\{\s*header\s*\}\}\s*<div id="([^"]+)" class="container">\s*<ul class="breadcrumb">[\s\S]*?<\/ul>/);
  if (!m) return null;
  let rest = src.slice(m.index + m[0].length);
  rest = rest.replace(/\{% if column_left and column_right %\}[\s\S]*?\{% endif %\}/, "");
  rest = rest.replace(/<div class="row">\s*\{\{\s*column_left\s*\}\}/, "");
  rest = rest.replace(/\{\{\s*column_left\s*\}\}/, "");
  const c = rest.match(/<div id="content"[^>]*>/);
  if (!c) return null;
  const before = rest.slice(0, c.index);
  const after = rest.slice(c.index + c[0].length);
  const shell = `{{ header }}
<div id="${m[1]}" class="nf-shell nf-page">
  <nav class="nf-crumbs">{% for breadcrumb in breadcrumbs %}<a href="{{ breadcrumb.href }}">{{ breadcrumb.text }}</a>{% if not loop.last %}<span>/</span>{% endif %}{% endfor %}</nav>
  <div class="nf-layout {{ column_left ? 'has-side' : '' }}">{{ column_left }}
    <div id="content">`;
  return polish(shell + before + after);
}

function hooks(src) {
  return new Set(src.match(/(?:id|name|data-oc-toggle)="[^"]+"/g) || []);
}

function balance(src) {
  const tokens = src.match(/\{%\s*(if|for|endif|endfor)\b/g) || [];
  const stack = [];
  for (const raw of tokens) {
    const t = raw.replace(/\{%\s*/, "").split(/\s/)[0];
    if (t === "if" || t === "for") stack.push(t);
    else {
      const open = t === "endif" ? "if" : "for";
      if (stack.pop() !== open) return false;
    }
  }
  return stack.length === 0;
}

function writeTransformed(rel, srcPath, dstPath, { overwrite }) {
  if (!overwrite && fs.existsSync(dstPath)) return "skip-exists";
  const src = fs.readFileSync(srcPath, "utf8");
  const isPage = /\{\{\s*header\s*\}\}/.test(src) && /class="container"/.test(src);
  let out = isPage ? transformPage(src) : polish(src);
  if (out == null) {
    out = polish(src);
    if (isPage) return "fail-transform";
  }
  if (!balance(out)) return "fail-balance";
  const missing = [...hooks(src)].filter((h) => !out.includes(h));
  if (missing.length) return "fail-hooks " + missing.slice(0, 6).join(",");
  fs.mkdirSync(path.dirname(dstPath), { recursive: true });
  fs.writeFileSync(dstPath, out);
  return isPage ? "page" : "part";
}

const oc3groups = ["account", "checkout", "affiliate", "extension/total"];
const stats = {};
for (const group of oc3groups) {
  const base = path.join(oc3src, group);
  for (const rel0 of walkTwig(base, oc3src)) {
    const rel = rel0;
    const status = writeTransformed(rel, path.join(oc3src, rel), path.join(oc3dst, rel), { overwrite: false });
    stats[status] = (stats[status] || 0) + 1;
    if (status.startsWith("fail")) console.error("OC3", rel, status);
  }
}

const oc4routes = [];
for (const rel of walkTwig(oc4src, oc4src)) {
  if (rel.startsWith("mail/")) continue;
  oc4routes.push(rel.replace(/\.twig$/, ""));
  if (skipOc4.has(rel)) continue;
  const status = writeTransformed(rel, path.join(oc4src, rel), path.join(oc4dst, rel), { overwrite: true });
  stats["oc4:" + status] = (stats["oc4:" + status] || 0) + 1;
  if (String(status).startsWith("fail")) console.error("OC4", rel, status);
}

const startupPath = path.join(root, "packages/opencart4/catalog/controller/startup/nordic_form.php");
let startup = fs.readFileSync(startupPath, "utf8");
const list = [...new Set(oc4routes)].sort().map((r) => "\t\t\t'" + r + "',").join("\n");
const next = startup.replace(
  /\$override = array\([\s\S]*?\);/,
  "$override = array(\n" + list + "\n\t\t);"
);
if (next === startup) {
  console.error("startup override not replaced");
  process.exit(1);
}
fs.writeFileSync(startupPath, next);
console.log(stats);
console.log("oc4 routes", oc4routes.length);
