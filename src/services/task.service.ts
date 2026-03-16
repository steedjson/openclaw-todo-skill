/**
 * Task Service for OpenClaw TODO
 * Core business logic for task management
 */

import { getDb, VALID_PRIORITIES, VALID_STATUSES, DEFAULT_PRIORITY, DEFAULT_STATUS, initDatabase } from '../storage/database';

// Task interface
export interface Task {
  id: number;
  title: string;
  description: string | null;
  category: string | null;
  tags: string | null;
  dueDate: string | null;
  priority: string;
  status: string;
  createdAt: string;
  updatedAt: string;
  completedAt: string | null;
}

// Add task options interface
export interface AddTaskOptions {
  description?: string;
  category?: string;
  tags?: string;
  priority?: string;
  due?: string;
}

// Add task
export function addTask(title: string, options: AddTaskOptions = {}): number {
  const db = getDb();
  
  // Validate priority
  const priority = options.priority && VALID_PRIORITIES.includes(options.priority)
    ? options.priority
    : DEFAULT_PRIORITY;
  
  // Parse and validate tags
  let tags: string | null = null;
  if (options.tags) {
    try {
      const tagsArray = options.tags.split(',').map(t => t.trim());
      tags = JSON.stringify(tagsArray);
    } catch (e) {
      console.error('Error parsing tags:', e);
    }
  }
  
  const dueDate = options.due || null;
  
  const stmt = db.prepare(`
    INSERT INTO tasks (title, description, category, tags, dueDate, priority, status)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `);
  
  const result = stmt.run(
    title,
    options.description || null,
    options.category || null,
    tags,
    dueDate,
    priority,
    DEFAULT_STATUS
  );
  
  console.log(`✅ Task created: ID ${Number(result.lastInsertRowid)}`);
  return Number(result.lastInsertRowid);
}

// Get task by ID
export function getTask(id: number): Task | null {
  const db = getDb();
  const stmt = db.prepare(`SELECT * FROM tasks WHERE id = ?`);
  const task = stmt.get(id) as Task | undefined;
  
  return task || null;
}

// List tasks with optional filters
export function listTasks(options: {
  status?: string;
  priority?: string;
  category?: string;
  search?: string;
  limit?: number;
} = {}): Task[] {
  const db = getDb();
  
  // Build query
  let query = 'SELECT * FROM tasks WHERE 1=1';
  const params: any[] = [];
  
  // Filter by status
  if (options.status) {
    query += ' AND status = ?';
    params.push(options.status);
  }
  
  // Filter by category
  if (options.category) {
    query += ' AND category = ?';
    params.push(options.category);
  }
  
  // Filter by priority
  if (options.priority) {
    query += ' AND priority = ?';
    params.push(options.priority);
  }
  
  // Filter by search
  if (options.search) {
    query += ' AND (title LIKE ? OR description LIKE ? OR category LIKE ?)';
    const searchPattern = `%${options.search}%`;
    params.push(searchPattern, searchPattern, searchPattern);
  }
  
  // Order by created at descending
  query += ' ORDER BY createdAt DESC';
  
  // Add limit
  const limit = options.limit || 10;
  query += ' LIMIT ?';
  params.push(limit);
  
  const stmt = db.prepare(query);
  const tasks = stmt.all(...params) as Task[];
  
  return tasks;
}

// Complete task
export function completeTask(id: number): boolean {
  const task = getTask(id);
  if (!task) {
    console.error(`❌ Task ${id} not found`);
    return false;
  }
  
  const db = getDb();
  const stmt = db.prepare(`
    UPDATE tasks 
    SET status = 'completed', completedAt = CURRENT_TIMESTAMP, updatedAt = CURRENT_TIMESTAMP
    WHERE id = ?
  `);
  
  const result = stmt.run(id);
  
  if (result.changes > 0) {
    console.log(`✅ Task ${id} marked as completed`);
    return true;
  }
  
  console.error(`❌ Failed to complete task ${id}`);
  return false;
}

// Delete task
export function deleteTask(id: number): boolean {
  const task = getTask(id);
  if (!task) {
    console.error(`❌ Task ${id} not found`);
    return false;
  }
  
  const db = getDb();
  const stmt = db.prepare(`DELETE FROM tasks WHERE id = ?`);
  const result = stmt.run(id);
  
  if (result.changes > 0) {
    console.log(`✅ Task ${id} deleted`);
    return true;
  }
  
  console.error(`❌ Failed to delete task ${id}`);
  return false;
}

// Edit task
export function editTask(id: number, updates: {
  title?: string;
  description?: string;
  category?: string;
  tags?: string;
  priority?: string;
  status?: string;
}): boolean {
  const task = getTask(id);
  if (!task) {
    console.error(`❌ Task ${id} not found`);
    return false;
  }
  
  const db = getDb();
  
  // Build update query dynamically
  const updatesToApply: any[] = [];
  const params: any[] = [];
  
  if (updates.title !== undefined) {
    updatesToApply.push('title = ?');
    params.push(updates.title);
  }
  
  if (updates.description !== undefined) {
    updatesToApply.push('description = ?');
    params.push(updates.description);
  }
  
  if (updates.category !== undefined) {
    updatesToApply.push('category = ?');
    params.push(updates.category);
  }
  
  if (updates.tags !== undefined) {
    try {
      const tagsArray = updates.tags.split(',').map(t => t.trim());
      updatesToApply.push('tags = ?');
      params.push(JSON.stringify(tagsArray));
    } catch (e) {
      console.error('Error parsing tags:', e);
    }
  }
  
  if (updates.priority !== undefined) {
    if (VALID_PRIORITIES.includes(updates.priority)) {
      updatesToApply.push('priority = ?');
      params.push(updates.priority);
    } else {
      console.error(`❌ Invalid priority. Must be one of: ${VALID_PRIORITIES.join(', ')}`);
    }
  }
  
  if (updates.status !== undefined) {
    if (VALID_STATUSES.includes(updates.status)) {
      updatesToApply.push('status = ?');
      params.push(updates.status);
      
      if (updates.status === 'completed' && !task.completedAt) {
        updatesToApply.push('completedAt = CURRENT_TIMESTAMP');
      } else if (updates.status !== 'completed' && task.completedAt) {
        updatesToApply.push('completedAt = NULL');
      }
    } else {
      console.error(`❌ Invalid status. Must be one of: ${VALID_STATUSES.join(', ')}`);
    }
  }
  
  // Add updated timestamp
  updatesToApply.push('updatedAt = CURRENT_TIMESTAMP');
  
  // Build final query
  const setClause = updatesToApply.join(', ');
  params.push(id);
  
  const stmt = db.prepare(`UPDATE tasks SET ${setClause} WHERE id = ?`);
  const result = stmt.run(...params);
  
  if (result.changes > 0) {
    console.log(`✅ Task ${id} updated`);
    return true;
  }
  
  console.error(`❌ Failed to update task ${id}`);
  return false;
}

// Reopen task
export function reopenTask(id: number): boolean {
  const task = getTask(id);
  if (!task) {
    console.error(`❌ Task ${id} not found`);
    return false;
  }
  
  const db = getDb();
  const stmt = db.prepare(`
    UPDATE tasks 
    SET status = 'pending', completedAt = NULL, updatedAt = CURRENT_TIMESTAMP
    WHERE id = ?
  `);
  
  const result = stmt.run(id);
  
  if (result.changes > 0) {
    console.log(`✅ Task ${id} reopened`);
    return true;
  }
  
  console.error(`❌ Failed to reopen task ${id}`);
  return false;
}

// Update task
export function updateTask(id: number, updates: {
  title?: string;
  description?: string;
  priority?: string;
  status?: string;
  due?: string;
  tags?: string;
}): void {
  const task = getTask(id);
  if (!task) throw new Error(`Task ${id} not found`);
  
  const db = getDb();
  
  // Build update query dynamically
  const updatesToApply: any[] = [];
  const params: any[] = [];
  
  if (updates.title !== undefined) {
    updatesToApply.push('title = ?');
    params.push(updates.title);
  }
  
  if (updates.description !== undefined) {
    updatesToApply.push('description = ?');
    params.push(updates.description);
  }
  
  if (updates.priority !== undefined) {
    if (VALID_PRIORITIES.includes(updates.priority)) {
      updatesToApply.push('priority = ?');
      params.push(updates.priority);
    } else {
      console.error(`❌ Invalid priority. Must be one of: ${VALID_PRIORITIES.join(', ')}`);
    }
  }
  
  if (updates.status !== undefined) {
    if (VALID_STATUSES.includes(updates.status)) {
      updatesToApply.push('status = ?');
      params.push(updates.status);
    } else {
      console.error(`❌ Invalid status. Must be one of: ${VALID_STATUSES.join(', ')}`);
    }
  }
  
  if (updates.due !== undefined) {
    updatesToApply.push('dueDate = ?');
    params.push(updates.due);
  }
  
  if (updates.tags !== undefined) {
    try {
      const tagsArray = updates.tags.split(',').map(t => t.trim());
      updatesToApply.push('tags = ?');
      params.push(JSON.stringify(tagsArray));
    } catch (e) {
      console.error('Error parsing tags:', e);
    }
  }
  
  // Add updated timestamp
  updatesToApply.push('updatedAt = CURRENT_TIMESTAMP');
  
  // Build final query
  const setClause = updatesToApply.join(', ');
  params.push(id);
  
  const stmt = db.prepare(`UPDATE tasks SET ${setClause} WHERE id = ?`);
  stmt.run(...params);
  
  console.log(`✅ Task ${id} updated`);
}

// Search tasks
export function searchTasks(query: string, options: { category?: string; priority?: string }): Task[] {
  const db = getDb();
  
  let searchQuery = `
    SELECT * FROM tasks 
    WHERE (title LIKE ? OR description LIKE ? OR category LIKE ?)
  `;
  const params: any[] = [`%${query}%`, `%${query}%`, `%${query}%`];
  
  // Filter by category
  if (options.category) {
    searchQuery += ' AND category = ?';
    params.push(options.category);
  }
  
  // Filter by priority
  if (options.priority) {
    searchQuery += ' AND priority = ?';
    params.push(options.priority);
  }
  
  searchQuery += ' ORDER BY createdAt DESC';
  
  const stmt = db.prepare(searchQuery);
  const tasks = stmt.all(...params) as Task[];
  
  return tasks;
}

// Get all categories
export function getCategories(): string[] {
  const db = getDb();
  const stmt = db.prepare(`SELECT DISTINCT category FROM tasks WHERE category IS NOT NULL`);
  const rows = stmt.all() as { category: string }[];
  
  return rows.map(row => row.category);
}

// Get all priorities
export function getPriorities(): string[] {
  const db = getDb();
  const stmt = db.prepare(`SELECT DISTINCT priority FROM tasks`);
  const rows = stmt.all() as { priority: string }[];
  
  return rows.map(row => row.priority);
}

export { initDatabase };
