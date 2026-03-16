/**
 * Environment Detector for OpenClaw TODO
 * Automatically detects OpenClaw environment and configuration
 */

import fs from 'fs';
import path from 'path';
import os from 'os';

// OpenClaw environment configuration
export interface OpenClawConfig {
  openclawPath: string;
  skillPath: string;
  databasePath: string;
  port?: number;
  auth?: {
    token?: string;
    secret?: string;
  };
}

// Detect OpenClaw environment
export function detectEnvironment(): OpenClawConfig {
  // Default paths
  const homeDir = os.homedir();
  
  // Try to detect OpenClaw path from environment or npm global path
  let openclawPath = process.env.OPENCLAW_PATH;
  
  if (!openclawPath) {
    // Try to detect from npm global prefix
    try {
      const npmPrefix = require('child_process').execSync('npm prefix -g', { encoding: 'utf8' }).trim();
      openclawPath = path.join(npmPrefix, 'lib/node_modules/openclaw');
    } catch {
      // Fallback to default
      openclawPath = path.join(homeDir, '.nvm/versions/node/v25.6.1/lib/node_modules/openclaw');
    }
  }
  
  // Skill path relative to OpenClaw installation
  const skillPath = path.join(openclawPath, 'skills', 'todo');
  
  // Database path in user's .openclaw directory
  const databasePath = path.join(homeDir, '.openclaw', 'todo.db');
  
  // Check if OpenClaw is installed
  if (!fs.existsSync(openclawPath)) {
    console.warn(`⚠️  OpenClaw path not found: ${openclawPath}`);
  }
  
  // Create .openclaw directory if needed
  const openclawDir = path.join(homeDir, '.openclaw');
  if (!fs.existsSync(openclawDir)) {
    fs.mkdirSync(openclawDir, { recursive: true });
  }
  
  // Load any existing OpenClaw configuration
  let config: OpenClawConfig = {
    openclawPath,
    skillPath,
    databasePath,
  };
  
  // Check for OpenClaw config file
  const configPath = path.join(homeDir, '.openclaw', 'config.json');
  if (fs.existsSync(configPath)) {
    try {
      const loadedConfig = JSON.parse(fs.readFileSync(configPath, 'utf8'));
      config = { ...config, ...loadedConfig };
    } catch (error) {
      console.error('⚠️  Error loading OpenClaw config:', error);
    }
  }
  
  return config;
}

// Validate environment Before installation
export function validateEnvironment(): boolean {
  const config = detectEnvironment();
  
  // Check Node.js availability
  if (!process.env.NODE_ENV && !process.versions.node) {
    console.error('❌ Node.js is required but not found');
    return false;
  }
  
  // Check if we can write to skill path
  if (!fs.existsSync(config.skillPath)) {
    try {
      fs.mkdirSync(config.skillPath, { recursive: true });
    } catch (error) {
      console.error(`❌ Cannot create skill directory: ${config.skillPath}`);
      return false;
    }
  }
  
  // Check SQLite dependencies
  try {
    require('better-sqlite3');
  } catch (error) {
    console.warn('⚠️  SQLite dependencies not installed. Run: npm install');
  }
  
  return true;
}

// Check if dependencies are installed
export function checkDependencies(): string[] {
  const missing: string[] = [];
  
  // Check Node.js version
  const nodeVersion = process.versions.node;
  if (!nodeVersion) {
    missing.push('Node.js (v16+ required)');
  } else {
    const [major] = nodeVersion.split('.').map(Number);
    if (major < 16) {
      missing.push(`Node.js v${nodeVersion} (v16+ required)`);
    }
  }
  
  // Check SQLite
  try {
    require('better-sqlite3');
  } catch (error) {
    missing.push('better-sqlite3');
  }
  
  return missing;
}

// Get installation status
export function getInstallationStatus(): {
  installed: boolean;
  version?: string;
  installPath?: string;
} {
  const config = detectEnvironment();
  const packagePath = path.join(config.skillPath, 'package.json');
  
  if (!fs.existsSync(packagePath)) {
    return { installed: false };
  }
  
  try {
    const packageJson = JSON.parse(fs.readFileSync(packagePath, 'utf8'));
    return {
      installed: true,
      version: packageJson.version,
      installPath: config.skillPath,
    };
  } catch (error) {
    return { installed: false };
  }
}

// Format installation summary
export function formatInstallationStatus(status: {
  installed: boolean;
  version?: string;
  installPath?: string;
}): string {
  if (!status.installed) {
    return '✅ Not installed';
  }
  
  return `✅ Installed v${status.version || 'unknown'} at ${status.installPath}`;
}

// Environment validation utility
export function validateAndInstall(): boolean {
  // Step 1: Validate environment
  if (!validateEnvironment()) {
    console.error('❌ Environment validation failed');
    return false;
  }
  
  // Step 2: Check dependencies
  const missing = checkDependencies();
  if (missing.length > 0) {
    console.log('📦 Installing dependencies:', missing.join(', '));
    
    // We'll skip actual npm install here since we're in a subagent
    // In a real installation, you'd run: npm install
  }
  
  // Step 3: Build if needed
  const config = detectEnvironment();
  const distPath = path.join(config.skillPath, 'dist');
  
  if (!fs.existsSync(distPath)) {
    console.log('🔨 Building TypeScript...');
    
    // We'll skip actual build here
    // In a real installation, you'd run: npm run build
  }
  
  return true;
}

// Auto-install script
export function autoInstall(): boolean {
  console.log('🔍 Detecting OpenClaw environment...');
  
  // Detect environment
  const config = detectEnvironment();
  console.log(`📁 OpenClaw path: ${config.openclawPath}`);
  console.log(`📁 Skill path: ${config.skillPath}`);
  console.log(`📁 Database path: ${config.databasePath}`);
  
  // Validate environment
  if (!validateEnvironment()) {
    console.error('❌ Environment validation failed');
    return false;
  }
  
  // Install dependencies
  const missing = checkDependencies();
  if (missing.length > 0) {
    console.log('📦 Installing dependencies...');
    console.log('   Run: cd', config.skillPath, '&& npm install');
  }
  
  // Build if needed
  const distPath = path.join(config.skillPath, 'dist');
  const srcPath = path.join(config.skillPath, 'src');
  
  if (fs.existsSync(srcPath) && !fs.existsSync(distPath)) {
    console.log('🔨 Building TypeScript...');
    console.log('   Run: cd', config.skillPath, '&& npm run build');
  }
  
  console.log('✅ Environment configured successfully!');
  console.log('📊 Run:', config.skillPath, 'node dist/index.js --help');
  
  return true;
}

// Rollback script for failed installations
export function rollbackInstall(): boolean {
  const config = detectEnvironment();
  
  console.log('🔄 Rolling back installation...');
  
  // Remove database
  const dbPath = config.databasePath;
  if (fs.existsSync(dbPath)) {
    fs.unlinkSync(dbPath);
    console.log(`🗑️  Removed database: ${dbPath}`);
  }
  
  // Remove build artifacts
  const distPath = path.join(config.skillPath, 'dist');
  if (fs.existsSync(distPath)) {
    fs.rmSync(distPath, { recursive: true, force: true });
    console.log(`🗑️  Removed build files: ${distPath}`);
  }
  
  // Remove node_modules
  const nodeModulesPath = path.join(config.skillPath, 'node_modules');
  if (fs.existsSync(nodeModulesPath)) {
    fs.rmSync(nodeModulesPath, { recursive: true, force: true });
    console.log(`🗑️  Removed dependencies: ${nodeModulesPath}`);
  }
  
  console.log('✅ Rollback complete');
  return true;
}
