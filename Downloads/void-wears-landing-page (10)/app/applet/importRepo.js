const https = require('https');
const fs = require('fs');
const { execSync } = require('child_process');
const path = require('path');

const repoUrl = 'https://github.com/Goodnewsstephen/official-chuquok-website/archive/refs/heads/main.zip';
const zipPath = path.join(__dirname, 'repo.zip');

console.log('Downloading repository...');
const file = fs.createWriteStream(zipPath);

https.get(repoUrl, (response) => {
  if (response.statusCode === 301 || response.statusCode === 302) {
    https.get(response.headers.location, (res) => {
      res.pipe(file);
      file.on('finish', () => {
        file.close(extractZip);
      });
    }).on('error', handleError);
  } else {
    response.pipe(file);
    file.on('finish', () => {
      file.close(extractZip);
    });
  }
}).on('error', handleError);

function extractZip() {
  console.log('Extracting repository...');
  try {
    // using npx extract-zip because native unzip might not be available
    execSync('npx -y extract-zip repo.zip .', { stdio: 'inherit' });
    console.log('Moving files out of folder...');
    const extractedFolder = fs.readdirSync('.').find(f => f.includes('official-chuquok-website-main'));
    if (extractedFolder) {
      // Copy files to root
      execSync(`cp -rT ${extractedFolder} . || cp -r ${extractedFolder}/* .`, { stdio: 'inherit' });
      // Clean up
      execSync(`rm -rf ${extractedFolder} repo.zip`, { stdio: 'inherit' });
    }
    console.log('Done!');
  } catch (err) {
    console.error('Error extracting:', err);
  }
}

function handleError(err) {
  fs.unlink(zipPath, () => {});
  console.error('Download error:', err.message);
}
