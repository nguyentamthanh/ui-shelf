// Converts docs/BA_UI_Shelf.md (a small Markdown subset) into a styled .docx.
const fs = require("fs");
const path = require("path");
const {
  Document, Packer, Paragraph, TextRun, HeadingLevel, Table, TableRow, TableCell, WidthType,
  ShadingType, BorderStyle, AlignmentType, LevelFormat, Footer, Header, PageNumber,
  TableOfContents, PageBreak,
} = require("docx");

const [, , SRC, OUT] = process.argv;
const lines = fs.readFileSync(SRC, "utf8").replace(/\r/g, "").split("\n");

const FONT = "Arial";
const MONO = "Consolas";
const CONTENT_W = 11906 - 2 * 1080; // A4 width minus 0.75" margins
const ACCENT = "1F3A93";
const border = { style: BorderStyle.SINGLE, size: 4, color: "CBD5E1" };
const borders = { top: border, bottom: border, left: border, right: border };

// **bold** and `code` inline formatting
function runs(text, base = {}) {
  const out = [];
  const re = /(\*\*[^*]+\*\*|`[^`]+`)/g;
  let last = 0, m;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(new TextRun({ text: text.slice(last, m.index), ...base }));
    const t = m[0];
    if (t.startsWith("**")) out.push(new TextRun({ text: t.slice(2, -2), bold: true, ...base }));
    else out.push(new TextRun({ text: t.slice(1, -1), font: MONO, size: (base.size || 21) - 1, color: "B4235A", ...base, bold: base.bold }));
    last = m.index + t.length;
  }
  if (last < text.length) out.push(new TextRun({ text: text.slice(last), ...base }));
  return out;
}

function table(rows) {
  const data = rows.filter((r) => !/^\|\s*-{2,}/.test(r)).map((r) => r.replace(/^\||\|$/g, "").split("|").map((c) => c.trim()));
  const cols = data[0].length;
  // column widths proportional to content length, clamped
  const lens = Array.from({ length: cols }, (_, i) => Math.min(60, Math.max(8, ...data.map((r) => (r[i] || "").length))));
  const sum = lens.reduce((a, b) => a + b, 0);
  const widths = lens.map((l) => Math.floor((l / sum) * CONTENT_W));
  widths[cols - 1] += CONTENT_W - widths.reduce((a, b) => a + b, 0);
  return new Table({
    width: { size: CONTENT_W, type: WidthType.DXA },
    columnWidths: widths,
    rows: data.map((r, ri) => new TableRow({
      tableHeader: ri === 0,
      children: widths.map((w, ci) => new TableCell({
        borders,
        width: { size: w, type: WidthType.DXA },
        shading: ri === 0 ? { fill: "E3EAF7", type: ShadingType.CLEAR, color: "auto" } : undefined,
        margins: { top: 60, bottom: 60, left: 100, right: 100 },
        children: [new Paragraph({ spacing: { after: 0 }, children: runs(r[ci] || "", { size: 19, bold: ri === 0 }) })],
      })),
    })),
  });
}

function codeBlock(codeLines) {
  return new Table({
    width: { size: CONTENT_W, type: WidthType.DXA },
    columnWidths: [CONTENT_W],
    rows: [new TableRow({
      children: [new TableCell({
        width: { size: CONTENT_W, type: WidthType.DXA },
        shading: { fill: "F4F6FA", type: ShadingType.CLEAR, color: "auto" },
        borders: { top: { style: BorderStyle.SINGLE, size: 4, color: "C7D2FE" }, bottom: { style: BorderStyle.SINGLE, size: 4, color: "C7D2FE" }, right: { style: BorderStyle.SINGLE, size: 4, color: "C7D2FE" }, left: { style: BorderStyle.SINGLE, size: 24, color: "4F46E5" } },
        margins: { top: 120, bottom: 120, left: 180, right: 140 },
        children: codeLines.map((l) => new Paragraph({ spacing: { after: 0, line: 264 }, children: [new TextRun({ text: l.length ? l : " ", font: MONO, size: 17 })] })),
      })],
    })],
  });
}

const children = [];
let numInstance = 0;
let lastWasNumbered = false;
const spacer = () => new Paragraph({ spacing: { after: 60 }, children: [] });

for (let i = 0; i < lines.length; i++) {
  const line = lines[i];
  if (line.startsWith("```")) {
    const buf = [];
    for (i++; i < lines.length && !lines[i].startsWith("```"); i++) buf.push(lines[i]);
    children.push(codeBlock(buf), spacer());
    lastWasNumbered = false;
    continue;
  }
  if (line.startsWith("|")) {
    const buf = [];
    for (; i < lines.length && lines[i].startsWith("|"); i++) buf.push(lines[i]);
    i--;
    children.push(table(buf), spacer());
    lastWasNumbered = false;
    continue;
  }
  if (!line.trim()) continue;

  if (line.startsWith("# ")) {
    children.push(new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 1800, after: 240 }, children: [new TextRun({ text: line.slice(2), bold: true, size: 40, color: ACCENT, font: FONT })] }));
    children.push(new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 600 }, children: [new TextRun({ text: "Business Analysis Document · Phiên bản 1.0 · 07/10/2026", size: 22, color: "64748B" })] }));
    // metadata table directly follows the title; TOC goes after it (handled when we hit the first ##)
    continue;
  }
  if (line.startsWith("## ")) {
    if (!children.tocAdded) {
      children.push(new Paragraph({ children: [new PageBreak()] }));
      children.push(new Paragraph({ spacing: { after: 200 }, children: [new TextRun({ text: "MỤC LỤC", bold: true, size: 28, color: ACCENT })] }));
      children.push(new TableOfContents("Mục lục", { hyperlink: true, headingStyleRange: "1-2" }));
      children.push(new Paragraph({ children: [new TextRun({ text: "(Nếu mục lục trống: bấm chuột phải → Update Field trong Word.)", italics: true, size: 18, color: "64748B" })] }));
      children.tocAdded = true;
    }
    children.push(new Paragraph({ heading: HeadingLevel.HEADING_1, pageBreakBefore: true, children: [new TextRun(line.slice(3))] }));
    lastWasNumbered = false;
    continue;
  }
  if (line.startsWith("### ")) {
    children.push(new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun(line.slice(4))] }));
    lastWasNumbered = false;
    continue;
  }
  const indent = line.match(/^ */)[0].length;
  const level = indent >= 2 ? 1 : 0;
  const t = line.trim();
  let m;
  if ((m = t.match(/^- \[ \] (.*)$/))) {
    children.push(new Paragraph({ numbering: { reference: "bullets", level }, children: [new TextRun({ text: "☐  " }), ...runs(m[1])] }));
    continue;
  }
  if ((m = t.match(/^- (.*)$/))) {
    children.push(new Paragraph({ numbering: { reference: "bullets", level }, spacing: { after: 60 }, children: runs(m[1]) }));
    continue;
  }
  if ((m = t.match(/^\d+[.)] (.*)$/)) && level === 0) {
    if (!lastWasNumbered) numInstance++;
    lastWasNumbered = true;
    children.push(new Paragraph({ numbering: { reference: "numbers", level: 0, instance: numInstance }, spacing: { after: 60 }, children: runs(m[1]) }));
    continue;
  }
  if (level === 0) lastWasNumbered = false;
  children.push(new Paragraph({ spacing: { after: 120 }, children: runs(t) }));
}

const doc = new Document({
  creator: "Nguyễn Tâm Thành",
  title: "BA — UI Shelf",
  description: "Tài liệu phân tích nghiệp vụ và thư viện prompt giao diện",
  features: { updateFields: true },
  styles: {
    default: { document: { run: { font: FONT, size: 21 }, paragraph: { spacing: { line: 300 } } } },
    paragraphStyles: [
      { id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true, run: { size: 32, bold: true, color: ACCENT, font: FONT }, paragraph: { spacing: { before: 120, after: 200 }, outlineLevel: 0, border: { bottom: { style: BorderStyle.SINGLE, size: 8, color: "C7D2FE", space: 4 } } } },
      { id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true, run: { size: 25, bold: true, color: "0F172A", font: FONT }, paragraph: { spacing: { before: 280, after: 120 }, outlineLevel: 1, keepNext: true } },
    ],
  },
  numbering: {
    config: [
      { reference: "bullets", levels: [
        { level: 0, format: LevelFormat.BULLET, text: "•", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 540, hanging: 270 } } } },
        { level: 1, format: LevelFormat.BULLET, text: "◦", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 1080, hanging: 270 } } } },
      ] },
      { reference: "numbers", levels: [
        { level: 0, format: LevelFormat.DECIMAL, text: "%1.", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 540, hanging: 360 } } } },
      ] },
    ],
  },
  sections: [{
    properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 1080, bottom: 1080, left: 1080, right: 1080 } } },
    headers: { default: new Header({ children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun({ text: "BA — UI Shelf · BA-UISHELF-01 v1.0", size: 16, color: "94A3B8" })] })] }) },
    footers: { default: new Footer({ children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ children: ["Trang ", PageNumber.CURRENT, " / ", PageNumber.TOTAL_PAGES], size: 16, color: "94A3B8" })] })] }) },
    children,
  }],
});

Packer.toBuffer(doc).then((buf) => {
  fs.writeFileSync(OUT, buf);
  console.log("wrote", OUT, (buf.length / 1024).toFixed(1) + " KB", children.length, "blocks");
});
