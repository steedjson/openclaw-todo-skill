/**
 * Command: Delete Task
 */

import { deleteTask } from '../services/task.service';

export function deleteTaskCommand(id: number): void {
  try {
    const success = deleteTask(id);
    
    if (!success) {
      console.error(`❌ Failed to delete task ${id}`);
    }
  } catch (error) {
    console.error('❌ Error deleting task:', error);
  }
}
