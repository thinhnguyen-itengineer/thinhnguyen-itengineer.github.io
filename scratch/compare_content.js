const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const seedQPos = html.indexOf('initialSeedQuestions = ');
const initVaultPos = html.indexOf('function initVaultDB', seedQPos);

const jsonText = html.substring(seedQPos + 'initialSeedQuestions = '.length, initVaultPos).trim().replace(/;$/, '');
const questions = JSON.parse(jsonText);

['AI_001', 'AI_002', 'AI_003'].forEach(id => {
  const q = questions.find(x => x.id === id);
  const mdFile = fs.readFileSync(`scratch/${id}.md`, 'utf8');
  if (!q) {
    console.log(`${id}: NOT FOUND in index.html!`);
  } else {
    const isSame = q.answer_markdown === mdFile;
    console.log(`${id}: in HTML length = ${q.answer_markdown.length}, mdFile length = ${mdFile.length}, is exact match: ${isSame}`);
    if (!isSame) {
      console.log(`Difference in lengths: HTML=${q.answer_markdown.length} vs MD=${mdFile.length}`);
    }
  }
});
