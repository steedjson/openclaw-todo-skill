/**
 * Command: Reopen Task
 */

import { reopenTask } from '../services/task.service';

export function reopenTaskCommand(id: number): void {
  try {
    const success = reopenTask(id);
    
    if (!success) {
      console.error(`❌ Failed to reopen task ${id}`);
    }
  } catch (error) {
    console.error('❌ Error reopening task:', error);
  }
}
