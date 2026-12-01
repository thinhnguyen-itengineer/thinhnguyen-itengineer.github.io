const fs = require('fs');

const html = fs.readFileSync('index.html', 'utf8');

const qRegex = /{\s*id:\s*['"](AI_\d+)['"],\s*folderId:\s*['"]([^'"]+)['"],\s*title:\s*['"]([^'"]+)['"]/g;
let m;
console.log('AI questions in index.html:');
while ((m = qRegex.exec(html)) !== null) {
  console.log(`- ${m[1]} in folder '${m[2]}': ${m[3]}`);
}

const topicRegex = /{\s*id:\s*['"](ai-[^'"]+)['"],\s*name:\s*['"]([^'"]+)['"]/g;
console.log('\nAI topics in index.html:');
while ((m = topicRegex.exec(html)) !== null) {
  console.log(`- ${m[1]}: ${m[2]}`);
}
