const fs = require('fs');

const html = fs.readFileSync('index.html', 'utf8');

const markedMatches = [];
let re = /marked\.[a-zA-Z0-9_]+/g;
let m;
while ((m = re.exec(html)) !== null) {
  markedMatches.push(m[0]);
}
console.log('marked usages:', [...new Set(markedMatches)]);

const renderMatches = html.indexOf('marked.parse(');
if (renderMatches !== -1) {
  console.log('Snippet around marked.parse:');
  console.log(html.substring(renderMatches - 200, renderMatches + 300));
}
