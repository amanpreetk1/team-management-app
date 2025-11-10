# Team Task Management App

A full-stack web application for managing tasks across teams with role-based access control. Built with React.js (frontend) and Node.js + TypeScript (backend), powered by Prisma and PostgreSQL.

---

## Features

- Role-based access: ADMIN, TEAM_LEAD, USER
- Admins can fully manage users and tasks
- Team Leads can view and update users and tasks
- Users can only view and manage their own tasks
- JWT authentication
- Task assignment and tracking
- Modular architecture for scalability

---

## Project Structure

team-task-management/
├── frontend/       # React.js client
├── backend/        # Node.js + TypeScript API
├── README.txt      # This file
└── deployment-guide.txt  # Step-by-step deployment instructions

---

## Backend Setup

1. Navigate to the backend folder:
   cd backend

2. Install dependencies:
   npm install

3. Configure environment variables:
   Create a `.env` file based on `.env.production.example`:

   DATABASE_URL=your_postgres_connection_string  
   JWT_SECRET=your_jwt_secret  
   PORT=5000

4. Generate Prisma client:
   npx prisma generate

5. Run database migrations:
   npx prisma migrate deploy

6. Build and start the server:
   npm run build  
   npm start

---

## Frontend Setup

1. Navigate to the frontend folder:
   cd frontend

2. Install dependencies:
   npm install

3. Configure environment variables:
   Create a `.env` file based on `.env.production.example`:

   REACT_APP_API_URL=https://your-backend-url.com

4. Build the frontend:
   npm run build

This creates a `build/` folder with production-ready static files.

---

## Role-Based Access Summary

| Role       | Users CRUD | Tasks CRUD | View Others' Tasks |
|------------|------------|------------|---------------------|
| Admin      | Full access | Full access | All |
| Team Lead  | View/Update only | View/Update only | Own + Users |
| User       | No access | Own only | No access |

---

## API Base URL

http://localhost:5000/api

---

## Deployment Options

Frontend:
- Vercel
- Netlify
- Static hosting (Nginx, Apache)

Backend:
- Render
- Railway
- Heroku
- VPS with PM2 or Docker

Database:
- PostgreSQL (local or cloud)

---

## License

MIT
