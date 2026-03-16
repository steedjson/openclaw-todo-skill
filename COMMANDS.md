# OpenClaw TODO 应用 · 命令参考

> 版本：v1.0  
> 最后更新：2026-03-16

---

## 📋 命令列表

| 命令 | 说明 | 示例 |
|------|------|------|
| `/todo add` | 创建任务 | `/todo add "买牛奶"` |
| `/todo list` | 列出任务 | `/todo list --status pending` |
| `/todo complete` | 标记完成 | `/todo complete 1` |
| `/todo reopen` | 重新打开 | `/todo reopen 1` |
| `/todo edit` | 编辑任务 | `/todo edit 1 --priority high` |
| `/todo delete` | 删除任务 | `/todo delete 1` |
| `/todo search` | 搜索任务 | `/todo search "周报"` |
| `/todo --help` | 查看帮助 | `/todo --help` |

---

## 🔍 详细命令说明

### /todo add <title>

创建新任务。

**参数**:
- `<title>` (必需) - 任务标题

**选项**:
- `--priority <level>` - 优先级 (low/medium/high/urgent)
- `--tags <tags>` - 标签 (逗号分隔)
- `--tag <tags>` - 标签 (别名，同上)
- `--due <date>` - 截止日期 (YYYY-MM-DD)
- `--description <desc>` - 描述

**示例**:
```bash
/todo add "买牛奶"
/todo add "写周报" --priority high
/todo add "开会" --tags 工作，会议 --due 2026-03-17
```

---

### /todo list [options]

列出任务。

**选项**:
- `--pending` - 仅显示待办
- `--in-progress` - 仅显示进行中
- `--completed` - 仅显示已完成
- `--status <status>` - 按状态筛选 (pending/in_progress/completed)
- `--priority <priority>` - 按优先级筛选
- `--tags <tags>` - 按标签筛选
- `--limit <n>` - 限制数量 (默认 10)
- `--id <id>` - 查看指定 ID 任务

**示例**:
```bash
/todo list
/todo list --pending
/todo list --status completed
/todo list --priority high
/todo list --tags 工作
```

---

### /todo complete <id>

标记任务为已完成。

**参数**:
- `<id>` (必需) - 任务 ID

**示例**:
```bash
/todo complete 1
```

**效果**:
- 状态改为 `completed`
- 自动记录完成时间

---

### /todo reopen <id>

重新打开已完成的任务。

**参数**:
- `<id>` (必需) - 任务 ID

**示例**:
```bash
/todo reopen 1
```

**效果**:
- 状态改为 `pending`
- 清除完成时间

**注意**: 只能重新打开已完成的任务。

---

### /todo edit [options] <id>

编辑任务。

**参数**:
- `<id>` (必需) - 任务 ID

**选项**:
- `--priority <level>` - 新优先级
- `--status <status>` - 新状态
- `--due <date>` - 新截止日期
- `--tags <tags>` - 新标签
- `[title]` - 新标题 (直接跟在 edit 后面)

**示例**:
```bash
/todo edit 1 --priority high
/todo edit 1 --status in_progress
/todo edit 1 --due 2026-03-25
/todo edit 1 "新标题"
```

---

### /todo delete <id>

删除任务。

**参数**:
- `<id>` (必需) - 任务 ID

**示例**:
```bash
/todo delete 1
```

**注意**: 删除后无法恢复。

---

### /todo search <query>

搜索任务。

**参数**:
- `<query>` (必需) - 搜索关键词

**选项**:
- `--status <status>` - 按状态筛选
- `--priority <priority>` - 按优先级筛选
- `--limit <n>` - 限制数量

**示例**:
```bash
/todo search "周报"
/todo search "工作" --status pending
```

---

## 🎯 选项详解

### --priority <level>

设置任务优先级。

**可选值**:
- `low` - 低优先级
- `medium` - 中优先级 (默认)
- `high` - 高优先级
- `urgent` - 紧急

**示例**:
```bash
/todo add "任务" --priority low
/todo add "任务" --priority medium
/todo add "任务" --priority high
/todo add "任务" --priority urgent
```

---

### --tags <tags> / --tag <tags>

设置任务标签。

**格式**: 逗号分隔，支持空格

**示例**:
```bash
/todo add "任务" --tags 工作，紧急
/todo add "任务" --tag 生活
/todo add "任务" --tags "项目 A, 重要"
```

**注意**: `--tag` 和 `--tags` 效果相同。

---

### --due <date>

设置截止日期。

**格式**: YYYY-MM-DD

**示例**:
```bash
/todo add "任务" --due 2026-03-20
/todo add "任务" --due 2026-12-31
```

---

### --status <status>

按状态筛选。

**可选值**:
- `pending` - 待办
- `in_progress` - 进行中
- `completed` - 已完成

**示例**:
```bash
/todo list --status pending
/todo list --status in_progress
/todo list --status completed
```

---

### --limit <n>

限制返回数量。

**默认**: 10

**示例**:
```bash
/todo list --limit 5
/todo search "任务" --limit 20
```

---

## 📊 输出格式

### 任务列表格式

```
📋 Tasks:
============================================================

1. 🟢 ⏳ [1] 任务标题
   任务描述
    🏷️ 标签 1 🏷️ 标签 2
   Priority: high | Status: pending
   Created: Today | Updated: Today
   Due: 2026-03-20
------------------------------------------------------------

📊 Total: 1 task(s)
```

### 状态图标

| 图标 | 含义 |
|------|------|
| 🟢 | 低优先级 |
| 🟡 | 中优先级 |
| 🟠 | 高优先级 |
| 🔴 | 紧急 |
| ⏳ | pending |
| 🏃 | in_progress |
| ✅ | completed |

---

## 🆘 获取帮助

```bash
# 查看主帮助
/todo --help

# 查看命令帮助
/todo add --help
/todo list --help
/todo edit --help
```

---

*🦊 小屁孩编写 · 2026-03-16*
