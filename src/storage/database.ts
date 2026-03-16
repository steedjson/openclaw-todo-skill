/**
 * Database module for OpenClaw TODO
 * Handles SQLite database initialization and connections
 */

import fs from 'fs';
import path from 'path';
import sqlite3 from 'better-sqlite3';

// Database path: ~/.openclaw/todo.db
const homeDir = process.env.HOME || process.env.USERPROFILE;
const dbPath = path.join(homeDir || '.', '.openclaw', 'todo.db');

// Ensure directory exists
const dbDir = path.dirname(dbPath);
if (!fs.existsSync(dbDir)) {
  fs.mkdirSync(dbDir, { recursive: true });
}

// Create database connection
const db = sqlite3(dbPath);

// Initialize database schema
export function initDatabase(): void {
  db.exec(`
    CREATE TABLE IF NOT EXISTS tasks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT,
      category TEXT,
      tags TEXT,
      dueDate TEXT,
      priority TEXT DEFAULT 'medium',
      status TEXT DEFAULT 'pending',
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
      updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
      completedAt DATETIME
    );
    
    CREATE INDEX IF NOT EXISTS idx_tasks_status ON tasks(status);
    CREATE INDEX IF NOT EXISTS idx_tasks_priority ON tasks(priority);
    CREATE INDEX IF NOT EXISTS idx_tasks_category ON tasks(category);
    CREATE INDEX IF NOT EXISTS idx_tasks_createdAt ON tasks(createdAt);
  `);
}

// Get database instance
export function getDb(): sqlite3.Database {
  return db;
}

// Close database connection
export function closeDb(): void {
  db.close();
}

// Validate priority value
export const VALID_PRIORITIES = ['low', 'medium', 'high', 'urgent'];

// Validate status value
export const VALID_STATUSES = ['pending', 'in_progress', 'completed'];

// Default priority
export const DEFAULT_PRIORITY = 'medium';

// Default status
export const DEFAULT_STATUS = 'pending';
