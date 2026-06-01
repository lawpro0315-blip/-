import fs from 'fs';

async function download() {
  try {
    const jsUrl = 'https://service-312112808843.asia-south1.run.app/assets/index-wxGB_fRW.js';
    const cssUrl = 'https://service-312112808843.asia-south1.run.app/assets/index-DcB0D3iq.css';

    console.log('Fetching JS...');
    const jsRes = await fetch(jsUrl);
    const jsText = await jsRes.text();
    fs.writeFileSync('downloaded_index.js', jsText);
    console.log(`JS saved. Length: ${jsText.length}`);

    console.log('Fetching CSS...');
    const cssRes = await fetch(cssUrl);
    const cssText = await cssRes.text();
    fs.writeFileSync('downloaded_index.css', cssText);
    console.log(`CSS saved. Length: ${cssText.length}`);
  } catch (err) {
    console.error('Error downloading:', err);
  }
}

download();
