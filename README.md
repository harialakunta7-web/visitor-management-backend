Visitor Management System – Backend (SaaS)

A multi-tenant SaaS Visitor Management System (VMS) backend where multiple organizations can independently register, manage their staff (Admin, Security, Approver), and handle visitor entry/exit flows securely.

🚀 Tech Stack

Node.js

TypeScript

Express.js

PostgreSQL

Prisma ORM

JWT Authentication (Access + Refresh)

Joi Validation

🧠 SaaS Architecture Overview

Each organization is a tenant

Each organization has:

One Admin

Multiple Security users

Multiple Approvers

Data is isolated per organization using organizationId

organizationId is always derived from JWT, never from request body

👥 User Roles
Role	Description
ADMIN	Organization owner, manages users
SECURITY	Creates visitor entries
APPROVER	Approves visitor exit

All roles exist in the users table.

📁 Project Structure
src/
├── config/
│   └── database.ts              # Prisma client
│
├── middlewares/
│   ├── auth.middleware.ts       # JWT + role guard
│   ├── validate.middleware.ts   # Joi validator
│   └── error.middleware.ts
│
├── modules/
│   ├── onboarding/              # SaaS registration
│   │   ├── onboarding.controller.ts
│   │   ├── onboarding.service.ts
│   │   ├── onboarding.routes.ts
│   │   └── onboarding.validation.ts
│   │
│   ├── auth/                    # Login / refresh
│   │   ├── auth.controller.ts
│   │   ├── auth.service.ts
│   │   ├── auth.routes.ts
│   │   └── auth.validator.ts
│   │
│   ├── users/                   # Admin user management
│   │   ├── user.controller.ts
│   │   ├── user.service.ts
│   │   ├── user.routes.ts
│   │   └── user.validator.ts
│
├── utils/
│   ├── jwt.ts
│   ├── password.ts
│   └── industryConfig.ts
│
├── app.ts                       # Express app
└── server.ts                    # Entry point

⚙️ Environment Setup
1️⃣ Create .env
PORT=3000

DATABASE_URL=postgresql://postgres:password@localhost:5432/visitor_management_db

JWT_ACCESS_SECRET=supersecretkey
JWT_REFRESH_SECRET=superrefreshkey

📦 Install Dependencies
npm install

🗄️ Prisma & Database Setup
Generate Prisma Client
npx prisma generate

Run Migrations
npx prisma migrate dev --name init

Open Prisma Studio (optional)
npx prisma studio

▶️ Run the Application
Development
npm run dev

Build
npm run build

🔐 Authentication Flow

Organization registers (SaaS onboarding)

Admin logs in → receives JWT tokens

Admin creates Security / Approver users

Security logs in → manages visitors

📌 API DOCUMENTATION

Base URL:

http://localhost:3000/api/v1

1️⃣ Onboarding – Register Organization (SaaS)
POST /onboarding/register

Registers a new organization + admin.

Request Body
{
  "admin": {
    "name": "Hari Admin",
    "email": "admin@company.com",
    "phone": "9876543210",
    "password": "Admin@123"
  },
  "organization": {
    "name": "Company Pvt Ltd",
    "industryType": "CORPORATE_OFFICE",
    "numberOfGates": 3
  }
}

Validations

Admin email must be unique

Organization name must be unique

Phone must be exactly 10 digits

Password must contain:

Uppercase

Lowercase

Number

Special character

2️⃣ Auth – Login
POST /auth/login
{
  "email": "admin@company.com",
  "password": "Admin@123"
}

Response
{
  "data": {
    "tokens": {
      "accessToken": "...",
      "refreshToken": "..."
    }
  }
}

3️⃣ Auth – Refresh Token
POST /auth/refresh
{
  "refreshToken": "REFRESH_TOKEN"
}

4️⃣ Users – Create User (Admin only)
POST /users

Headers

Authorization: Bearer <ADMIN_ACCESS_TOKEN>

{
  "name": "Security One",
  "email": "security@company.com",
  "phone": "9876543211",
  "role": "SECURITY"
}

5️⃣ Users – List Users (Admin only)
GET /users

Headers

Authorization: Bearer <ADMIN_ACCESS_TOKEN>

6️⃣ Users – Update User (Admin only)