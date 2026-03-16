/**
 * OpenClaw TODO Skill - Entry Point
 * Handles CLI command parsing and routing to appropriate handlers
 */

import { Command } from 'commander';
import { addTask, getTask, listTasks, completeTask, deleteTask, editTask, reopenTask, searchTasks } from './services/task.service';
import { printTaskList } from './utils/output';

const program = new Command();

program
  .name('todo')
  .description('OpenClaw Task Management System')
  .version('1.0.0');

// Add a new task
program
  .command('add')
  .description('Add a new task')
  .argument('<title>', 'Task title')
  .option('-d, --description <description>', 'Task description')
  .option('-c, --category <category>', 'Task category')
  .option('--tags <tags>', 'Task tags (comma-separated)')
  .option('-t, --tag <tags>', 'Task tags (alias for --tags)')
  .option('-p, --priority <priority>', 'Priority: low|medium|high|urgent', 'medium')
  .option('--due <date>', 'Due date (YYYY-MM-DD)')
  .action((title, options) => {
    try {
      // Handle --tag alias
      if (options.tag && !options.tags) {
        options.tags = options.tag;
      }
      
      const id = addTask(title, options);
      
      // Show the created task
      const task = getTask(id);
      if (task) {
        printTaskList([task]);
      }
    } catch (error) {
      console.error('❌ Error adding task:', error);
    }
  });

// List tasks
program
  .command('list')
  .description('List tasks')
  .option('--pending', 'Show only pending tasks')
  .option('--in-progress', 'Show only in-progress tasks')
  .option('--completed', 'Show only completed tasks')
  .option('-c, --category <category>', 'Filter by category')
  .option('-p, --priority <priority>', 'Filter by priority')
  .option('-l, --limit <limit>', 'Limit results', '10')
  .option('--id <id>', 'Show specific task by ID')
  .action((options) => {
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
  });

// Complete a task
program
  .command('complete')
  .description('Mark a task as completed')
  .argument('<id>', 'Task ID to complete')
  .action((id) => {
    try {
      const success = completeTask(parseInt(id, 10));
      
      if (!success) {
        console.error(`❌ Failed to complete task ${id}`);
      }
    } catch (error) {
      console.error('❌ Error completing task:', error);
    }
  });

// Delete a task
program
  .command('delete')
  .description('Delete a task')
  .argument('<id>', 'Task ID to delete')
  .action((id) => {
    try {
      const success = deleteTask(parseInt(id, 10));
      
      if (!success) {
        console.error(`❌ Failed to delete task ${id}`);
      }
    } catch (error) {
      console.error('❌ Error deleting task:', error);
    }
  });

// Edit a task
program
  .command('edit')
  .description('Edit task details')
  .argument('<id>', 'Task ID to edit')
  .option('-t, --title <title>', 'New title')
  .option('-d, --description <description>', 'New description')
  .option('-c, --category <category>', 'New category')
  .option('--tags <tags>', 'New tags (comma-separated)')
  .option('-p, --priority <priority>', 'New priority')
  .option('-s, --status <status>', 'New status')
  .action((id, options) => {
    try {
      const success = editTask(parseInt(id, 10), options);
      
      if (!success) {
        console.error(`❌ Failed to edit task ${id}`);
      }
    } catch (error) {
      console.error('❌ Error editing task:', error);
    }
  });

// Reopen a task
program
  .command('reopen')
  .description('Re-open a completed task')
  .argument('<id>', 'Task ID to reopen')
  .action((id) => {
    try {
      const success = reopenTask(parseInt(id, 10));
      
      if (!success) {
        console.error(`❌ Failed to reopen task ${id}`);
      }
    } catch (error) {
      console.error('❌ Error reopening task:', error);
    }
  });

// Search tasks
program
  .command('search')
  .description('Search tasks')
  .argument('<query>', 'Search query')
  .option('-c, --category <category>', 'Filter by category')
  .option('-p, --priority <priority>', 'Filter by priority')
  .action((query, options) => {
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
  });

// Parse command line arguments
program.parse(process.argv);

export { program };
