// Generate FAQPage data from visible FAQ blocks on static Astro pages.
// Supports both <details class="faq-item"> and the button-based
// <div class="faq-item"> pattern used on product pages.
// The generated file is imported by BaseLayout so the structured data always
// matches the Q&A that a visitor can actually see on the page.
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const pagesDir = path.join(root, 'src', 'pages');
const outFile = path.join(root, 'src', 'data', 'faq-schema.json');

function walk(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...walk(full));
    } else if (entry.isFile() && entry.name.endsWith('.astro')) {
      files.push(full);
    }
  }
  return files;
}

function decodeEntities(text) {
  return text
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#x27;/g, "'")
    .replace(/&mdash;/g, '—')
    .replace(/&ndash;/g, '–')
    .replace(/&hellip;/g, '…');
}

function plainText(html) {
  return decodeEntities(
    html
      .replace(/<br\s*\/?>/gi, ' ')
      .replace(/<\/(p|li|div|h[1-6])>/gi, ' ')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
  );
}

function routeFor(file) {
  const rel = path.relative(pagesDir, file).split(path.sep).join('/');
  if (rel.includes('[') || rel.startsWith('admin/')) return null;
  if (!rel.endsWith('/index.astro') && rel !== 'index.astro') return null;
  const dir = rel === 'index.astro' ? '' : rel.slice(0, -'index.astro'.length);
  return `/${dir}`.replace(/\/+$/, '') + '/';
}

// Return the full outer HTML of every matching tag, respecting nested tags
// of the same name (the button-based FAQ uses nested <div> elements).
function extractBlocks(source, tagName) {
  const openRe = new RegExp(
    `<${tagName}\\b[^>]*class="[^"]*\\bfaq-item\\b[^"]*"[^>]*>`,
    'gi'
  );
  const tagRe = new RegExp(`<\\/?${tagName}\\b[^>]*>`, 'gi');
  const blocks = [];
  let match;
  while ((match = openRe.exec(source)) !== null) {
    const start = match.index;
    tagRe.lastIndex = start;
    let depth = 0;
    let end = start;
    let tag;
    while ((tag = tagRe.exec(source)) !== null) {
      if (tag[0].startsWith('</')) {
        depth -= 1;
      } else {
        depth += 1;
      }
      if (depth === 0) {
        end = tagRe.lastIndex;
        break;
      }
    }
    if (end > start) {
      blocks.push(source.slice(start, end));
      openRe.lastIndex = end;
    }
  }
  return blocks;
}

function readQuestionAndAnswer(block, tagName) {
  if (tagName === 'details') {
    const summary = block.match(/<summary[^>]*>([\s\S]*?)<\/summary>/i);
    if (!summary) return null;
    const answerHtml = block.replace(/<summary[^>]*>[\s\S]*?<\/summary>/i, '');
    return { questionHtml: summary[1], answerHtml };
  }

  const button = block.match(/<button[^>]*class="[^"]*\bfaq-question\b[^"]*"[^>]*>([\s\S]*?)<\/button>/i);
  if (button) {
    const answer = block.match(
      /<div[^>]*class="[^"]*\bfaq-answer-inner\b[^"]*"[^>]*>([\s\S]*?)<\/div>/i
    ) || block.match(/<div[^>]*class="[^"]*\bfaq-answer\b[^"]*"[^>]*>([\s\S]*?)<\/div>/i);
    if (!answer) return null;
    const questionHtml = button[1].replace(
      /<span[^>]*class="[^"]*\bfaq-icon\b[^"]*"[^>]*>[\s\S]*?<\/span>/gi,
      ''
    );
    return { questionHtml, answerHtml: answer[1] };
  }

  // Some pages wrap a native <details> block in <div class="faq-item">.
  const nestedDetails = block.match(/<details[^>]*>([\s\S]*?)<\/details>/i);
  if (nestedDetails) {
    const summary = nestedDetails[1].match(/<summary[^>]*>([\s\S]*?)<\/summary>/i);
    if (!summary) return null;
    const answerHtml = nestedDetails[1].replace(/<summary[^>]*>[\s\S]*?<\/summary>/i, '');
    return { questionHtml: summary[1], answerHtml };
  }

  // Older product pages use <h4>Question</h4><p>Answer</p>.
  const heading = block.match(/<h[34][^>]*>([\s\S]*?)<\/h[34]>/i);
  if (!heading) return null;
  const answerHtml = block.replace(heading[0], '');
  return { questionHtml: heading[1], answerHtml };
}

const faqSchema = {};
let questionCount = 0;

for (const file of walk(pagesDir)) {
  const route = routeFor(file);
  if (!route) continue;

  const source = fs.readFileSync(file, 'utf8');
  // Pages using the shared FAQ component already emit FAQPage themselves.
  if (/<FAQ\b/.test(source)) continue;

  const items = [];
  const seen = new Set();

  for (const tagName of ['details', 'div']) {
    for (const block of extractBlocks(source, tagName)) {
      const parsed = readQuestionAndAnswer(block, tagName);
      if (!parsed) continue;
      // Do not turn unresolved Astro expressions into user-visible schema text.
      if (/[{}]/.test(parsed.answerHtml)) continue;

      const question = plainText(parsed.questionHtml);
      const answer = plainText(parsed.answerHtml);
      if (question.length < 8 || answer.length < 20) continue;
      if (seen.has(question)) continue;

      seen.add(question);
      items.push({ question, answer });
    }
  }

  if (items.length > 0) {
    faqSchema[route] = items;
    questionCount += items.length;
  }
}

const sorted = Object.fromEntries(
  Object.keys(faqSchema)
    .sort()
    .map((key) => [key, faqSchema[key]])
);

fs.mkdirSync(path.dirname(outFile), { recursive: true });
fs.writeFileSync(outFile, JSON.stringify(sorted, null, 2) + '\n', 'utf8');

console.log(
  `[faq-schema] ${Object.keys(sorted).length} routes, ${questionCount} questions -> ${path.relative(root, outFile)}`
);
