import fs from 'fs';
import path from 'path';

function walkDir(dir: string, callback: (path: string) => void) {
  fs.readdirSync(dir).forEach(f => {
    const dirPath = path.join(dir, f);
    const isDirectory = fs.statSync(dirPath).isDirectory();
    isDirectory ? walkDir(dirPath, callback) : callback(dirPath);
  });
}

walkDir('./src', (filePath) => {
  if (filePath.endsWith('.tsx') || filePath.endsWith('.ts')) {
    let content = fs.readFileSync(filePath, 'utf8');
    content = content.replace(/#A855F7/g, '#E93A6D');
    content = content.replace(/#9333EA/g, '#C32B53');
    content = content.replace(/rgba\(168,85,247/g, 'rgba(233,58,109');
    fs.writeFileSync(filePath, content);
    console.log(`Updated ${filePath}`);
  }
});
