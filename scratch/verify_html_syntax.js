const fs = require('fs');
const vm = require('vm');

try {
  const html = fs.readFileSync('index.html', 'utf8');
  console.log('HTML size:', html.length, 'bytes');

  // Extract all <script> blocks
  const scriptRegex = /<script(?:\s+[^>]*)?>([\s\S]*?)<\/script>/gi;
  let match;
  let scriptIndex = 0;
  let hasError = false;

  while ((match = scriptRegex.exec(html)) !== null) {
    scriptIndex++;
    const scriptContent = match[1];
    if (!scriptContent || scriptContent.trim().length === 0) continue;

    try {
      new vm.Script(scriptContent, { filename: `script-${scriptIndex}.js` });
      console.log(`Script ${scriptIndex}: OK (${scriptContent.length} chars)`);
    } catch (err) {
      console.error(`Script ${scriptIndex}: SYNTAX ERROR!`);
      console.error(err.message);
      const lines = scriptContent.split('\n');
      if (err.stack) {
        const stackMatch = err.stack.match(/script-(\d+)\.js:(\d+)/);
        if (stackMatch) {
          const lineNum = parseInt(stackMatch[2], 10);
          console.error(`Line ${lineNum}: ${lines[lineNum - 1]}`);
          console.error(`Context:`);
          for (let i = Math.max(0, lineNum - 5); i < Math.min(lines.length, lineNum + 5); i++) {
            console.error(`  ${i + 1}: ${lines[i]}`);
          }
        }
      }
      hasError = true;
    }
  }

  if (hasError) {
    console.error('FAILED: One or more scripts have syntax errors');
    process.exit(1);
  } else {
    console.log('SUCCESS: All inline scripts parsed successfully without syntax errors!');
  }
} catch (e) {
  console.error('Fatal error checking HTML:', e);
  process.exit(1);
}
