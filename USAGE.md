# OpenClaw TODO 应用 · 使用指南

> 版本：v1.0  
> 最后更新：2026-03-16  
> 用途：快速上手 TODO 应用

---

## 🚀 快速开始

### 1. 安装

TODO 应用已作为 OpenClaw Skill 安装：

```bash
# 安装位置
/Users/changsailong/.nvm/versions/node/v25.6.1/lib/node_modules/openclaw/skills/todo/

# 数据库位置
~/.openclaw/todo.db
```

### 2. 使用

通过 OpenClaw 消息命令使用（以 Telegram 为例）：

```
/todo add "买牛奶" --priority high --tags 生活
/todo list
/todo complete 1
```

---

## 📋 核心功能

### 创建任务

```bash
# 基础创建
/todo add "任务标题"

# 带优先级
/todo add "任务" --priority high

# 带标签
/todo add "任务" --tags 工作，紧急

# 带截止日期
/todo add "任务" --due 2026-03-20

# 完整示例
/todo add "写周报" --priority high --tags 工作 --due 2026-03-17
```

**优先级选项**:
- `low` - 低优先级
- `medium` - 中优先级 (默认)
- `high` - 高优先级
- `urgent` - 紧急

---

### 查看任务

```bash
# 查看全部
/todo list

# 按状态筛选
/todo list --status pending      # 待办
/todo list --status in_progress  # 进行中
/todo list --status completed    # 已完成

# 按优先级筛选
/todo list --priority high

# 按标签筛选
/todo list --tags 工作

# 限制数量
/todo list --limit 5

# 查看单个任务
/todo 5
```

---

### 完成任务

```bash
# 标记完成
/todo complete 1

# 重新打开
/todo reopen 1
```

---

### 编辑任务

```bash
# 修改优先级
/todo edit 1 --priority high

# 修改状态
/todo edit 1 --status in_progress

# 修改截止日期
/todo edit 1 --due 2026-03-25

# 修改标签
/todo edit 1 --tags 新标签

# 修改标题
/todo edit 1 "新标题"
```

---

### 删除任务

```bash
/todo delete 1
```

---

### 搜索任务

```bash
# 关键词搜索
/todo search "周报"

# 搜索 + 筛选
/todo search "周报" --status pending
```

---

## 🎯 使用场景

### 场景 1: 日常工作管理

```bash
# 早上：添加今日任务
/todo add "晨会" --priority high --due 2026-03-17
/todo add "写代码" --tags 工作
/todo add "回复邮件" --priority medium

# 完成一项
/todo complete 1

# 查看待办
/todo list --status pending
```

---

### 场景 2: 项目管理

```bash
# 创建项目任务
/todo add "需求分析" --tags 项目，A 项目 --priority high
/todo add "架构设计" --tags 项目，A 项目 --priority high
/todo add "开发实现" --tags 项目，A 项目
/todo add "测试验收" --tags 项目，A 项目

# 查看项目进度
/todo list --tags 项目
```

---

### 场景 3: 个人生活

```bash
# 购物清单
/todo add "买牛奶" --tags 购物
/todo add "买面包" --tags 购物

# 生活琐事
/todo add "交电费" --due 2026-03-20 --tags 生活
/todo add "预约医生" --tags 健康

# 查看生活任务
/todo list --tags 生活
```

---

### 场景 4: 学习规划

```bash
# 学习计划
/todo add "学习 TypeScript" --priority high --due 2026-03-25
/todo add "做练习题" --tags 学习
/todo add "复习笔记" --tags 学习

# 查看学习任务
/todo list --tags 学习 --status pending
```

---

## 💡 最佳实践

### 1. 任务命名

✅ **好的命名**:
- "写周报 - 2026 年 3 月第 3 周"
- "买牛奶 - 低脂"
- "回复张三邮件 - 项目咨询"

❌ **不好的命名**:
- "周报"
- "买东西"
- "邮件"

---

### 2. 优先级使用

| 优先级 | 使用场景 | 示例 |
|--------|----------|------|
| urgent | 今天必须完成 | "今天截止的报告" |
| high | 本周重要任务 | "客户演示准备" |
| medium | 常规任务 | "回复邮件" |
| low | 可延后任务 | "整理文件" |

---

### 3. 标签策略

**推荐标签体系**:

```
# 按类型
工作、生活、学习、健康、购物

# 按项目
项目 A、项目 B、项目 C

# 按上下文
办公室、在家、外出、电脑、电话

# 按人员
张三、李四、团队
```

**示例**:
```bash
/todo add "客户会议" --tags 工作，项目 A，办公室
```

---

### 4. 截止日期

**建议**:
- 只给真正有截止日期的任务设置 --due
- 不要所有任务都设截止日期
- 定期清理逾期任务

**示例**:
```bash
# ✅ 合理
/todo add "交电费" --due 2026-03-20
/todo add "报税" --due 2026-04-01

# ❌ 不合理
/todo add "学习 TypeScript" --due 2026-12-31  # 太远了
```

---

### 5. 定期清理

**每日**:
- 早上查看今日任务
- 晚上完成的任务标记完成

**每周**:
- 周一规划本周任务
- 周五清理已完成任务
- 检查逾期任务

**每月**:
- 复盘本月完成情况
- 清理无用任务

---

## 🔧 高级技巧

### 1. 批量操作

```bash
# 一次性添加多个相关任务
/todo add "需求分析" --tags 项目
/todo add "架构设计" --tags 项目
/todo add "开发实现" --tags 项目
```

### 2. 任务分解

```bash
# 大任务分解为小任务
/todo add "写报告 - 1. 收集数据" --priority high
/todo add "写报告 - 2. 写大纲" --priority high
/todo add "写报告 - 3. 写正文" --priority medium
/todo add "写报告 - 4. 校对" --priority low
```

### 3. 状态管理

```bash
# 开始任务时
/todo edit 1 --status in_progress

# 完成任务时
/todo complete 1

# 需要重新做
/todo reopen 1
```

---

## ❓ 常见问题

### Q: 如何查看已完成的任务？

A: 使用 `--status completed` 参数：
```bash
/todo list --status completed
```

### Q: 如何修改任务的优先级？

A: 使用 `edit` 命令：
```bash
/todo edit 1 --priority high
```

### Q: 如何设置提醒？

A: v1.0 版本暂不支持提醒功能，计划中。

### Q: 任务可以设置子任务吗？

A: 目前不支持，可以用标签模拟：
```bash
/todo add "大任务 - 子任务 1" --tags 大任务
/todo add "大任务 - 子任务 2" --tags 大任务
```

### Q: 如何删除已完成的任务？

A: 先筛选，再删除：
```bash
/todo list --status completed  # 查看 ID
/todo delete 1                 # 删除
```

---

## 📊 统计功能 (计划中)

```bash
# 查看统计
/todo stats

# 输出示例
本周完成：15 个任务
完成率：83%
逾期：2 个任务
```

---

## 🆘 获取帮助

```bash
# 查看帮助
/todo --help

# 查看命令帮助
/todo add --help
/todo list --help
```

---

## 📝 更新日志

### v1.0 (2026-03-16)

- ✅ 任务增删改查
- ✅ 标签支持
- ✅ 优先级管理
- ✅ 状态跟踪
- ✅ 截止日期
- ✅ 搜索功能
- ✅ 筛选功能

### 计划中

- ⏳ 提醒功能
- ⏳ 统计报告
- ⏳ 子任务支持
- ⏳ 任务依赖
- ⏳ Web UI

---

*🦊 小屁孩编写 · 2026-03-16*  
*祝你使用愉快～ 💕*
