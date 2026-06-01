import fs from 'fs';

const content = fs.readFileSync('downloaded_index.js', 'utf8');

// Find the array that has "임대차", "민사소송은", etc.
const regex = /\[\{[^\]]*"민사"[^\]]*\}\]/g;
const matches = content.match(/\[\{[^\}]*(?:민사|형사|임대차)[^\}]*\}\]/g) || [];
console.log(`Matches length: ${matches.length}`);
matches.forEach((m, idx) => {
  console.log(`Match ${idx + 1}: ${m.substring(0, 500)}...`);
});

// Let's search for "민사" inside any arrays, print matching substring
const term = "민사소송은";
const idx = content.indexOf(term);
if (idx !== -1) {
  console.log('Context around "민사소송은":');
  console.log(content.substring(idx - 1000, idx + 1000));
}
