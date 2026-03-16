#!/usr/bin/env node
/**
 * 启用 TODO Skill
 */

const fs = require('fs');
const path = require('path');

const configPath = path.join(process.env.HOME, '.openclaw/openclaw.json');

console.log('🔧 配置 TODO Skill...\n');

try {
  // 读取配置
  const config = JSON.parse(fs.readFileSync(configPath, 'utf8'));
  
  // 添加 todo skill
  if (!config.skills) {
    config.skills = { entries: {} };
  }
  if (!config.skills.entries) {
    config.skills.entries = {};
  }
  
  config.skills.entries.todo = {
    enabled: true
  };
  
  // 备份原配置
  const backupPath = configPath + '.bak.' + Date.now();
  fs.copyFileSync(configPath, backupPath);
  console.log(`✅ 备份原配置：${backupPath}`);
  
  // 写入新配置
  fs.writeFileSync(configPath, JSON.stringify(config, null, 2));
  console.log(`✅ 更新配置：${configPath}`);
  
  console.log('\n✅ TODO Skill 已启用！\n');
  console.log('📌 下一步：重启 OpenClaw Gateway');
  console.log('   openclaw gateway restart\n');
  
} catch (error) {
  console.error('❌ 配置失败:', error.message);
  process.exit(1);
}
