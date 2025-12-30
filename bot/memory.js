const fs = require("fs");
const path = require("path");

const memoryDir = path.join(__dirname, "memory");
if (!fs.existsSync(memoryDir)) fs.mkdirSync(memoryDir);

function getMemory(guildId) {
  const file = path.join(memoryDir, `${guildId}.json`);
  if (!fs.existsSync(file)) {
    fs.writeFileSync(file, JSON.stringify({ notes: [] }, null, 2));
  }
  return JSON.parse(fs.readFileSync(file, "utf8"));
}

function saveMemory(guildId, data) {
  const file = path.join(memoryDir, `${guildId}.json`);
  fs.writeFileSync(file, JSON.stringify(data, null, 2));
}

module.exports = { getMemory, saveMemory };
