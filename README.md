# Open Action Tracker (OAT)

Internal business web application for tracking actions/tasks with audit trail, file attachments, and reporting capabilities.

## Phase 1: Foundation & Authentication - COMPLETED ✅

### What's Been Built

- ✅ Backend (Node.js + Express + TypeScript)
- ✅ Frontend (React + Vite + TypeScript + Tailwind CSS)
- ✅ Docker Compose setup (PostgreSQL, Redis, MinIO)
- ✅ Database connection and migration system
- ✅ Users table with role-based access (Admin, Supervisor, User)
- ✅ JWT authentication (access + refresh tokens)
- ✅ Login/logout functionality
- ✅ Protected routes with role-based access control
- ✅ Responsive UI with Tailwind CSS

### Tech Stack

**Frontend:**
- React 18 with TypeScript
- Vite for fast development
- Tailwind CSS for styling
- Axios for API calls
- React Router for navigation

**Backend:**
- Node.js 20 with Express and TypeScript
- PostgreSQL 16 for database
- Kysely for type-safe queries
- JWT for authentication
- bcrypt for password hashing
- Winston for logging

**Infrastructure:**
- Docker & Docker Compose
- PostgreSQL (database)
- Redis (sessions/cache)
- MinIO (file storage - S3 compatible)

## Getting Started

### Prerequisites

- Docker Desktop installed and running
- Node.js 20+ installed
- npm or yarn package manager

### Option 1: Development Mode (Recommended for development)

**Quick Start Script (macOS/Linux):**
```bash
./start-dev.sh
# Then open two more terminals:
# Terminal 2: cd backend && npm run dev
# Terminal 3: cd frontend && npm run dev
```

**Manual Start:**
```bash
# 1. Start database, Redis, and MinIO
docker-compose -f docker-compose.dev.yml up -d

# 2. Wait for services to be ready (about 10 seconds)
# Then run migrations
cd backend && npm run migrate && cd ..

# 3. In one terminal - Backend
cd backend && npm run dev

# 4. In another terminal - Frontend
cd frontend && npm run dev
```

The frontend will be available at http://localhost:5173
The backend API will be available at http://localhost:3000

### Option 2: Full Docker Mode (Production-like)

Run everything in Docker containers:

```bash
# Copy environment file
cp .env.example .env

# Build and start all services
docker-compose up --build

# The app will be available at:
# Frontend: http://localhost
# Backend API: http://localhost:3000
# MinIO Console: http://localhost:9001
```

### Default Admin Credentials

```
Email: admin@oat.local
Password: admin123
```

## Project Structure

```
oat/
├── backend/              # Node.js + Express API
│   ├── src/
│   │   ├── config/      # Database, JWT, email config
│   │   ├── middleware/  # Auth, validation, error handling
│   │   ├── models/      # TypeScript interfaces
│   │   ├── repositories/# Data access layer
│   │   ├── services/    # Business logic
│   │   ├── routes/      # API endpoints
│   │   ├── migrations/  # SQL migrations
│   │   ├── utils/       # Utilities
│   │   ├── app.ts       # Express app setup
│   │   └── server.ts    # Entry point
│   ├── Dockerfile
│   └── package.json
├── frontend/            # React + Vite app
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── pages/       # Page components
│   │   ├── services/    # API services
│   │   ├── store/       # Context providers
│   │   ├── types/       # TypeScript types
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── Dockerfile
│   └── package.json
├── docker-compose.yml       # Production Docker setup
├── docker-compose.dev.yml   # Development Docker setup
└── README.md
```

## API Endpoints (Available Now)

### Authentication
- `POST /api/v1/auth/login` - Login with email/password
- `POST /api/v1/auth/register` - Register new user (Admin only)
- `GET /api/v1/auth/me` - Get current user info
- `POST /api/v1/auth/logout` - Logout

### Health Check
- `GET /health` - Check API health status

## Testing Authentication

1. Start the development servers (see Getting Started above)
2. Open http://localhost:5173 in your browser
3. Login with default admin credentials
4. You should see the dashboard with your user information
5. Click logout to return to login page

## Database Migrations

Migrations are automatically run when PostgreSQL starts via Docker's `docker-entrypoint-initdb.d`.

To run migrations manually:

```bash
cd backend
npm run migrate
```

## Environment Variables

See `.env.example` for all available environment variables.

Key variables:
- `DB_PASSWORD` - PostgreSQL password
- `JWT_SECRET` - Secret key for JWT tokens
- `JWT_REFRESH_SECRET` - Secret key for refresh tokens
- `MINIO_ROOT_USER` - MinIO access key
- `MINIO_ROOT_PASSWORD` - MinIO secret key
- `CORS_ORIGIN` - Frontend URL for CORS

## Next Steps (Future Phases)

### Phase 2: Core Entities
- Projects and Incidents CRUD
- Actions CRUD with assignment logic
- Status workflow management

### Phase 3: Audit Trail & RBAC
- Complete audit logging
- Role-based data filtering
- Audit log viewer

### Phase 4: File Attachments
- File upload/download with MinIO
- File type and size validation
- Attachment management

### Phase 5: Comments & Real-time
- Comment threads on actions
- Socket.io integration for live updates

### Phase 6: Notifications & Reminders
- Email notifications
- Due date reminders
- Background job processing

### Phase 7: Reports
- PDF report generation
- Multiple report types
- Report scheduling

### Phase 8: Dashboard
- Statistics and analytics
- Role-based dashboard views
- Activity feeds

### Phase 9: Polish & Testing
- Unit and integration tests
- Bug fixes and optimization
- Security hardening

### Phase 10: Deployment
- Production deployment
- Documentation
- User training

## Troubleshooting

### Docker issues
- Make sure Docker Desktop is running
- Check Docker daemon status: `docker info`
- Restart Docker Desktop if needed

### Port conflicts
- PostgreSQL: 5432
- Redis: 6379
- MinIO: 9000, 9001
- Backend: 3000
- Frontend (dev): 5173
- Frontend (prod): 80

If any port is in use, stop the conflicting service or change the port in docker-compose files.

### Database connection errors
- Ensure PostgreSQL container is running: `docker ps`
- Check PostgreSQL logs: `docker logs oat-postgres-dev`
- Verify environment variables in .env file

## License

MIT
