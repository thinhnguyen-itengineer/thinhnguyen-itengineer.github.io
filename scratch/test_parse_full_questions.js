const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const seedQPos = html.indexOf('initialSeedQuestions = ');
const initVaultPos = html.indexOf('function initVaultDB', seedQPos);

const jsonText = html.substring(seedQPos + 'initialSeedQuestions = '.length, initVaultPos).trim().replace(/;$/, '');
console.log('JSON text length:', jsonText.length);
const questions = JSON.parse(jsonText);
console.log('Parsed successfully! Total questions:', questions.length);
questions.forEach(q => {
  console.log(`[${q.id}] (${q.topic_id}) ${q.question.substring(0, 50)}...`);
});
