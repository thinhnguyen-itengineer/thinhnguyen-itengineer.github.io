const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const seedQPos = html.indexOf('initialSeedQuestions = [');
const initVaultPos = html.indexOf('function initVaultDB', seedQPos);

console.log('seedQPos:', seedQPos);
console.log('initVaultPos:', initVaultPos);

const between = html.substring(initVaultPos - 60, initVaultPos + 40);
console.log('Between:\n' + between);
