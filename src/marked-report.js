const PAGE_WIDTH = 595.28;
const PAGE_HEIGHT = 841.89;
const MARGIN = 46;
const CONTENT_WIDTH = PAGE_WIDTH - MARGIN * 2;
const FOOTER_Y = 38;
const MIN_BODY_Y = FOOTER_Y + 30;

const COLORS = {
  forest: [0.06, 0.24, 0.20],
  fern: [0.10, 0.52, 0.42],
  ink: [0.15, 0.20, 0.18],
  slate: [0.34, 0.40, 0.36],
  muted: [0.42, 0.48, 0.44],
  pale: [0.92, 0.96, 0.91],
  line: [0.82, 0.87, 0.83],
  white: [1, 1, 1],
  green: [0.16, 0.39, 0.25],
  amber: [0.57, 0.36, 0.10],
};

const TEXT_REPLACEMENTS = [
  [/\u2018|\u2019|\u02bc/g, "'"],
  [/\u201c|\u201d/g, '"'],
  [/\u2013|\u2014|\u2212/g, '-'],
  [/\u00d7/g, ' x '],
  [/\u00f7/g, '/'],
  [/\u2265/g, '>='],
  [/\u2264/g, '<='],
  [/\u2260/g, '!=' ],
  [/\u2248|\u223c/g, '~'],
  [/\u2192/g, ' -> '],
  [/\u2190/g, ' <- '],
  [/\u2194/g, ' <-> '],
  [/\u00b1/g, '+/-'],
  [/\u03bc/g, 'mu'],
  [/\u03bb/g, 'lambda'],
  [/\u03b1/g, 'alpha'],
  [/\u03b2/g, 'beta'],
  [/\u03b3/g, 'gamma'],
  [/\u2080/g, '0'],
  [/\u2081/g, '1'],
  [/\u2082/g, '2'],
  [/\u2083/g, '3'],
  [/\u2070/g, '^0'],
  [/\u00b2/g, '^2'],
  [/\u00b3/g, '^3'],
  [/\u2022|\u25cf/g, '-'],
  [/\u00a0/g, ' '],
];

function asciiText(value) {
  let text = String(value ?? '').replace(/\*([^*]+)\*/g, '$1');
  for (const [pattern, replacement] of TEXT_REPLACEMENTS) text = text.replace(pattern, replacement);
  text = text.normalize('NFKD').replace(/\p{M}/gu, '');
  return [...text].map(character => {
    const code = character.codePointAt(0);
    if (code >= 0x20 && code <= 0x7e) return character;
    if (character === '\n' || character === '\r' || character === '\t') return ' ';
    return '?';
  }).join('').replace(/\s+/g, ' ').trim();
}

function pdfEscape(value) {
  return asciiText(value).replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
}

function wrapText(value, maxCharacters) {
  const text = asciiText(value);
  if (!text) return [''];
  const words = text.split(' ');
  const lines = [];
  let line = '';
  for (const word of words) {
    if (word.length > maxCharacters) {
      if (line) lines.push(line);
      for (let offset = 0; offset < word.length; offset += maxCharacters) {
        const chunk = word.slice(offset, offset + maxCharacters);
        if (chunk.length === maxCharacters) lines.push(chunk);
        else line = chunk;
      }
      continue;
    }
    const next = line ? `${line} ${word}` : word;
    if (next.length > maxCharacters && line) {
      lines.push(line);
      line = word;
    } else {
      line = next;
    }
  }
  if (line) lines.push(line);
  return lines.length ? lines : [''];
}

function numberText(value) {
  if (!Number.isFinite(value)) return 'not entered';
  return new Intl.NumberFormat('en-US', {maximumSignificantDigits: 5}).format(value);
}

function stripMarkup(value) {
  return asciiText(value);
}

function fraction(value, axis) {
  if (axis.scale === 'log') return (Math.log10(value) - Math.log10(axis.min)) / (Math.log10(axis.max) - Math.log10(axis.min));
  return (value - axis.min) / (axis.max - axis.min);
}

function axisValue(fractionValue, axis) {
  const f = Math.max(0, Math.min(1, fractionValue));
  if (axis.scale === 'log') return 10 ** (Math.log10(axis.min) + f * (Math.log10(axis.max) - Math.log10(axis.min)));
  return axis.min + f * (axis.max - axis.min);
}

function expectedGraphPosition(graph, point) {
  const bounds = graph.bounds;
  return {
    x: bounds.left + fraction(point.x, graph.x) * (bounds.right - bounds.left),
    y: bounds.bottom - fraction(point.y, graph.y) * (bounds.bottom - bounds.top),
  };
}

function plottedValue(graph, placed) {
  const bounds = graph.bounds;
  const xFraction = (placed.x - bounds.left) / (bounds.right - bounds.left);
  const yFraction = (bounds.bottom - placed.y) / (bounds.bottom - bounds.top);
  return {x: axisValue(xFraction, graph.x), y: axisValue(yFraction, graph.y)};
}

function scoreForSection(section, awarded) {
  return section.questions.reduce((sum, question) => sum + (awarded.get(question.id) ?? 0), 0);
}

function reportResponseLines(question, response, earned) {
  if (!response) return ['Response status: Not checked; no response was included in the saved attempt. This question receives 0 marks.'];
  const lines = [];
  if (question.type === 'choice') {
    const selectedIndex = response.selected?.[0];
    lines.push(`Your answer: ${selectedIndex === undefined ? 'No option recorded' : stripMarkup(question.options[selectedIndex]?.text ?? 'Unknown option')}`);
    const correct = question.options.filter(option => option.correct).map(option => stripMarkup(option.text));
    lines.push(`Expected answer: ${correct.join(' | ') || 'No keyed option'}`);
    lines.push('Marking: all-or-nothing for the selected option.');
  } else if (question.type === 'criteria') {
    const selected = new Set(response.selected ?? []);
    lines.push('Your selections and criterion-by-criterion analysis:');
    question.options.forEach((option, index) => {
      const wasSelected = selected.has(index);
      const label = wasSelected ? 'Selected' : 'Not selected';
      const result = option.correct
        ? (wasSelected ? 'credit earned' : 'correct criterion missed')
        : (wasSelected ? 'incorrect statement selected' : 'correctly left unselected');
      lines.push(`${label} - ${result}: ${stripMarkup(option.text)}`);
    });
    lines.push('Marking: +1 for each correct statement selected, -1 for each incorrect statement selected, bounded between 0 and the question maximum.');
  } else if (question.type === 'match') {
    question.pairs.forEach((pair, index) => {
      const submitted = response.values?.[index] || 'No match selected';
      const correct = submitted === pair.answer;
      lines.push(`${pair.term} - your match: ${stripMarkup(submitted)}; expected: ${stripMarkup(pair.answer)}; ${correct ? '1 mark awarded' : '0 marks'}.`);
    });
    lines.push('Marking: one mark for each correctly matched pair.');
  } else if (question.type === 'number') {
    question.fields.forEach((field, index) => {
      const entered = response.values?.[index];
      const parsed = Number(String(entered ?? '').replace(/[,$%\s]/g, '').replace(/[x\u00d7]/g, ''));
      const correct = Number.isFinite(parsed) && Math.abs(parsed - field.answer) <= field.tolerance;
      lines.push(`${field.label} - your value: ${entered === undefined || String(entered).trim() === '' ? 'not entered' : asciiText(entered)}; accepted value: ${numberText(field.answer)} (tolerance +/- ${numberText(field.tolerance)}); ${correct ? `${field.marks} mark(s) awarded` : '0 marks'}.`);
    });
    lines.push('Marking: each calculation field is checked against its accepted value and tolerance.');
  } else if (question.type === 'plot') {
    question.graph.points.forEach((point, index) => {
      const placed = response.points?.[index];
      if (!placed) {
        lines.push(`${point.label} - no plotted point recorded; 0 marks.`);
        return;
      }
      const expected = expectedGraphPosition(question.graph, point);
      const actual = plottedValue(question.graph, placed);
      const correct = Math.abs(placed.x - expected.x) <= question.graph.toleranceX && Math.abs(placed.y - expected.y) <= question.graph.toleranceY;
      lines.push(`${point.label} - your plotted position is approximately (${numberText(actual.x)}, ${numberText(actual.y)}); expected (${numberText(point.x)}, ${numberText(point.y)}); ${correct ? 'within tolerance, 1 mark' : 'outside tolerance, 0 marks'}.`);
    });
    lines.push('Marking: one mark per point within the graph tolerance. Axis values above are reconstructed from the clicked position.');
  }
  lines.push(`Question result: ${earned} / ${question.marks} marks.`);
  return lines;
}

function buildReportPages({sections, responses, awarded, total, generatedAt}) {
  const pages = [];
  let pageCommands = [];
  let pageNumber = 0;
  let y = 0;

  const colorCommand = color => `${color[0]} ${color[1]} ${color[2]}`;
  function rectangle(x, bottom, width, height, color) {
    pageCommands.push(`q ${colorCommand(color)} rg ${x.toFixed(2)} ${bottom.toFixed(2)} ${width.toFixed(2)} ${height.toFixed(2)} re f Q`);
  }
  function textCommand(value, x, baseline, {font = 'F1', size = 10, color = COLORS.ink} = {}) {
    pageCommands.push(`BT /${font} ${size} Tf ${colorCommand(color)} rg 1 0 0 1 ${x.toFixed(2)} ${baseline.toFixed(2)} Tm (${pdfEscape(value)}) Tj ET`);
  }
  function beginPage() {
    pageNumber += 1;
    pageCommands = [];
    pages.push(pageCommands);
    rectangle(0, PAGE_HEIGHT - 70, PAGE_WIDTH, 70, COLORS.forest);
    textCommand(pageNumber === 1 ? 'A3.1 BIODIVERSITY' : 'A3.1 BIODIVERSITY - MARKED HOMEWORK', MARGIN, PAGE_HEIGHT - 32, {font: 'F2', size: 17, color: COLORS.white});
    textCommand(pageNumber === 1 ? 'IB Biology | First assessment 2025' : 'Detailed response analysis and mark breakdown', MARGIN, PAGE_HEIGHT - 52, {size: 9.5, color: COLORS.white});
    y = PAGE_HEIGHT - 96;
  }
  function ensureSpace(height) {
    if (!pages.length || y - height < MIN_BODY_Y) beginPage();
  }
  function paragraph(value, options = {}) {
    const size = options.size ?? 9.5;
    const leading = options.leading ?? size * 1.42;
    const x = options.x ?? MARGIN;
    const maxCharacters = Math.max(28, Math.floor(CONTENT_WIDTH / (size * (options.font === 'F2' ? 0.57 : 0.52))));
    const lines = wrapText(value, maxCharacters);
    ensureSpace(lines.length * leading + (options.after ?? 0));
    lines.forEach(line => {
      textCommand(line, x, y, options);
      y -= leading;
    });
    if (options.after) y -= options.after;
  }
  function spacer(amount = 6) {
    y -= amount;
    ensureSpace(1);
  }
  function sectionHeading(label, earned, maximum) {
    ensureSpace(34);
    rectangle(MARGIN, y - 20, CONTENT_WIDTH, 28, COLORS.pale);
    paragraph(label, {font: 'F2', size: 11.5, leading: 14, color: COLORS.forest, x: MARGIN + 9});
    textCommand(`${earned} / ${maximum} marks`, PAGE_WIDTH - MARGIN - 105, y + 1, {font: 'F2', size: 9, color: COLORS.forest});
    y -= 5;
  }

  beginPage();
  const earnedTotal = sections.reduce((sum, section) => sum + scoreForSection(section, awarded), 0);
  const questionCount = sections.reduce((sum, section) => sum + section.questions.length, 0);
  const uncheckedCount = questionCount - responses.size;
  const percentage = total ? (earnedTotal / total * 100).toFixed(1) : '0.0';
  const dateText = generatedAt instanceof Date ? generatedAt.toLocaleString('en-GB', {dateStyle: 'medium', timeStyle: 'short'}) : String(generatedAt);

  rectangle(MARGIN, y - 75, CONTENT_WIDTH, 66, COLORS.pale);
  textCommand(`${earnedTotal} / ${total} MARKS`, MARGIN + 14, y - 31, {font: 'F2', size: 22, color: COLORS.forest});
  textCommand(`${percentage}%`, PAGE_WIDTH - MARGIN - 68, y - 31, {font: 'F2', size: 20, color: COLORS.fern});
  textCommand(`Generated ${dateText}`, MARGIN + 14, y - 57, {size: 9, color: COLORS.slate});
  y -= 91;
  paragraph(`Checked responses: ${responses.size} of ${questionCount}. Unchecked responses: ${uncheckedCount}; each is recorded as 0 marks.`, {size: 9.5, color: COLORS.slate, after: 5});
  for (const section of sections) {
    paragraph(`${section.label}: ${scoreForSection(section, awarded)} / ${section.marks} marks`, {font: 'F2', size: 10, color: COLORS.forest, after: 1});
  }
  paragraph('This report is generated in your browser from the answers checked in this session. It is not uploaded or sent to a server.', {size: 8.5, color: COLORS.muted, after: 10});

  let questionNumber = 0;
  for (const section of sections) {
    const sectionEarned = scoreForSection(section, awarded);
    sectionHeading(section.label, sectionEarned, section.marks);
    for (const question of section.questions) {
      questionNumber += 1;
      const response = responses.get(question.id);
      const earned = awarded.get(question.id) ?? 0;
      spacer(4);
      paragraph(`${questionNumber}. ${question.prompt}`, {font: 'F2', size: 10, leading: 13.5, color: COLORS.ink, after: 2});
      paragraph(`Marks awarded: ${earned} / ${question.marks}`, {font: 'F2', size: 9.5, color: earned === question.marks ? COLORS.green : COLORS.amber, after: 2});
      for (const line of reportResponseLines(question, response, earned)) {
        paragraph(line, {size: 8.9, leading: 12.3, color: COLORS.slate, x: MARGIN + 8, after: 1});
      }
      if (question.dataTable) {
        paragraph('Data supplied:', {font: 'F2', size: 8.9, color: COLORS.forest, x: MARGIN + 8, after: 1});
        question.dataTable.rows.forEach(row => paragraph(row.join(' | '), {size: 8.5, leading: 11, color: COLORS.muted, x: MARGIN + 14}));
      }
      paragraph(`Analysis: ${question.explanation}`, {size: 8.9, leading: 12.3, color: COLORS.ink, x: MARGIN + 8, after: 3});
    }
  }

  pages.forEach((commands, index) => {
    commands.push(`q ${colorCommand(COLORS.line)} RG 0.6 w ${MARGIN} ${FOOTER_Y + 14} m ${PAGE_WIDTH - MARGIN} ${FOOTER_Y + 14} l S Q`);
    commands.push(`BT /F1 8 Tf ${colorCommand(COLORS.muted)} rg 1 0 0 1 ${MARGIN} ${FOOTER_Y} Tm (BioAtlas | A3.1 marked homework) Tj ET`);
    commands.push(`BT /F1 8 Tf ${colorCommand(COLORS.muted)} rg 1 0 0 1 ${PAGE_WIDTH - MARGIN - 74} ${FOOTER_Y} Tm (Page ${index + 1} of ${pages.length}) Tj ET`);
  });
  return pages;
}

export function createMarkedHomeworkPdf(data) {
  const pages = buildReportPages(data);
  const firstPageObject = 3;
  const fontRegularObject = firstPageObject + pages.length * 2;
  const fontBoldObject = fontRegularObject + 1;
  const objects = [];
  objects[1] = '<< /Type /Catalog /Pages 2 0 R >>';
  const pageReferences = pages.map((_, index) => `${firstPageObject + index * 2} 0 R`).join(' ');
  objects[2] = `<< /Type /Pages /Kids [${pageReferences}] /Count ${pages.length} >>`;
  pages.forEach((commands, index) => {
    const pageObject = firstPageObject + index * 2;
    const contentObject = pageObject + 1;
    const stream = `${commands.join('\n')}\n`;
    objects[pageObject] = `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PAGE_WIDTH} ${PAGE_HEIGHT}] /Resources << /Font << /F1 ${fontRegularObject} 0 R /F2 ${fontBoldObject} 0 R >> >> /Contents ${contentObject} 0 R >>`;
    objects[contentObject] = `<< /Length ${stream.length} >>\nstream\n${stream}endstream`;
  });
  objects[fontRegularObject] = '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>';
  objects[fontBoldObject] = '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>';

  let pdf = '%PDF-1.4\n%BioAtlas marked homework report\n';
  const offsets = [0];
  for (let index = 1; index < objects.length; index += 1) {
    offsets[index] = pdf.length;
    pdf += `${index} 0 obj\n${objects[index]}\nendobj\n`;
  }
  const xrefOffset = pdf.length;
  pdf += `xref\n0 ${objects.length}\n0000000000 65535 f \n`;
  for (let index = 1; index < objects.length; index += 1) pdf += `${String(offsets[index]).padStart(10, '0')} 00000 n \n`;
  pdf += `trailer\n<< /Size ${objects.length} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;
  return new TextEncoder().encode(pdf);
}

export function downloadMarkedHomeworkPdf(data) {
  const bytes = createMarkedHomeworkPdf({...data, generatedAt: new Date()});
  const blob = new Blob([bytes], {type: 'application/pdf'});
  const objectUrl = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  const date = new Date().toISOString().slice(0, 10);
  anchor.href = objectUrl;
  anchor.download = `A3.1-Biodiversity-Marked-Homework-${date}.pdf`;
  anchor.style.display = 'none';
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1500);
}
