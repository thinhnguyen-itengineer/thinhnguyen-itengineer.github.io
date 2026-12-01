const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const seedQPos = html.indexOf('initialSeedQuestions = ');
const initVaultPos = html.indexOf('function initVaultDB', seedQPos);
const jsonText = html.substring(seedQPos + 'initialSeedQuestions = '.length, initVaultPos).trim().replace(/;$/, '');
const questions = JSON.parse(jsonText);

const q1 = questions.find(x => x.id === 'AI_001');
const md1 = fs.readFileSync('scratch/AI_001.md', 'utf8');

console.log('=== CURRENT HTML AI_001 HEAD (first 400 chars) ===');
console.log(q1.answer_markdown.substring(0, 400));
console.log('\n=== SCRATCH AI_001.MD HEAD (first 400 chars) ===');
console.log(md1.substring(0, 400));
