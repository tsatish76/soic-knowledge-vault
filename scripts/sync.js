import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const coursesDir = path.join(rootDir, 'courses');
const queueFile = path.join(rootDir, 'verification-queue', 'index.md');
const rulesJsonFile = path.join(rootDir, 'public', 'soic_rules.json');
const rootRulesJsonFile = path.join(rootDir, 'soic_rules.json');
const sidebarJsonFile = path.join(rootDir, '.vitepress', 'sidebar.json');

// Ensure directories exist
if (!fs.existsSync(path.join(rootDir, 'public'))) {
  fs.mkdirSync(path.join(rootDir, 'public'), { recursive: true });
}
if (!fs.existsSync(path.join(rootDir, 'verification-queue'))) {
  fs.mkdirSync(path.join(rootDir, 'verification-queue'), { recursive: true });
}

console.log('🔄 Starting SOIC Ingestion & Synchronization Pipeline...\n');

const verificationItems = [];
const harvestedRules = [];
const courseStructure = {};

const rControl = /[\u0000-\u001f]/g;
const rSpecial = /[\s~`!@#$%^&*()\-_+=[\]{}|\\;:"'“”‘’<>,.?/]+/g;
const rCombining = /[\u0300-\u036F]/g;

function vpSlugify(str) {
  return String(str || '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[*_`]/g, '')
    .normalize('NFKD')
    .replace(rCombining, '')
    .replace(rControl, '')
    .replace(rSpecial, '-')
    .replace(/-{2,}/g, '-')
    .replace(/^-+|-+$/g, '')
    .replace(/^(\d)/, '_$1')
    .toLowerCase();
}

function slugify(text) {
  return vpSlugify(text);
}

function parseTimestampSec(ts) {
  if (!ts) return null;
  const parts = String(ts).trim().split(':').map(Number);
  if (parts.some(isNaN)) return null;
  if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
  if (parts.length === 2) return parts[0] * 60 + parts[1];
  return null;
}

function extractReportChapters(content, reportPath) {
  const lines = content.split(/\r?\n/);

  // 1. Collect actual Stage headings and their exact VitePress slug IDs
  const stageAnchors = new Map();
  const slugCounts = new Map();
  for (const rawLine of lines) {
    const trimmed = rawLine.trim();
    const hMatch = trimmed.match(/^#{1,6}\s+(.+)$/);
    if (!hMatch) continue;
    let baseSlug = vpSlugify(hMatch[1]);
    const count = slugCounts.get(baseSlug) || 0;
    slugCounts.set(baseSlug, count + 1);
    const finalSlug = count > 0 ? `${baseSlug}-${count}` : baseSlug;

    const stMatch = hMatch[1].match(/\bStage\s+(\d+[A-Za-z]?)\b/i);
    if (stMatch) {
      const key = stMatch[1].toUpperCase();
      if (!stageAnchors.has(key)) {
        stageAnchors.set(key, finalSlug);
      }
    }
  }

  // 2. Parse Section 3 (LECTURE MAP) markdown table
  const chapters = [];
  let inLectureMap = false;
  let inMapTable = false;

  for (const rawLine of lines) {
    const line = rawLine.trim();

    if (/^#{1,6}\s+(?:\d+\\?\.?\s*)?LECTURE\s+MAP\b/i.test(line)) {
      inLectureMap = true;
      inMapTable = false;
      continue;
    }

    if (inLectureMap && /^#{1,4}\s+/.test(line)) {
      if (chapters.length > 0) break;
      inLectureMap = false;
      inMapTable = false;
      continue;
    }

    if (!inLectureMap) continue;

    if (line.startsWith('|') && line.endsWith('|')) {
      const cells = line.split('|').slice(1, -1).map(c => c.trim());
      if (!inMapTable) {
        if (cells.some(c => /stage/i.test(c)) && cells.some(c => /timestamp/i.test(c))) {
          inMapTable = true;
        }
        continue;
      }

      if (/^[:\-\s|]+$/.test(line)) continue;
      if (cells.length < 3) continue;

      const stageRaw = cells[0].replace(/\*\*/g, '').replace(/^Stage\s*/i, '').trim();
      const stageKeyMatch = stageRaw.match(/(\d+[A-Za-z]?)/);
      const stageKey = stageKeyMatch ? stageKeyMatch[1].toUpperCase() : stageRaw;

      const title = cells[1].replace(/\*\*/g, '').trim();
      const tsCell = cells[2];

      // Parse start & optional end timestamps from formats like [[0:00:05–0:05:58](/transcripts/...)]
      const allTs = tsCell.match(/\d{1,2}:\d{2}(?::\d{2})?/g) || [];
      let startSeconds = allTs[0] ? parseTimestampSec(allTs[0]) : null;
      if (startSeconds === null) {
        const qMatch = tsCell.match(/[?&]t=(\d+)/);
        if (qMatch) startSeconds = parseInt(qMatch[1], 10);
      }
      const endSeconds = allTs[1] ? parseTimestampSec(allTs[1]) : null;
      const timestampRange = allTs.length >= 2
        ? `${allTs[0]}–${allTs[1]}`
        : (allTs[0] || '');

      const tvgpCell = cells[cells.length - 1] || '';
      const tags = [];
      const tagMatches = tvgpCell.match(/\[TVGP:\s*([^\]]+)\]/gi);
      if (tagMatches) {
        tagMatches.forEach(t => {
          const clean = t.replace(/\[TVGP:\s*|\]/gi, '').trim();
          if (clean && !tags.includes(clean)) tags.push(clean);
        });
      } else if (/theme|valuation|growth|promoter/i.test(tvgpCell)) {
        tvgpCell.split(/[,/]/).forEach(part => {
          const clean = part.trim();
          if (/^(Theme|Valuation|Growth|Promoter)$/i.test(clean) && !tags.includes(clean)) {
            tags.push(clean);
          }
        });
      }

      if (title && startSeconds !== null) {
        const slug = stageAnchors.get(stageKey);
        chapters.push({
          stage: stageRaw,
          title,
          startSeconds,
          endSeconds,
          timestampRange,
          tags,
          reportAnchor: slug ? `${reportPath}#${slug}` : reportPath
        });
      }
    } else if (inMapTable && line.length > 0 && !line.startsWith('|')) {
      break;
    }
  }

  return chapters;
}

// 1. Scan sub-course folders
const subcourses = fs.readdirSync(coursesDir, { withFileTypes: true })
  .filter(d => d.isDirectory() && !d.name.startsWith('.'))
  .map(d => d.name);

subcourses.forEach(sub => {
  const subPath = path.join(coursesDir, sub);
  const files = fs.readdirSync(subPath).filter(f => f.endsWith('.md'));
  
  courseStructure[sub] = {
    subcourse: sub.toUpperCase(),
    folder: sub,
    subCourseSummaryFile: null,
    summaryReferencesFile: null,
    reports: []
  };

  files.forEach(f => {
    if (/subcourse_summary/i.test(f)) {
      courseStructure[sub].subCourseSummaryFile = f;
    } else if (/summary_reference/i.test(f)) {
      courseStructure[sub].summaryReferencesFile = f;
    } else if (/_report\.md$/i.test(f)) {
      // Extract Lecture ID from file name e.g. FA_Lec01_Report.md -> Lec 01
      const lecMatch = f.match(/lec(\d+)/i);
      const lecNum = lecMatch ? parseInt(lecMatch[1], 10) : 999;
      
      // Extract title from file content & strip injected timestamp links/escapes
      const filePath = path.join(subPath, f);
      const content = fs.readFileSync(filePath, 'utf-8');
      const titleMatch = content.match(/[-*]\s*\*\*Title:?\*\*:?\s*(.+)/i);
      const rawTitle = titleMatch ? titleMatch[1].trim() : f.replace('.md', '');
      const title = rawTitle
        .replace(/\[\s*\[[^\]]+\]\([^)]+\)\s*\]/g, '')
        .replace(/\[\d{1,2}:\d{2}(?::\d{2})?[^\]]*\]/g, '')
        .replace(/\\([()\[\]&])/g, '$1')
        .replace(/\s{2,}/g, ' ')
        .trim();

      courseStructure[sub].reports.push({
        file: f,
        lecNum,
        title,
        link: `/courses/${sub}/${f.replace('.md', '')}`
      });
    }
  });

  // Sort reports by lecture number
  courseStructure[sub].reports.sort((a, b) => a.lecNum - b.lecNum);

  // 2. Auto-generate or update index.md for each sub-course if SubCourse_Summary exists
  if (courseStructure[sub].subCourseSummaryFile) {
    const summaryPath = path.join(subPath, courseStructure[sub].subCourseSummaryFile);
    const rawSummary = fs.readFileSync(summaryPath, 'utf-8');
    const indexPath = path.join(subPath, 'index.md');

    let quickNav = `<div class="subcourse-nav-box">\n`;
    quickNav += `  <div class="subcourse-nav-title">Sub-Course Quick Navigation</div>\n`;
    quickNav += `<div class="flex flex-wrap gap-2 mt-2">\n`;
    
    if (courseStructure[sub].summaryReferencesFile) {
      quickNav += `  <a class="sanchay-pill" href="./${courseStructure[sub].summaryReferencesFile.replace('.md', '')}">⚡ 3-Min Summary Cards (D2)</a>\n`;
    }
    
    courseStructure[sub].reports.forEach(r => {
      quickNav += `  <a class="ts-chip" href="${r.link}">Lec ${r.lecNum < 10 ? '0' + r.lecNum : r.lecNum}</a>\n`;
    });
    quickNav += `</div>\n</div>\n\n`;

    const indexContent = quickNav + rawSummary;
    fs.writeFileSync(indexPath, indexContent);
    console.log(`📑 Auto-generated index.md for [${sub.toUpperCase()}] from ${courseStructure[sub].subCourseSummaryFile}`);
  }
});

// 3. Auto-generate .vitepress/sidebar.json
const sidebarConfig = {};
const courseNames = {
  chk: 'CHK: TVGP Framework Checklist',
  cc: 'CC: TVGP Crash Course',
  fa: 'FA: Mastering Fundamental Analysis',
  vp: 'V&P: Corporate Valuation & Strategy',
  bf: 'BF: Behavioural Finance',
  bs: 'BS: Buy Sell (When to Buy & Sell)',
  fas: 'FAS: Filter A Stock',
  ai: 'AI: AI-Powered Investor'
};

subcourses.forEach(sub => {
  const c = courseStructure[sub];
  const items = [
    { text: '🗺️ Sub-Course Overview (D3)', link: `/courses/${sub}/` }
  ];

  if (c.summaryReferencesFile) {
    items.push({
      text: '⚡ Summary Reference Cards (D2)',
      link: `/courses/${sub}/${c.summaryReferencesFile.replace('.md', '')}`
    });
  }

  if (c.reports.length > 0) {
    const reportItems = c.reports.map(r => ({
      text: `Lec ${r.lecNum < 10 ? '0' + r.lecNum : r.lecNum}: ${r.title}`,
      link: r.link
    }));
    items.push({
      text: '📑 Detailed Lecture Reports (D1)',
      collapsed: false,
      items: reportItems
    });
  }

  sidebarConfig[`/courses/${sub}/`] = [
    {
      text: courseNames[sub] || `${sub.toUpperCase()} Sub-Course`,
      items
    }
  ];
});

// Add Verification Queue sidebar
sidebarConfig['/verification-queue/'] = [
  {
    text: 'Quality Assurance',
    items: [
      { text: '🛡️ Pending Verification Queue', link: '/verification-queue/' }
    ]
  }
];

// Add Transcripts sidebar (collapsed by default on Hub; auto-expands ONLY the active course)
function cleanTranscriptTitle(rawTitle) {
  return String(rawTitle || '')
    .replace(/^\d{2}\.\d{2}\.\d{2}\s+/, '')
    .replace(/\s*\|\s*/g, ' — ')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

function formatTranscriptSidebarLabel(t) {
  const lecMatch = t.lectureId.match(/lec(\d+)/i);
  const lecPrefix = lecMatch ? `Lec ${lecMatch[1].padStart(2, '0')}` : t.lectureId;
  return `${lecPrefix}: ${cleanTranscriptTitle(t.lectureTitle)}`;
}

const manifestFile = path.join(rootDir, 'public', 'data', 'transcripts', 'manifest.json');
const themeManifestFile = path.join(rootDir, '.vitepress', 'transcripts-manifest.json');
let parsedTranscriptManifest = null;
if (fs.existsSync(manifestFile)) {
  try {
    const manifest = JSON.parse(fs.readFileSync(manifestFile, 'utf-8'));
    parsedTranscriptManifest = manifest;
    const transcriptSubs = ['chk', 'cc', 'fa', 'vp', 'bf', 'bs', 'fas', 'ai'];

    const buildTranscriptSidebar = (activeSub) => {
      const items = [
        { text: '🎙️ Transcripts Library', link: '/transcripts/' }
      ];

      transcriptSubs.forEach(sub => {
        if (manifest[sub] && manifest[sub].length > 0) {
          items.push({
            text: courseNames[sub] || sub.toUpperCase(),
            collapsed: sub !== activeSub,
            items: manifest[sub].map(t => ({
              text: formatTranscriptSidebarLabel(t),
              link: t.pageUrl
            }))
          });
        }
      });

      return items;
    };

    // Hub root: all 8 courses collapsed cleanly
    sidebarConfig['/transcripts/'] = buildTranscriptSidebar(null);

    // Individual course transcript routes: auto-expand ONLY the matching course
    transcriptSubs.forEach(sub => {
      if (manifest[sub] && manifest[sub].length > 0) {
        sidebarConfig[`/transcripts/${sub}/`] = buildTranscriptSidebar(sub);
      }
    });
  } catch (err) {
    console.warn('Could not parse transcripts manifest for sidebar:', err);
  }
}

fs.writeFileSync(sidebarJsonFile, JSON.stringify(sidebarConfig, null, 2));
console.log(`🧭 Auto-generated dynamic sidebar configuration: ${path.relative(rootDir, sidebarJsonFile)}`);

// 4. Scan all markdown files for Rules, Verification Tags, and sanitize unclosed angle brackets
function walkAllMd(dir) {
  let files = [];
  if (!fs.existsSync(dir)) return files;
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files = files.concat(walkAllMd(fullPath));
    } else if (entry.isFile() && entry.name.endsWith('.md') && !entry.name.startsWith('.')) {
      files.push(fullPath);
    }
  }
  return files;
}

const allMdFiles = walkAllMd(coursesDir);
console.log(`\n📁 Processing ${allMdFiles.length} course documents for rules & QA...`);

const reportChaptersByLecture = new Map();

allMdFiles.forEach(file => {
  let content = fs.readFileSync(file, 'utf-8');
  const relPath = path.relative(rootDir, file).replace(/\\/g, '/');

  if (/_report\.md$/i.test(file)) {
    const lecKey = path.basename(file, '.md').replace(/_report$/i, '').toLowerCase();
    const reportRoute = `/${relPath.replace('.md', '')}`;
    const chapters = extractReportChapters(content, reportRoute);
    if (chapters.length > 0) {
      reportChaptersByLecture.set(lecKey, chapters);
    }
  }
  
  // Sanitize rogue angle bracket placeholders like <N>, <Stage Title>, <pillar>, <name>
  // Avoid replacing valid HTML like <span, <a, <div, </ or anything already inside code blocks / backticks
  let sanitized = false;
  const htmlTags = ['div', 'span', 'b', 'i', 'a', 'p', 'details', 'summary', 'br', 'hr', 'code', 'pre'];
  const sanitizedContent = content
    .split(/(```[\s\S]*?```|`[^`\n]+`)/g)
    .map((segment, idx) => {
      // Odd indices are fenced code blocks or inline code spans; leave untouched
      if (idx % 2 === 1) return segment;
      return segment.replace(/<([a-zA-Z0-9_\s]{1,30})>/g, (match, tag) => {
        if (!htmlTags.includes(tag.toLowerCase().trim())) {
          sanitized = true;
          return `\`<${tag}>\``;
        }
        return match;
      });
    })
    .join('');

  if (sanitized) {
    fs.writeFileSync(file, sanitizedContent);
    content = sanitizedContent;
  }

  const lines = content.split('\n');
  let currentCourse = 'GEN';
  if (relPath.includes('/chk/')) currentCourse = 'CHK';
  else if (relPath.includes('/cc/')) currentCourse = 'CC';
  else if (relPath.includes('/fa/')) currentCourse = 'FA';
  else if (relPath.includes('/vp/')) currentCourse = 'V&P';
  else if (relPath.includes('/bf/')) currentCourse = 'BF';
  else if (relPath.includes('/bs/')) currentCourse = 'BS';
  else if (relPath.includes('/fas/')) currentCourse = 'FAS';
  else if (relPath.includes('/ai/')) currentCourse = 'AI';

  let currentLecture = path.basename(file, '.md').toUpperCase();
  let currentStage = 'General';
  let currentStageSlug = '';
  let lastTimestamp = '[00:00]';

  let inTable = false;
  let tableHeaders = [];
  let tableRows = [];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();

    // Track stages / headings
    if (line.startsWith('#')) {
      const headingMatch = line.match(/^#+\s*(.+)$/);
      if (headingMatch) {
        currentStage = headingMatch[1].trim();
        currentStageSlug = slugify(currentStage);
      }
    }

    // Track audio timestamps like [14:22] or [01:14:22]
    const tsMatch = line.match(/\[(\d{1,2}:\d{2}(?::\d{2})?)\]/);
    if (tsMatch) {
      lastTimestamp = tsMatch[1];
    }

    // Scan for [? verify ...] tags
    if (line.includes('[?') || line.includes('[? verify') || line.includes('[? Hindi')) {
      const verifyMatches = line.match(/\[\?\s*([^\]]+)\]/g);
      if (verifyMatches) {
        verifyMatches.forEach(m => {
          verificationItems.push({
            course: currentCourse,
            lecture: currentLecture,
            stage: currentStage,
            anchor: `/${relPath.replace('.md', '')}#${currentStageSlug}`,
            timestamp: lastTimestamp,
            flaggedText: m,
            file: relPath,
            line: i + 1
          });
        });
      }
    }

    // Parse Markdown tables for Rules & Thresholds
    if (line.startsWith('|') && line.endsWith('|')) {
      const cells = line.split('|').slice(1, -1).map(c => c.trim());
      if (!inTable) {
        if (cells.some(c => /metric|threshold|rule|parameter|indicator|benchmark/i.test(c))) {
          inTable = true;
          tableHeaders = cells.map(c => c.toLowerCase());
          tableRows = [];
        }
      } else {
        if (!line.includes('---')) {
          tableRows.push(cells);
        }
      }
    } else {
      if (inTable && tableRows.length > 0) {
        tableRows.forEach(row => {
          const ruleObj = {
            course: currentCourse,
            lecture: currentLecture,
            stage: currentStage,
            anchor: `/${relPath.replace('.md', '')}#${currentStageSlug}`,
            metric: '',
            threshold: '',
            rationale: ''
          };
          tableHeaders.forEach((h, idx) => {
            if (/metric|parameter|indicator|rule/i.test(h)) ruleObj.metric = row[idx] || '';
            else if (/threshold|benchmark|value|condition/i.test(h)) ruleObj.threshold = row[idx] || '';
            else if (/why|rationale|caution|interpretation|stage/i.test(h)) ruleObj.rationale = row[idx] || '';
          });
          if (ruleObj.metric && ruleObj.threshold) {
            harvestedRules.push(ruleObj);
          }
        });
        inTable = false;
        tableHeaders = [];
        tableRows = [];
      }
    }
  }
});

// 5. Save Sanchay Rules JSON
console.log(`📊 Harvested ${harvestedRules.length} decision rules from course tables.`);
fs.writeFileSync(rulesJsonFile, JSON.stringify(harvestedRules, null, 2));
fs.writeFileSync(rootRulesJsonFile, JSON.stringify(harvestedRules, null, 2));
console.log(`✅ Saved Sanchay rules to: ${path.relative(rootDir, rulesJsonFile)}`);

// 6. Write Centralized Verification Queue Page
console.log(`🔍 Detected ${verificationItems.length} items flagged for audio verification.`);
let queueMd = `# 🛡️ Quality Assurance: Pending Verification Queue\n\n`;
queueMd += `> [!NOTE]\n`;
queueMd += `> Grounded in source lecture recordings. This page automatically collects all segments marked with \`[? verify]\`, \`[?]\`, or \`[? Hindi unclear]\` from NotebookLM outputs.\n`;
queueMd += `> Listen to the specified audio timestamp to verify, then edit the Markdown file to clear the tag.\n\n`;
queueMd += `**Total Pending Items:** ${verificationItems.length}\n\n`;

if (verificationItems.length === 0) {
  queueMd += `🎉 **All course lectures are 100% verified against original recordings!**\n`;
} else {
  queueMd += `| # | Course | Lecture | Stage & Link | Timestamp | Flagged Note | Action |\n`;
  queueMd += `|---|---|---|---|---|---|---|\n`;
  verificationItems.forEach((item, index) => {
    queueMd += `| ${index + 1} | \`${item.course}\` | **${item.lecture}** | [${item.stage}](${item.anchor}) | \`[${item.timestamp}]\` | <span class="unverified-tag">${item.flaggedText.replace(/\|/g, '\\|')}</span> | [Verify on GitHub](${item.anchor}) |\n`;
  });
}

queueMd += `\n\n---\n*Auto-generated by \`scripts/sync.js\` at ${new Date().toISOString()}*\n`;
fs.writeFileSync(queueFile, queueMd);
console.log(`✅ Updated Verification Queue at: ${path.relative(rootDir, queueFile)}`);

// 7. Enrich .vitepress/transcripts-manifest.json with Lecture Map Chapters & QA Verify Markers
if (parsedTranscriptManifest) {
  let totalChaptersLinked = 0;
  const verifyByLecture = new Map();

  verificationItems.forEach(v => {
    // Only capture lecture report QA flags for quick audio verification markers
    if (!v.lecture.endsWith('_REPORT')) return;
    const key = v.lecture.replace(/_REPORT$/i, '').toLowerCase();
    const sec = parseTimestampSec(v.timestamp);
    if (sec === null) return;
    if (!verifyByLecture.has(key)) verifyByLecture.set(key, []);
    verifyByLecture.get(key).push({
      timestamp: v.timestamp,
      seconds: sec,
      note: v.flaggedText,
      anchor: v.anchor
    });
  });

  Object.keys(parsedTranscriptManifest).forEach(sub => {
    const arr = parsedTranscriptManifest[sub] || [];
    arr.forEach(item => {
      const lecKey = item.lectureId.toLowerCase();
      const chapters = reportChaptersByLecture.get(lecKey) || [];
      if (chapters.length > 0) {
        item.chapters = chapters;
        totalChaptersLinked += chapters.length;
      }
      const vMarkers = verifyByLecture.get(lecKey) || [];
      if (vMarkers.length > 0) {
        item.verifyMarkers = vMarkers;
      }
    });
  });

  fs.writeFileSync(themeManifestFile, JSON.stringify(parsedTranscriptManifest, null, 2));
  console.log(`📚 Enriched transcripts manifest with ${totalChaptersLinked} Lecture Map chapters.`);
}

console.log('\n✨ Pipeline synchronization completed successfully!\n');
