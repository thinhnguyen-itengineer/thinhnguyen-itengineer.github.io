const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const seedQPos = html.indexOf('initialSeedQuestions = [');
console.log('initialSeedQuestions start:', seedQPos);

// Search for the end of initialSeedQuestions, which is followed by e.g. let currentFolderId = ... or similar
const afterSeedQ = html.indexOf('let currentFolderId', seedQPos);
console.log('let currentFolderId position:', afterSeedQ);

if (afterSeedQ !== -1) {
  const sliceBefore = html.substring(afterSeedQ - 100, afterSeedQ);
  console.log('Slice before let currentFolderId:\n', sliceBefore);
}
