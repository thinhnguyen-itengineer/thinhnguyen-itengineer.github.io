const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const seedQPos = html.indexOf('initialSeedQuestions = [');
const endQPos = html.indexOf('];', seedQPos);
const questionsJson = html.substring(seedQPos + 'initialSeedQuestions = '.length, endQPos + 1);
const questions = JSON.parse(questionsJson);
console.log('Questions count:', questions.length);
questions.forEach(q => console.log(`- [${q.id}] topic: ${q.topic_id} -> ${q.question.substring(0, 60)}...`));
