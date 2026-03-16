#!/usr/bin/env node

/**
 * OpenClaw TODO - Installation Script
 * Automatically detects and configures OpenClaw environment
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');
const os = require('os');
const { detectEnvironment, validateEnvironment, checkDependencies, formatInstallationStatus } = require('./dist/adapter/env-detector.js');
const { initDatabase } = require('./dist/storage/database.js');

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
  console.error('❌ Dependency installation failed:', error.message);
  process.exit(1);
}

// Step 3: Build project
console.log('\n🔨 Building project...');
try {
  execSync('npm run build', { cwd: currentDir, stdio: 'inherit' });
  console.log('✅ Build successful');
} catch (error) {
  console.error('❌ Build failed:', error.message);
  process.exit(1);
}

// Step 4: Initialize database
console.log('\n💾 Initializing database...');
try {
  initDatabase();
  console.log('✅ Database initialized at', config.databasePath);
} catch (error) {
  console.error('⚠️  Database initialization warning:', error.message);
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

// Step 6: Enable skill in OpenClaw config
console.log('\n🔧 Enabling skill in OpenClaw...');
try {
  const openclawConfigPath = path.join(os.homedir(), '.openclaw/openclaw.json');
  if (fs.existsSync(openclawConfigPath)) {
    const config = JSON.parse(fs.readFileSync(openclawConfigPath, 'utf8'));
    
    // Backup
    const backupPath = openclawConfigPath + '.bak.' + Date.now();
    fs.copyFileSync(openclawConfigPath, backupPath);
    
    // Enable todo skill
    if (!config.skills) config.skills = { entries: {} };
    if (!config.skills.entries) config.skills.entries = {};
    config.skills.entries.todo = { enabled: true };
    
    fs.writeFileSync(openclawConfigPath, JSON.stringify(config, null, 2));
    console.log('✅ Skill enabled in OpenClaw config');
    console.log('📌 Backup:', backupPath);
  } else {
    console.log('⚠️  OpenClaw config not found, skipping skill enable');
  }
} catch (error) {
  console.log('⚠️  Skill enable warning:', error.message);
}

// Step 7: Show usage and restart instructions
console.log('\n📚 Usage:');
console.log('  cd', currentDir);
console.log('  node dist/index.js --help');
console.log('\n🔄 Restart OpenClaw Gateway:');
console.log('  openclaw gateway restart');
console.log('\n✅ Installation complete!\n');
