/**
 * Server-only module (uses fs/path).
 * Generates the org-chart HTML shared by the export (PDF) and preview routes.
 */
import fs from "fs";
import path from "path";

// ─── Types ────────────────────────────────────────────────────────────────────

export interface EmployeeInput {
  uniqueId: string;
  name: string;
  reportsTo: string;
  title: string;
}

interface TreeNode {
  id: string;
  name: string;
  title: string;
  children: TreeNode[];
}

// ─── Tree ─────────────────────────────────────────────────────────────────────

function buildTree(employees: EmployeeInput[]): TreeNode[] {
  const map = new Map<string, TreeNode>();
  const roots: TreeNode[] = [];

  employees.forEach((e) =>
    map.set(e.name, { id: e.uniqueId, name: e.name, title: e.title, children: [] })
  );
  employees.forEach((e) => {
    const node = map.get(e.name);
    if (!node) return;
    if (!e.reportsTo) { roots.push(node); return; }
    const parent = map.get(e.reportsTo);
    if (parent) parent.children.push(node);
    else roots.push(node);
  });
  return roots;
}

// ─── Photos (case-insensitive file lookup) ────────────────────────────────────

export function loadPhotos(employees: EmployeeInput[]): Map<string, string> {
  const photoMap = new Map<string, string>();
  const dir = path.join(process.cwd(), "public", "employee");
  if (!fs.existsSync(dir)) return photoMap;

  // Build a normalized-lowercase → actual-filename map (collapses extra spaces)
  const allFiles = fs.readdirSync(dir);
  const fileLookup = new Map<string, string>();
  allFiles.forEach((f) => fileLookup.set(f.replace(/\s+/g, " ").trim().toLowerCase(), f));

  for (const emp of employees) {
    const normalizedName = emp.name.replace(/\s+/g, " ").trim();
    for (const ext of ["jpg", "jpeg", "png", "webp"]) {
      const key = `${normalizedName}.${ext}`.toLowerCase();
      const actual = fileLookup.get(key);
      if (actual) {
        const mime =
          ext === "png" ? "image/png" :
          ext === "webp" ? "image/webp" :
          "image/jpeg";
        photoMap.set(
          emp.name.replace(/\s+/g, " ").trim().toLowerCase(),
          `data:${mime};base64,${fs.readFileSync(path.join(dir, actual)).toString("base64")}`
        );
        break;
      }
    }
  }
  return photoMap;
}

// ─── HTML rendering ──────────────────────────────────────────────────────────

function initials(name: string): string {
  return name.split(/\s+/).filter(Boolean).slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "").join("");
}

function nodeHtml(node: TreeNode, isRoot: boolean, photoMap: Map<string, string>): string {
  const photo = photoMap.get(node.name.replace(/\s+/g, " ").trim().toLowerCase());
  const avatar = photo
    ? `<img class="avatar${isRoot ? " avatar-root" : ""}" src="${photo}" alt="${node.name}" />`
    : `<div class="avatar${isRoot ? " avatar-root" : ""}">${initials(node.name)}</div>`;
  return `
    <div class="card${isRoot ? " card-root" : ""}">
      ${avatar}
      <div class="node-name">${node.name}</div>
      <div class="node-title">${node.title}</div>
    </div>`;
}

const MAX_COLS = 7;

function treeHtml(
  node: TreeNode,
  isRoot: boolean,
  photoMap: Map<string, string>,
  maxDepth = Infinity,
  depth = 0,
): string {
  const kids = depth < maxDepth ? node.children : [];
  if (kids.length === 0) {
    return `<div class="entry">${nodeHtml(node, isRoot, photoMap)}</div>`;
  }

  const useGrid = kids.length > MAX_COLS;
  const children = useGrid
    ? `<div class="branch-grid">${kids.map((c) =>
        `<div class="grid-item">${treeHtml(c, false, photoMap, maxDepth, depth + 1)}</div>`
      ).join("")}</div>`
    : `<div class="branch-children">${kids.map((c) =>
        treeHtml(c, false, photoMap, maxDepth, depth + 1)
      ).join("")}</div>`;

  return `<div class="entry">${nodeHtml(node, isRoot, photoMap)}${children}</div>`;
}

// ─── Scale calculation ────────────────────────────────────────────────────────

function widestCols(roots: TreeNode[], maxDepth: number): number {
  let max = 1;
  function walk(nodes: TreeNode[], d: number) {
    if (d > maxDepth || nodes.length === 0) return;
    max = Math.max(max, Math.min(nodes.length, MAX_COLS));
    nodes.forEach((n) => walk(n.children, d + 1));
  }
  walk(roots, 0);
  return max;
}

function effectiveDepth(roots: TreeNode[], maxDepth: number): number {
  let max = 0;
  function walk(nodes: TreeNode[], d: number) {
    if (d > maxDepth || nodes.length === 0) return;
    const extraRows = Math.ceil(nodes.length / MAX_COLS) - 1;
    max = Math.max(max, d + extraRows);
    nodes.forEach((n) => walk(n.children, d + 1));
  }
  walk(roots, 0);
  return max;
}

function calcScale(roots: TreeNode[], maxDepth: number, availW: number, availH: number): string {
  const NODE_SLOT = 135;
  const CARD_H    = 108;
  const CONN_H    = 42;

  const cols    = widestCols(roots, maxDepth);
  const depth   = effectiveDepth(roots, maxDepth);
  const naturalW = cols * NODE_SLOT;
  const naturalH = (depth + 1) * CARD_H + depth * CONN_H;

  const scale = Math.min(availW / naturalW, availH / Math.max(naturalH, CARD_H), 3.5);
  return Math.max(0.25, scale).toFixed(4);
}

// ─── Page HTML ───────────────────────────────────────────────────────────────

function pageHtml(
  logo: string, company: string, title: string,
  chart: string, pageNum: number, total: number, scale: string,
): string {
  return `
  <div class="page">
    <header>
      <div class="h-left">
        <img src="${logo}" class="logo" alt="logo" />
        <div class="tagline">Experience | Innovation | Excellence</div>
      </div>
      <div class="h-center">
        <div class="h-title">${title}</div>
        <div class="h-sub">Organisation Chart — ${company}</div>
      </div>
      <div class="h-right">Page ${pageNum} of ${total}</div>
    </header>
    <div class="chart-area">
      <div class="chart-inner" style="transform:scale(${scale})">${chart}</div>
    </div>
    <footer>Confidential &bull; For Internal Use Only &bull; ${company} Pvt. Ltd.</footer>
  </div>`;
}

// ─── CSS ─────────────────────────────────────────────────────────────────────

function buildCss(): string {
  return `
* { margin:0; padding:0; box-sizing:border-box; }
body { font-family: Arial, Helvetica, sans-serif; background:#fff; }

/* Screen: A4 landscape exact dimensions for browser preview */
.page {
  width: 297mm;
  height: 210mm;
  display: flex;
  flex-direction: column;
  background: #fff;
  overflow: hidden;
  break-after: page;
  page-break-after: always;
}
.page:last-child { break-after: auto; page-break-after: auto; }

/* Print / puppeteer: fill the actual PDF page with viewport units */
@media print {
  .page { width: 100vw; height: 100vh; }
}

/* ── Header ── */
header {
  display: flex; align-items: center; justify-content: space-between;
  padding: 8px 16px;
  border-bottom: 1px solid #e2e8f0;
  height: 52px; flex-shrink: 0; background: #fff;
}
.h-left  { display:flex; flex-direction:column; align-items:flex-start; min-width:130px; }
.logo    { height:26px; width:auto; object-fit:contain; }
.tagline { font-size:6.5px; color:#f5a623; margin-top:2px; font-style:italic; }
.h-center{ flex:1; text-align:center; }
.h-title { font-size:13px; font-weight:bold; color:#1a3a6e; }
.h-sub   { font-size:8px; color:#64748b; margin-top:2px; }
.h-right { min-width:130px; text-align:right; font-size:8px; color:#64748b; }

/* ── Chart area ── */
.chart-area {
  flex: 1;
  display: flex; align-items: flex-start; justify-content: center;
  background: #f0f4f8;
  overflow: hidden;
  padding: 20px 12px 0;
}
.chart-inner {
  transform-origin: top center;
  display: inline-flex;
  justify-content: center;
}

/* ── Footer ── */
footer {
  text-align: center; font-size: 7.5px; color: #94a3b8;
  padding: 5px; border-top: 1px solid #e2e8f0;
  height: 24px; flex-shrink: 0; background: #fff;
  display: flex; align-items: center; justify-content: center;
}

/* ─── Single-row connector (≤ MAX_COLS children) ────────────────────────────
   40px gap = 20px parent→bus + 20px bus→child
   ─────────────────────────────────────────────────────────────────────── */
.entry { display:flex; flex-direction:column; align-items:center; }

.branch-children {
  display: flex; flex-direction: row; justify-content: center;
  padding-top: 40px; position: relative;
}
.branch-children::before {           /* Segment 1: parent → bus */
  content:''; position:absolute;
  top:0; left:50%; transform:translateX(-50%);
  width:2px; height:20px; background:#c8d0da;
}
.branch-children > .entry { padding:0 8px; position:relative; }

.branch-children > .entry::before {  /* Segment 2: horizontal bus */
  content:''; position:absolute;
  top:-20px; left:0; right:0; height:2px; background:#c8d0da;
}
.branch-children > .entry:first-child::before { left:50%; }
.branch-children > .entry:last-child::before  { right:50%; }
.branch-children > .entry:only-child::before  { display:none; }

.branch-children > .entry::after {   /* Segment 3: bus → child */
  content:''; position:absolute;
  top:-20px; left:50%; transform:translateX(-50%);
  width:2px; height:20px; background:#c8d0da;
}

/* ─── Grid connector (> MAX_COLS children) ───────────────────────────────────
   margin-top creates the gap; border-top IS the horizontal bus;
   ::before draws the short vertical from parent into that gap;
   each .grid-item::before drops from the bus to the card.
   ─────────────────────────────────────────────────────────────────────── */
.branch-grid {
  display: flex; flex-wrap: wrap; justify-content: center;
  gap: 14px 6px;
  margin-top: 20px;              /* space for vertical line above bus */
  border-top: 2px solid #c8d0da; /* horizontal bus */
  padding: 20px 12px 0;          /* space below bus for vertical drop */
  position: relative;
  max-width: 960px;
}
.branch-grid::before {           /* vertical: parent card → bus */
  content:''; position:absolute;
  top:-20px; left:50%; transform:translateX(-50%);
  width:2px; height:20px; background:#c8d0da;
}
.grid-item { position:relative; padding-top:20px; }
.grid-item::before {             /* vertical: bus → card */
  content:''; position:absolute;
  top:0; left:50%; transform:translateX(-50%);
  width:2px; height:20px; background:#c8d0da;
}

/* ─── Node card ─────────────────────────────────────────────────────────── */
.card {
  display:flex; flex-direction:column; align-items:center;
  background:#fff; border:1.5px solid #e2e8f0; border-radius:8px;
  padding:8px 8px 10px; width:115px; height:108px;
  text-align:center; position:relative; overflow:hidden;
}
.card-root { border:2px solid #f5a623; }
.card-root::after {
  content:''; position:absolute;
  bottom:0; left:0; right:0; height:3px;
  background:#f5a623; border-radius:0 0 6px 6px;
}

/* ─── Avatar ─────────────────────────────────────────────────────────────── */
.avatar {
  width:46px; height:46px; border-radius:50%;
  border:2.5px solid #f5a623; margin-bottom:6px; flex-shrink:0;
  display:flex; align-items:center; justify-content:center;
  font-size:13px; font-weight:700; color:#1a3a6e; background:#e8ecf2;
}
img.avatar { object-fit:cover; display:block; background:none; font-size:0; }
.avatar-root { background:#1a3a6e; color:#fff; border-color:#f5a623; }
img.avatar-root { background:none; border-width:3px; box-shadow:0 0 0 2px #1a3a6e; }

.node-name {
  font-size:8.5px; font-weight:700; color:#1a3a6e; line-height:1.25;
  display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical;
  line-clamp:2; overflow:hidden;
}
.node-title {
  font-size:7px; color:#64748b; margin-top:2px; line-height:1.25;
  display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical;
  line-clamp:2; overflow:hidden;
}
`;
}

// ─── Public entry point ───────────────────────────────────────────────────────

export interface OrgChartHtmlOptions {
  employees: EmployeeInput[];
  companyName: string;
  logoUri: string;
  photoMap: Map<string, string>;
  /** Extra CSS appended after the base styles (for preview page chrome) */
  extraCss?: string;
}

export function generateOrgChartHtml(opts: OrgChartHtmlOptions): string {
  const { employees, companyName, logoUri, photoMap, extraCss = "" } = opts;

  const roots = buildTree(employees);
  if (roots.length === 0) return "<p>No root employees found.</p>";

  const subtreeRoots: TreeNode[] = [];
  function collect(node: TreeNode, depth: number) {
    if (depth >= 1 && node.children.length > 0) subtreeRoots.push(node);
    node.children.forEach((c) => collect(c, depth + 1));
  }
  roots.forEach((r) => collect(r, 0));

  const totalPages = 1 + subtreeRoots.length;
  const AVAIL_W = 1090;
  const AVAIL_H = 698;

  // Use one global scale so every page renders cards at the same size.
  // The most constrained page (most employees) determines the scale.
  const allScales = [
    parseFloat(calcScale(roots, 1, AVAIL_W, AVAIL_H)),
    ...subtreeRoots.map((sr) => parseFloat(calcScale([sr], 1, AVAIL_W, AVAIL_H))),
  ];
  const globalScale = Math.max(0.25, Math.min(...allScales)).toFixed(4);

  const overviewChart = roots.map((r) => treeHtml(r, true, photoMap, 1, 0)).join("");
  const overviewTitle = `${roots[0]?.name ?? companyName} | Full Leadership Structure`;

  const pages: string[] = [
    pageHtml(logoUri, companyName, overviewTitle, overviewChart, 1, totalPages, globalScale),
  ];

  subtreeRoots.forEach((sr, i) => {
    pages.push(pageHtml(
      logoUri, companyName,
      `${sr.name} | ${sr.title}`,
      treeHtml(sr, true, photoMap, 1, 0),
      i + 2, totalPages, globalScale,
    ));
  });

  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <style>${buildCss()}${extraCss}</style>
</head>
<body>${pages.join("\n")}</body>
</html>`;
}

export { buildTree };
