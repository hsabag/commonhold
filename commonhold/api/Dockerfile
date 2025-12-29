# Stage 1: Build
FROM node:18 AS builder
WORKDIR /app
COPY . .
RUN npm install --legacy-peer-deps && npm run build

# Stage 2: Production
FROM node:18-alpine
WORKDIR /app
COPY --from=builder /app .
EXPOSE 3000
CMD ["node", "dist/apps/api/main.js"]
