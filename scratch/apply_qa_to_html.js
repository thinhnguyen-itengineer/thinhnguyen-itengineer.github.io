const fs = require('fs');
const path = require('path');

// 1. Read markdown files
const md1 = fs.readFileSync(path.join(__dirname, 'AI_001.md'), 'utf8');
const md2 = fs.readFileSync(path.join(__dirname, 'AI_002.md'), 'utf8');
const md3 = fs.readFileSync(path.join(__dirname, 'AI_003.md'), 'utf8');

console.log('Read MD sizes:', {
  AI_001: md1.length,
  AI_002: md2.length,
  AI_003: md3.length
});

// 2. Read index.html and update initialSeedQuestions
const htmlPath = path.join(__dirname, '..', 'index.html');
const html = fs.readFileSync(htmlPath, 'utf8');

const seedQStartTag = 'initialSeedQuestions = ';
const seedQPos = html.indexOf(seedQStartTag);
if (seedQPos === -1) {
  throw new Error('Could not find initialSeedQuestions in index.html');
}

const initVaultPos = html.indexOf('function initVaultDB', seedQPos);
if (initVaultPos === -1) {
  throw new Error('Could not find function initVaultDB in index.html');
}

const beforeJson = html.substring(0, seedQPos + seedQStartTag.length);
const afterJsonWithSemi = html.substring(initVaultPos - 10, initVaultPos);
const semiPos = html.lastIndexOf(';', initVaultPos);
const jsonText = html.substring(seedQPos + seedQStartTag.length, semiPos).trim();
const afterJson = html.substring(semiPos);

const questions = JSON.parse(jsonText);

const aiConfigs = [
  {
    id: 'AI_001',
    file: '01-ai-developer-prompting-and-tricky-traps.html',
    topic_id: 'ai-engineering',
    question: '[AI_001] Lập trình cùng AI (Copilot, Cursor): Kỹ thuật Prompting Chuẩn Kỹ sư & 4 Bẫy Ngầm Hóc Búa (Tricky Traps)',
    question_vi: '[AI_001] Lập trình cùng AI (Copilot, Cursor): Kỹ thuật Prompting Chuẩn Kỹ sư & 4 Bẫy Ngầm Hóc Búa (Tricky Traps)',
    question_en: '[AI_001] Pair Programming with AI (Copilot, Cursor): Production-Grade Prompting & 4 Tricky Traps',
    tags: ['FPT Software', 'Techcombank', 'KMS', 'Copilot', 'Cursor', 'Prompt Engineering', 'Senior Traps', 'C# .NET 8'],
    difficulty: 'Senior',
    status: 'mastered',
    markdown: md1
  },
  {
    id: 'AI_002',
    file: '02-enterprise-rag-chunking-hybrid-search-semantic-cache.html',
    topic_id: 'ai-engineering',
    question: '[AI_002] Kiến trúc RAG Doanh Nghiệp: 4 Cạm Bẫy Hóc Búa về Chunking, Vector Search & Chi Phí',
    question_vi: '[AI_002] Kiến trúc RAG Doanh Nghiệp: 4 Cạm Bẫy Hóc Búa về Chunking, Vector Search & Chi Phí',
    question_en: '[AI_002] Enterprise RAG Architecture: 4 Tricky Traps in Chunking, Vector Search & LLM Cost',
    tags: ['VinBigData', 'Viettel AI', 'MoMo', 'Techcombank', 'Enterprise RAG', 'Chunking', 'Hybrid Search', 'Semantic Cache', 'Vector DB'],
    difficulty: 'Tech Lead / Architect',
    status: 'mastered',
    markdown: md2
  },
  {
    id: 'AI_003',
    file: '03-ai-agents-tool-calling-zero-trust-prompt-injection.html',
    topic_id: 'ai-engineering',
    question: '[AI_003] AI Agents & Tool Calling: 4 Cạm Bẫy Bảo Mật, Prompt Injection & Vỡ Schema',
    question_vi: '[AI_003] AI Agents & Tool Calling: 4 Cạm Bẫy Bảo Mật, Prompt Injection & Vỡ Schema',
    question_en: '[AI_003] Autonomous AI Agents & Tool Calling: 4 Tricky Security Traps, Prompt Injection & Schema Breakage',
    tags: ['MoMo Fintech', 'ZaloPay', 'One Mount', 'Techcombank', 'AI Agents', 'Tool Calling', 'Function Calling', 'Prompt Injection', 'Zero-Trust'],
    difficulty: 'Tech Lead / Architect',
    status: 'mastered',
    markdown: md3
  }
];

const nowIso = new Date().toISOString();

aiConfigs.forEach(cfg => {
  const existingIdx = questions.findIndex(q => q.id === cfg.id);
  const qObj = {
    id: cfg.id,
    file: cfg.file,
    topic_id: cfg.topic_id,
    question: cfg.question,
    question_vi: cfg.question_vi,
    question_en: cfg.question_en,
    tags: cfg.tags,
    difficulty: cfg.difficulty,
    status: cfg.status,
    updated_at: nowIso,
    answer_markdown: cfg.markdown
  };
  if (existingIdx !== -1) {
    questions[existingIdx] = qObj;
    console.log(`Updated existing question: ${cfg.id}`);
  } else {
    questions.push(qObj);
    console.log(`Added new question: ${cfg.id}`);
  }
});

const updatedJsonText = JSON.stringify(questions, null, 2);
const newHtml = beforeJson + updatedJsonText + afterJson;

fs.writeFileSync(htmlPath, newHtml, 'utf8');
console.log('Successfully updated index.html! New file size:', newHtml.length);

// 3. Generate Standalone HTML files
const standaloneDir = path.join(__dirname, '..', 'interview-vault', 'ai-engineering');
if (!fs.existsSync(standaloneDir)) {
  fs.mkdirSync(standaloneDir, { recursive: true });
}

function generateStandaloneHtml(cfg) {
  return `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${cfg.id} - ${cfg.question}</title>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap">
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200" />
  <script src="https://cdn.tailwindcss.com"></script>
  <script src="https://cdn.jsdelivr.net/npm/marked/marked.min.js"></script>
  <style>
    body {
      font-family: 'Plus Jakarta Sans', sans-serif;
      background-color: #0f172a;
      color: #cbd5e1;
      line-height: 1.6;
    }
    .content-box {
      max-width: 960px;
      margin: 40px auto;
      background: #1e293b;
      padding: 36px 44px;
      border-radius: 16px;
      box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.3), 0 8px 10px -6px rgba(0, 0, 0, 0.3);
      border: 1px solid #334155;
    }
    .sd-source-box {
      background: #1e293b;
      border: 1px solid #3b82f6;
      border-left: 5px solid #3b82f6;
      border-radius: 8px;
      padding: 18px 20px;
      margin: 20px 0 28px 0;
      color: #e2e8f0;
      box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.2);
    }
    .sd-source-box strong {
      color: #93c5fd;
    }
    .sd-comparison-table {
      width: 100%;
      border-collapse: collapse;
      margin: 24px 0;
      border-radius: 8px;
      overflow: hidden;
      border: 1px solid #334155;
    }
    .sd-comparison-table th {
      padding: 14px 16px;
      font-size: 14px;
      font-weight: 700;
      text-align: left;
    }
    .sd-comparison-table td {
      padding: 14px 16px;
      font-size: 13.5px;
      border-top: 1px solid #334155;
      vertical-align: top;
    }
    .sd-analogy-box {
      background: #0f172a;
      border: 1px solid #475569;
      border-radius: 10px;
      padding: 20px 24px;
      margin: 24px 0;
    }
    pre {
      background: #090d16 !important;
      border: 1px solid #334155 !important;
      border-radius: 8px !important;
      padding: 16px !important;
      overflow-x: auto;
      font-family: 'JetBrains Mono', monospace !important;
      font-size: 13px !important;
      color: #e2e8f0 !important;
      margin: 16px 0 !important;
    }
    code {
      font-family: 'JetBrains Mono', monospace;
      font-size: 0.9em;
      color: #38bdf8;
      background: rgba(56, 189, 248, 0.1);
      padding: 2px 6px;
      border-radius: 4px;
    }
    pre code {
      background: transparent !important;
      padding: 0 !important;
      color: inherit !important;
    }
    h2 {
      font-size: 1.35rem;
      font-weight: 700;
      color: #f8fafc;
      margin-top: 32px;
      margin-bottom: 16px;
      border-bottom: 1px solid #334155;
      padding-bottom: 8px;
    }
    h3 {
      font-size: 1.15rem;
      font-weight: 600;
      color: #38bdf8;
      margin-top: 20px;
      margin-bottom: 10px;
    }
    /* Language visibility */
    body[data-vault-lang="vi"] .lang-en { display: none !important; }
    body[data-vault-lang="en"] .lang-vi { display: none !important; }
    .lang-toggle-btn {
      padding: 6px 12px;
      border-radius: 6px;
      font-size: 12px;
      font-weight: 600;
      cursor: pointer;
      border: 1px solid #475569;
      background: #1e293b;
      color: #94a3b8;
    }
    .lang-toggle-btn.active {
      background: #2563eb;
      color: #ffffff;
      border-color: #3b82f6;
    }
  </style>
</head>
<body data-vault-lang="vi">
  <div class="content-box">
    <div class="mb-6 flex items-center justify-between border-b border-slate-700 pb-4">
      <div>
        <span class="inline-block px-3 py-1 bg-blue-500/20 text-blue-400 border border-blue-500/30 rounded-full text-xs font-bold">${cfg.id}</span>
        <span class="text-xs text-slate-400 ml-2">Enterprise AI Engineering Vault</span>
      </div>
      <div class="flex items-center gap-3">
        <div class="flex items-center bg-slate-900 p-1 rounded-lg border border-slate-700">
          <button class="lang-toggle-btn active" onclick="switchLang('vi', this)">VI</button>
          <button class="lang-toggle-btn ml-1" onclick="switchLang('en', this)">EN</button>
        </div>
        <a href="../../index.html#interview-prep" class="text-sm text-blue-400 hover:text-blue-300 hover:underline">← Quay lại Vault</a>
      </div>
    </div>
    <h1 class="text-2xl font-bold text-slate-100 mb-2 lang-vi">${cfg.question_vi}</h1>
    <h1 class="text-2xl font-bold text-slate-100 mb-2 lang-en">${cfg.question_en}</h1>
    <div class="flex flex-wrap gap-2 mb-6">
      ${cfg.tags.map(t => `<span class="text-xs px-2.5 py-1 bg-slate-800 text-slate-300 rounded border border-slate-700 font-mono">${t}</span>`).join('\n      ')}
    </div>
    
    <div id="markdown-container"></div>
  </div>

  <script>
    const rawMarkdown = ${JSON.stringify(cfg.markdown)};
    document.getElementById('markdown-container').innerHTML = rawMarkdown;

    function switchLang(lang, btn) {
      document.body.setAttribute('data-vault-lang', lang);
      document.querySelectorAll('.lang-toggle-btn').forEach(b => b.classList.remove('active'));
      if (btn) btn.classList.add('active');
    }
  </script>
</body>
</html>`;
}

aiConfigs.forEach(cfg => {
  const filePath = path.join(standaloneDir, cfg.file);
  fs.writeFileSync(filePath, generateStandaloneHtml(cfg), 'utf8');
  console.log(`Generated standalone HTML: ${cfg.file}`);
});

console.log('ALL DONE! Ready for syntax verification.');
