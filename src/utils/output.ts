/**
 * Output utilities for task lists
 */

import { Task } from '../services/task.service';

// Print task list in a readable format
export function printTaskList(tasks: Task[]): void {
  console.log('\n📋 Tasks:');
  console.log('='.repeat(60));
  
  tasks.forEach((task, index) => {
    const priorityIcon = getPriorityIcon(task.priority);
    const statusIcon = getStatusIcon(task.status);
    const category = task.category ? ` 🏷️ ${task.category}` : '';
    const tags = task.tags ? ` 🏷️ ${JSON.parse(task.tags).join(', ')}` : '';
    
    console.log(`\n${index + 1}. ${priorityIcon} ${statusIcon} [${task.id}] ${task.title}`);
    console.log(`   ${task.description || ''}`);
    console.log(`   ${category}${tags}`);
    console.log(`   Priority: ${task.priority} | Status: ${task.status}`);
    console.log(`   Created: ${formatDate(task.createdAt)} | Updated: ${formatDate(task.updatedAt)}`);
    
    if (task.completedAt) {
      console.log(`   Completed: ${formatDate(task.completedAt)}`);
    }
    
    console.log('-'.repeat(60));
  });
  
  console.log(`\n📊 Total: ${tasks.length} task(s)`);
}

// Get priority icon
function getPriorityIcon(priority: string): string {
  switch (priority) {
    case 'urgent': return '🔴';
    case 'high': return '🟠';
    case 'medium': return '🟡';
    case 'low': return '🟢';
    default: return '⚪';
  }
}

// Get status icon
function getStatusIcon(status: string): string {
  switch (status) {
    case 'pending': return '⏳';
    case 'in_progress': return '⏳';
    case 'completed': return '✅';
    default: return '⚪';
  }
}

// Format date for display
function formatDate(dateString: string): string {
  if (!dateString) return 'N/A';
  
  const date = new Date(dateString);
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  
  if (days === 0) {
    return 'Today';
  } else if (days === 1) {
    return 'Yesterday';
  } else if (days < 7) {
    return `${days} days ago`;
  } else {
    return date.toLocaleDateString();
  }
}

// Print task details in compact format
export function printTaskCompact(task: Task): void {
  const priorityIcon = getPriorityIcon(task.priority);
  const statusIcon = getStatusIcon(task.status);
  
  console.log(`[${task.id}] ${priorityIcon} ${statusIcon} ${task.title}`);
  
  if (task.category) {
    console.log(`   Category: ${task.category}`);
  }
  
  if (task.tags) {
    const tags = JSON.parse(task.tags);
    console.log(`   Tags: ${tags.join(', ')}`);
  }
}
