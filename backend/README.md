# BIFROST Smart Campus Digital Twin - Backend Architecture

Comprehensive backend foundation built with Node.js, Express, PostgreSQL, Prisma ORM, Socket.IO, and JWT authentication.

---

## 📁 Directory Structure

```
backend/
├── prisma/
│   ├── schema.prisma      # Prisma datasource & generator config
│   └── migrations/        # Database schema migration files
├── src/
│   ├── config/            # Environment, DB, JWT, and Socket.IO configurations
│   ├── controllers/       # Business logic controllers (initialized)
│   ├── middleware/        # JWT Authentication & Role Authorization skeletons
│   ├── models/            # Data models and schemas
│   ├── routes/            # API Route definitions for 18 campus modules
│   ├── services/          # External services and helper integrations
│   ├── validators/        # Express-validator schemas
│   ├── sockets/           # Socket.IO real-time event handlers
│   ├── utils/             # ApiResponse, ApiError, and asyncHandler helpers
│   ├── uploads/           # Static asset upload storage
│   ├── app.js             # Express application & middleware setup
│   └── server.js          # HTTP Server & Socket.IO initialization entrypoint
├── .env                   # Environment variable secrets configuration
├── package.json           # Node.js project manifest & dependencies
└── README.md              # Documentation
```

---

## ⚙️ Environment Variables (`.env`)

```env
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:5173
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/bifrost_db?schema=public"
JWT_SECRET=bifrost_super_secret_jwt_key_2026
JWT_EXPIRES_IN=7d
JWT_COOKIE_EXPIRES_IN=7
```

---

## 🚀 How to Run Backend

### 1. Install Dependencies
```bash
npm install
```

### 2. Generate Prisma Client
```bash
npx prisma generate
```

### 3. Run Development Server
```bash
npm run dev
```

The server will start at `http://localhost:5000`. You can test the health endpoint at:
`GET http://localhost:5000/health` or `GET http://localhost:5000/api/v1/health`

---

## 🔌 API Route Endpoints Initialized

- `/api/v1/health` - Server health status
- `/api/v1/auth` - Authentication & JWT token issuance
- `/api/v1/users` - User account management
- `/api/v1/students` - Student persona portal routes
- `/api/v1/faculty` - Faculty portal routes
- `/api/v1/visitors` - Visitor pass & gate clearance routes
- `/api/v1/admin` - Admin HQ management routes
- `/api/v1/events` - Campus events & symposia
- `/api/v1/announcements` - University circulars
- `/api/v1/library` - Library catalog & borrowing
- `/api/v1/bookings` - Facility & room reservations
- `/api/v1/complaints` - Maintenance & helpdesk ticketing
- `/api/v1/visitor-pass` - Gate pass workflows
- `/api/v1/notifications` - Campus notifications
- `/api/v1/buildings` - Digital Twin building telemetry
- `/api/v1/rooms` - Room occupancy & sensor data
- `/api/v1/bus` - Campus bus route GPS tracking
- `/api/v1/ai` - AI Assistant conversational engine endpoint
