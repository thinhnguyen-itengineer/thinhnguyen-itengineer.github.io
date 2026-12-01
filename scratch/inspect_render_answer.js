const fs = require('fs');

const html = fs.readFileSync('index.html', 'utf8');

const ansIdx = html.indexOf('renderQuestionAnswer');
if (ansIdx !== -1) {
  console.log('Found renderQuestionAnswer:');
  console.log(html.substring(ansIdx, ansIdx + 800));
} else {
  const ansIdx2 = html.indexOf('answer_markdown');
  console.log('Found answer_markdown:');
  console.log(html.substring(ansIdx2, ansIdx2 + 400));
}
