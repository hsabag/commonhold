# Local Development Instructions

## Prerequisites
- Docker & Docker Compose installed
- Node.js (for local builds, optional)

## Bring Up the System Locally

1. **Clone the repository**
2. **Navigate to the project root:**
   ```bash
   cd commonhold
   ```
3. **Build and start all services:**
   ```bash
   docker-compose up --build
   ```
   This will start:
   - PostgreSQL (port 5432)
   - NestJS API (port 3000)
   - React Frontend (port 4200)

4. **Access the services:**
   - API: http://localhost:3000
   - Frontend: http://localhost:4200

## Invoking the API

Example: Create a user
```bash
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Alice","email":"alice@example.com","role":"buyer"}'
```

Example: List all users
```bash
curl http://localhost:3000/users
```

## Stopping the System
```bash
docker-compose down
```

## Running Tests
- Backend: `npx nx test api`
- Frontend: `npx nx test web`
