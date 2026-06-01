import fs from 'fs';

const content = fs.readFileSync('downloaded_index.js', 'utf8');

// Find sections near 온천장역
const keyword = "온천장역";
let index = 0;
while ((index = content.indexOf(keyword, index)) !== -1) {
  console.log(`--- Context near ${keyword} index ${index} ---`);
  console.log(content.substring(Math.max(0, index - 2000), Math.min(content.length, index + 2000)));
  index += keyword.length;
  break; // just get the first occurrence which is usually the UI component
}
