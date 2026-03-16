// src/adapter/installer.ts
/**
 * OpenClaw TODO - Installation Script
 * Automatically detects and configures OpenClaw environment
 */

import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import { detectEnvironment, validateEnvironment, formatInstallationStatus } from './env-detector';
import { initDatabase } from '../storage/database';

console.log('🚀 OpenClaw TODO Installation');
console.log('==============================\n');

// Get current directory
const currentDir = process.cwd();
const config = detectEnvironment();

// Step 1: Validate environment
console.log('🔍 Validating environment...');
if (!validateEnvironment()) {
  console.error('❌ Environment validation failed');
  process.exit(1);
}
console.log('✅ Environment validated');

// Step 2: Install dependencies
console.log('\n📦 Installing dependencies...');
try {
  execSync('npm install', { cwd: currentDir, stdio: 'inherit' });
  console.log('✅ Dependencies installed');
} catch (error) {
  console.error('❌ Dependency installation failed');
  process.exit(1);
}

// Step 3: Build project
console.log('\n🔨 Building project...');
try {
  execSync('npm run build', { cwd: currentDir, stdio: 'inherit' });
  console.log('✅ Build successful');
} catch (error) {
  console.error('❌ Build failed');
  process.exit(1);
}

// Step 4: Initialize database
console.log('\n💾 Initializing database...');
try {
  initDatabase();
  console.log('✅ Database initialized at', config.databasePath);
} catch (error: unknown) {
  const message = error instanceof Error ? error.message : String(error);
  console.error('⚠️  Database initialization warning:', message);
}

// Step 5: Verify installation
console.log('\n🔍 Verifying installation...');
const packageJsonPath = path.join(currentDir, 'package.json');
if (fs.existsSync(packageJsonPath)) {
  const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));
  console.log(`✅ Installed: ${packageJson.name} v${packageJson.version}`);
} else {
  console.log('✅ Installation complete (no package.json found)');
}

// Step 6: Show usage
console.log('\n📚 Usage:');
console.log('  cd', currentDir);
console.log('  node dist/index.js --help');
console.log('\n✅ Installation complete!\n');
