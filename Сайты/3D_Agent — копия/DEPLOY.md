# 3D_Agent Deployment

## Быстрый старт

```bash
# Сборка образа
docker build -t 3d-agent .

# Запуск контейнера
docker run -d -p 3000:3000 -p 5173:5173 --name 3d-agent 3d-agent
```

## Docker Compose

```bash
# Запуск всех сервисов
docker-compose up -d

# Логи
docker-compose logs -f
```

## Точки доступа

| Сервис | Порт | URL |
|---------|------|-----|
| Dev Server | 3000 | http://localhost:3000 |
| Vite HMR | 5173 | http://localhost:5173 |
| Nginx (prod) | 80 | http://localhost |

## Production сборка

```bash
# Только UI
docker build -f Dockerfile.production -t 3d-agent:prod .
docker run -d -p 80:80 --name 3d-agent-prod 3d-agent:prod
```

## Переменные окружения

```bash
PORT=3000
NODE_ENV=development
CHROME_BIN=/usr/bin/chromium
```

## Остановка

```bash
docker-compose down
docker stop 3d-agent
docker rm 3d-agent
```