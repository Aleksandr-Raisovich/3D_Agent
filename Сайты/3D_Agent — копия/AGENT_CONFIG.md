# Three.js Agent - MCP Configuration

## Available MCP Tools

### 1. Filesystem (Native OpenCode)
- **Tools**: read, write, glob, grep
- **Purpose**: Создание файлов проекта, шейдеров, конфигов
- **Usage**: direct file operations

### 2. Browser (agent-browser skill)
- **Tools**: navigate, click, type, extract, screenshot
- **Purpose**: Three.js документация, Examples, адаптация кода
- **Trigger**: "открой сайт", "зайди на", "прочитай документацию"

### 3. Memory (context file)
- **Tools**: write/read JSON
- **Purpose**: Сохранение контекста проекта между задачами
- **File**: `.agent_memory.json`

## MCP Server Setup (Optional - for external agents)

```json
{
  "mcpServers": {
    "filesystem": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-filesystem", "/path/to/project"]
    },
    "puppeteer": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-puppeteer"]
    },
    "memory": {
      "command": "npx", 
      "args": ["-y", "@modelcontextprotocol/server-memory"]
    }
  }
}
```

## Environment Variables

```bash
# Для optimal Three.js разработки
NODE_ENV=development
```

## Quick Start Commands

```bash
# Создать Vite + Three.js проект
npm create vite@latest my-3d-project -- --template three

# Установить зависимости
npm install three gsap @types/three

# Запустить dev сервер
npm run dev
```