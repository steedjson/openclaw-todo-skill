/**
 * Command: Complete Task
 */

import { completeTask } from '../services/task.service';

export function completeTaskCommand(id: number): void {
  try {
    const success = completeTask(id);
    
    if (!success) {
      console.error(`❌ Failed to complete task ${id}`);
    }
  } catch (error) {
    console.error('❌ Error completing task:', error);
  }
}
