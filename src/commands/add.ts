/**
 * Command: Add Task
 */

import { addTask } from '../services/task.service';
import { printTaskList } from '../utils/output';

export function addTaskCommand(title: string, options: {
  description?: string;
  category?: string;
  tags?: string;
  priority?: string;
  due?: string;
}): void {
  try {
    const id = addTask(title, options);
    
    // Show the created task
    const task = getTask(id);
    if (task) {
      printTaskList([task]);
    }
  } catch (error) {
    console.error('❌ Error adding task:', error);
  }
}

// Import this helper
import { getTask } from '../services/task.service';
