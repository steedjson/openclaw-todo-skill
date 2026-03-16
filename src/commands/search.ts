/**
 * Command: Search Tasks
 */

import { searchTasks } from '../services/task.service';
import { printTaskList } from '../utils/output';

export function searchTasksCommand(query: string, options: {
  category?: string;
  priority?: string;
}): void {
  try {
    const tasks = searchTasks(query, options);
    
    if (tasks.length === 0) {
      console.log(`🔍 No tasks found matching "${query}"`);
      return;
    }
    
    printTaskList(tasks);
  } catch (error) {
    console.error('❌ Error searching tasks:', error);
  }
}
