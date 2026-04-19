FROM node:20-alpine

WORKDIR /app

RUN apk add --no-cache \
    python3 \
    make \
    g++ \
    chromium \
    chromium-chromedriver \
    bash \
    git \
    && npm install -g puppeteer \
    && puppeteer browsers install chrome

COPY example-particle-cloud/package*.json ./
RUN npm ci --only=production

COPY example-particle-cloud/ ./

EXPOSE 3000 5173

CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]