# OpenClaw TODO Skill

A complete task management system for OpenClaw with SQLite backend, supporting task CRUD operations with categories, priorities, and flexible status tracking.

## Features

- ✅ Task CRUD (create, read, update, delete)
- 🏷️ Categories and tags
- ⚠️ Priority levels (low/medium/high/urgent)
- 🔄 Status tracking (pending/in_progress/completed)
- 🕒 Automatic timestamps (createdAt, updatedAt, completedAt)
- 🔍 Advanced search functionality
- 📊 Simple, intuitive CLI interface

## Installation

### Automatic Installation

```bash
cd /Users/changsailong/.nvm/versions/node/v25.6.1/lib/node_modules/openclaw/skills/todo
node install.js
```

### Manual Installation

```bash
cd /Users/changsailong/.nvm/versions/node/v25.6.1/lib/node_modules/openclaw/skills/todo
npm install
npm run build
```

The installation script will:

1. Detect your OpenClaw environment
2. Install required dependencies (better-sqlite3, commander)
3. Build TypeScript code
4. Initialize the SQLite database at `~/.openclaw/todo.db`

## uninstallation

To uninstall:

```bash
cd /Users/changsailong/.nvm/versions/node/v25.6.1/lib/node_modules/openclaw/skills/todo
node uninstall.js
```

This will:

1. Remove the database
2. Clear build artifacts
3. Remove node_modules

## Commands

| Command | Description | Example |
|---------|-------------|---------|
| `/todo add` | Add a new task | `/todo add "Buy groceries" --priority high --category shopping` |
| `/todo list` | List tasks | `/todo list --pending --category work` |
| `/todo complete` | Mark task as completed | `/todo complete 5` |
| `/todo delete` | Delete a task | `/todo delete 5` |
| `/todo edit` | Edit task details | `/todo edit 5 --title "Updated title"` |
| `/todo reopen` | Re-open a completed task | `/todo reopen 5` |
| `/todo search` | Search tasks | `/todo search "grocery" --category shopping` |

## Usage Examples

### Add a New Task

```bash
node dist/index.js add "Complete project report" --priority urgent --category work --tags "deadline,important"
```

### List All Pending Tasks

```bash
node dist/index.js list --pending --limit 10
```

### Search by Category

```bash
node dist/index.js search --category shopping
```

### Edit Task

```bash
node dist/index.js edit 5 --title "New title" --priority medium
```

### View Task Details

```bash
node dist/index.js list --id 5
```

### Complete a Task

```bash
node dist/index.js complete 5
```

### Reopen a Completed Task

```bash
node dist/index.js reopen 5
```

### Delete a Task

```bash
node dist/index.js delete 5
```

## Priority Levels

- `low` - Low priority task (🟢)
- `medium` - Normal priority (default,🟡)
- `high` - High priority task (🟠)
- `urgent` - Urgent task requiring immediate attention (🔴)

## Status Values

- `pending` - Task not started (⏳)
- `in_progress` - Task in progress (⏳)
- `completed` - Task completed (✅)

## Data Model

| Field | Type | Description |
|-------|------|-------------|
| id | integer | Auto-increment primary key |
| title | string | Task title (required) |
| description | string | Optional task description |
| category | string | Task category |
| tags | json array | Task tags as JSON array |
| priority | string | low, medium, high, urgent |
| status | string | pending, in_progress, completed |
| createdAt | datetime | Auto-generated creation timestamp |
| updatedAt | datetime | Auto-generated update timestamp |
| completedAt | datetime | Set when task is completed |

## Database Location

The SQLite database is stored at:

```
~/.openclaw/todo.db
```

This is independent of existing OpenClaw functionality and won't conflict with other data.

## Error Handling

The skill provides clear error messages for:

- Invalid task IDs
- Missing required fields
- Invalid priority/status values
- Database connection errors
- Duplicate tasks (same title within the same category)

## Output Format

The task list is displayed in a readable format:

```
📋 Tasks:
============================================================

1. 🔴 ✅ [5] Complete project report
   Finalize and submit the Q1 report
   🏷️ work 🏷️ deadline,important
   Priority: urgent | Status: completed
   Created: Yesterday | Updated: Today
   Completed: Today
------------------------------------------------------------
```

## Performance Notes

- SQLite operations are synchronous for simplicity
- Database is stored in user's home directory
- No external dependencies beyond Node.js and SQLite
- Optimized for single-user usage
- Efficient indexing on status, priority, category, and createdAt

## Development

### TypeScript Compilation

```bash
npm run build
```

### Watch Mode

```bash
npm run watch
```

### Clean Build Files

```bash
npm run clean
```

## License

MIT