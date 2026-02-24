const packager = require('electron-packager');
const fs = require('fs-extra');
const path = require('path');
const { execSync } = require('child_process');

async function build() {
  try {
    console.log('Building Next.js app...');
    // Ensure we are in the right directory
    const rootDir = __dirname;
    
    // Run next build
    execSync('npm run build', { stdio: 'inherit', cwd: rootDir });

    const buildDir = path.join(rootDir, 'electron-temp');
    await fs.remove(buildDir);
    await fs.ensureDir(buildDir);

    console.log('Preparing Electron app...');
    // Copy necessary files
    await fs.copy(path.join(rootDir, 'out'), path.join(buildDir, 'out'));
    await fs.copy(path.join(rootDir, 'main.js'), path.join(buildDir, 'main.js'));
    await fs.copy(path.join(rootDir, 'preload.js'), path.join(buildDir, 'preload.js'));
    
    // Create package.json for the electron app
    const packageJson = {
      name: "luckydraw",
      version: "1.0.0",
      main: "main.js",
      author: "LuckyDraw",
      description: "LuckyDraw Application",
      dependencies: {
        "electron-serve": "^1.3.0"
      }
    };
    await fs.writeJson(path.join(buildDir, 'package.json'), packageJson);

    console.log('Installing dependencies for Electron app...');
    execSync('npm install', { cwd: buildDir, stdio: 'inherit' });

    console.log('Packaging app...');
    const outputDir = 'dist-build-new';
    try {
      await fs.remove(outputDir);
    } catch {
      console.log('Could not remove old dist, using new folder...');
    }
    
    const appPaths = await packager({
      dir: buildDir,
      out: outputDir,
      name: 'LuckyDraw',
      platform: 'win32',
      arch: 'x64',
      overwrite: true,
      // icon: path.join(rootDir, 'app', 'favicon.ico'), // Removed due to invalid format
      asar: true,
      prune: true
    });

    console.log(`Build complete! App located at: ${appPaths[0]}`);
  } catch (error) {
    console.error('Build failed:', error);
  }
}

build();
