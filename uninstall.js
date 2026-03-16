#!/usr/bin/env node

/**
 * OpenClaw TODO - Uninstallation Script
 * Removes database and build artifacts
 */

const fs = require('fs');
const path = require('path');

console.log('❌ OpenClaw TODO Uninstallation');
console.log('================================\n');

// Get current directory
const currentDir = process.cwd();
const homeDir = require('os').homedir();
const dbPath = path.join(homeDir, '.openclaw', 'todo.db');

// Step 1: Remove database
console.log('🗑️  Removing database...');
if (fs.existsSync(dbPath)) {
  fs.unlinkSync(dbPath);
  console.log('✅ Database removed:', dbPath);
} else {
  console.log('ℹ️  Database not found:', dbPath);
}

// Step 2: Remove build artifacts
console.log('\n🗑️  Removing build artifacts...');
const distPath = path.join(currentDir, 'dist');
if (fs.existsSync(distPath)) {
  fs.rmSync(distPath, { recursive: true, force: true });
  console.log('✅ Build artifacts removed:', distPath);
} else {
  console.log('ℹ️  Build artifacts not found:', distPath);
}

// Step 3: Remove node_modules
console.log('\n🗑️  Removing node_modules...');
const nodeModulesPath = path.join(currentDir, 'node_modules');
if (fs.existsSync(nodeModulesPath)) {
  fs.rmSync(nodeModulesPath, { recursive: true, force: true });
  console.log('✅ node_modules removed:', nodeModulesPath);
} else {
  console.log('ℹ️  node_modules not found:', nodeModulesPath);
}

// Step 4: Verify removal
console.log('\n🔍 Verifying uninstallation...');
const tasksRemaining = checkRemainingFiles(currentDir);
if (tasksRemaining.length === 0) {
  console.log('✅ All todo files removed successfully');
} else {
  console.log('⚠️  Some files remain:');
  tasksRemaining.forEach(file => console.log('   ', file));
}

console.log('\n✅ Uninstallation complete!\n');

function checkRemainingFiles(dir) {
  const remaining = [];
  
  // Don't require complete removal - package-lock.json is fine to keep
  const filesToCheck = [
    'dist',
    'node_modules',
  ];
  
  filesToCheck.forEach(file => {
    const filePath = path.join(dir, file);
    if (fs.existsSync(filePath)) {
      remaining.push(file);
    }
  });
  
  return remaining;
}
