const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🚀 Building for Hostinger deployment...');

try {
  // Clean previous builds
  console.log('📁 Cleaning previous builds...');
  if (fs.existsSync('out')) {
    fs.rmSync('out', { recursive: true, force: true });
  }
  if (fs.existsSync('.next')) {
    fs.rmSync('.next', { recursive: true, force: true });
  }

  // Install dependencies
  console.log('📦 Installing dependencies...');
  execSync('npm install', { stdio: 'inherit' });

  // Build the project
  console.log('🔨 Building project...');
  execSync('npm run build', { stdio: 'inherit' });

  // Copy necessary files to out directory
  console.log('📋 Copying configuration files...');
  const filesToCopy = [
    'package.json',
    'server.js',
    'next.config.js',
    'tailwind.config.js',
    'postcss.config.js',
    'tsconfig.json',
    '.htaccess'
  ];

  filesToCopy.forEach(file => {
    if (fs.existsSync(file)) {
      fs.copyFileSync(file, path.join('out', file));
      console.log(`✅ Copied ${file}`);
    }
  });

  // Create a simple index.html if it doesn't exist
  if (!fs.existsSync(path.join('out', 'index.html'))) {
    const indexHtml = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Synaptiq Health Solutions - Healthcare Management Platform</title>
    <meta http-equiv="refresh" content="0;url=/">
</head>
<body>
    <p>Redirecting to homepage...</p>
    <script>window.location.href = '/';</script>
</body>
</html>`;
    fs.writeFileSync(path.join('out', 'index.html'), indexHtml);
  }

  console.log('✅ Build completed successfully!');
  console.log('📁 Your files are ready in the "out" directory');
  console.log('🚀 You can now upload the contents of the "out" directory to Hostinger');

} catch (error) {
  console.error('❌ Build failed:', error.message);
  process.exit(1);
}
