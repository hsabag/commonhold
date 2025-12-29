# Commonhold Project Summary

## Purpose
A collaborative real-estate platform for managing projects, purchase groups, buyers, and developers. Supports brokers, developers, and buyers with features for project management, group formation, digital signing, payments, notifications, and analytics.

## Main Features
- **Broker:** Create/manage projects, purchase groups, permissions, commissions, and reports.
- **Developer:** Submit/manage projects, upload documents, communicate, update progress.
- **Buyer:** Register, join groups, sign documents, make payments, track status.
- **System:** Notifications, digital signatures, analytics, payments.

## Tech Stack
- **Backend:** NestJS (TypeScript, Node.js), TypeORM, PostgreSQL
- **Frontend:** React (TypeScript)
- **Monorepo:** Nx
- **Deployment:** Docker, Docker Compose (local), Kubernetes (production)
- **Testing:** Jest (unit), Cypress (e2e)

## Data Model (Entities)
- **User:** Broker, Developer, Buyer roles
- **Project:** Real estate project details
- **PurchaseGroup:** Group of buyers for a project
- **Document:** Agreements, brochures, signed docs
- **Payment:** Buyer payments for groups
- **Message:** Communication between actors
- **Notification:** System reminders/updates
- **AnalyticsReport:** Insights for brokers

## API Structure
- RESTful endpoints for all entities (CRUD)
- Example endpoints:
  - `POST /users` (create user)
  - `GET /projects` (list projects)
  - `POST /groups` (create purchase group)
  - `POST /documents` (upload document)
  - `POST /payments` (make payment)

## Local Development
- Use `docker-compose up --build` to start all services
- API: http://localhost:3000
- Frontend: http://localhost:4200

## Production Deployment
- Use provided Kubernetes manifests for scalable deployment

## Extensibility
- Add new features (digital signing, advanced analytics, permissions) as needed
- Modular Nx monorepo structure for easy growth
