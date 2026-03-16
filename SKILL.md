---
name: todo
description: "OpenClaw Task Management System - TODO application with SQLite storage. Complete task CRUD operations with categories, priorities, and flexible status tracking."
metadata:
  {
    "openclaw":
      {
        "emoji": "📝",
        "requires": { "bins": ["node"] },
        "install":
          [
            {
              "id": "npm",
              "kind": "node",
              "package": "better-sqlite3",
              "bins": [],
              "label": "Install SQLite dependencies (npm)",
            },
          ],
      },
  }
---

# OpenClaw TODO Skill

A complete task management system for OpenClaw with SQLite backend, supporting:

- ✅ Task CRUD (create, read, update, delete)
- 🏷️ Categories and tags
- ⚠️ Priority levels (low/medium/high/urgent)
- 🔄 Status tracking (pending/in_progress/completed)
- 🕒 Automatic timestamps
- 🔍 Advanced search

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

## Setup

The skill automatically detects OpenClaw configuration and installs local dependencies.

### Manual Installation

```bash
cd /Users/changsailong/.nvm/versions/node/v25.6.1/lib/node_modules/openclaw/skills/todo
npm install
npm run build
```

Data is stored in `~/.openclaw/todo.db`.

## Usage Examples

### Add a New Task

```
/todo add "Complete project report" --priority urgent --category work --tags "deadline,important"
```

### List All Pending Tasks

```
/todo list --pending --limit 10
```

### Search by Category

```
/todo search --category shopping
```

### Edit Task

```
/todo edit 5 --title "New title" --priority medium
```

### View Task Details

```
/todo list --id 5
```

## Data Model

| Field | Type | Description |
|-------|------|-------------|
| id | integer | Auto-increment primary key |
| title | string | Task title (required) |
| description | string | Optional task description |
| category | string | Task category |
| tags | string | JSON array of tags |
| priority | string | low, medium, high, urgent |
| status | string | pending, in_progress, completed |
| createdAt | datetime | Auto-generated creation timestamp |
| updatedAt | datetime | Auto-generated update timestamp |
| completedAt | datetime | Set when task is completed |

## Priority Levels

- `low` - Low priority task
- `medium` - Normal priority (default)
- `high` - High priority task
- `urgent` - Urgent task requiring immediate attention

## Status Values

- `pending` - Task not started
- `in_progress` - Task in progress
- `completed` - Task completed

## Error Handling

The skill provides clear error messages for:

- Invalid task IDs
- Missing required fields
- Invalid priority/status values
- Database connection errors
- Duplicate tasks (same title在同一category下)

## Performance Notes

- SQLite operations are synchronous for simplicity
- Database is stored in user's home directory
- No external dependencies beyond Node.js and SQLite
- Optimized for single-user usage
