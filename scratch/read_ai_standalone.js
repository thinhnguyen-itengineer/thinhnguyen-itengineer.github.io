const fs = require('fs');
const content = fs.readFileSync('interview-vault/ai-engineering/01-ai-developer-prompting-and-tricky-traps.html', 'utf8');
console.log('Size:', content.length);
console.log('Head (first 500 chars):');
console.log(content.substring(0, 500));
console.log('Middle snippet around body:');
const bodyIdx = content.indexOf('<body');
console.log(content.substring(bodyIdx, bodyIdx + 500));
