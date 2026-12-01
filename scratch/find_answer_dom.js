const fs = require('fs');

const html = fs.readFileSync('index.html', 'utf8');

const regex = /\.answer_markdown/g;
let m;
while ((m = regex.exec(html)) !== null) {
  console.log('Match at pos:', m.index);
  console.log(html.substring(m.index - 50, m.index + 200));
}
