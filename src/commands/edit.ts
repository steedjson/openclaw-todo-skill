/**
 * Command: Edit Task
 */

import { editTask } from '../services/task.service';

export function editTaskCommand(id: number, updates: {
  title?: string;
  description?: string;
  category?: string;
  tags?: string;
  priority?: string;
  status?: string;
}): void {
  try {
    const success = editTask(id, updates);
    
    if (!success) {
      console.error(`❌ Failed to edit task ${id}`);
    }
  } catch (error) {
    console.error('❌ Error editing task:', error);
  }
}
