const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const seedQPos = html.indexOf('initialSeedQuestions = [');
// let's look for `let ` or `const ` or `var ` after seedQPos
const scriptEnd = html.indexOf('</script>', seedQPos);
console.log('scriptEnd position:', scriptEnd);

// Let's find matches for `\n    let ` or `\n    const ` after seedQPos
const nextVarMatch = html.substring(seedQPos).match(/\n\s*(?:let|const|var|function)\s+([a-zA-Z0-9_]+)/g);
if (nextVarMatch) {
  console.log('Next declarations:', nextVarMatch.slice(0, 10));
}
