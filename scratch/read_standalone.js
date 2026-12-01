const fs = require('fs');

const f = fs.readFileSync('interview-vault/ai-engineering/01-ai-developer-prompting-and-tricky-traps.html', 'utf8');
console.log('Size:', f.length);
console.log(f.substring(0, 600));
