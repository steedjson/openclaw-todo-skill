/**
 * Command: List Tasks
 */

import { listTasks } from '../services/task.service';
import { printTaskList } from '../utils/output';

export function listTasksCommand(options: {
  pending?: boolean;
  inProgress?: boolean;
  completed?: boolean;
  category?: string;
  priority?: string;
  limit?: number;
  id?: number;
}): void {
  try {
    const tasks = listTasks(options);
    
    if (tasks.length === 0) {
      console.log('📋 No tasks found');
      return;
    }
    
    printTaskList(tasks);
  } catch (error) {
    console.error('❌ Error listing tasks:', error);
  }
}
