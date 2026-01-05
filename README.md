# Todo App (React + Express + MongoDB)

## Overview

3-tier Todo app with JWT authentication, built with React (frontend), Node.js/Express (backend), and MongoDB.

## Requirements

- Docker & Docker Compose
- Node.js (for local dev if not using Docker)

## Quick start (Docker)

1. Copy `.env.example` to `backend/.env` and adjust `JWT_SECRET` if desired.
2. Run:

   docker-compose up --build

3. Frontend will be available at http://localhost:3000
   Backend API at http://localhost:5001
   MongoDB at mongodb://localhost:27017

## Local development (without Docker)

### Backend

cd backend
npm install
copy .env.example to .env and update
npm run dev

### Frontend

cd frontend
npm install
REACT_APP_API_URL=http://localhost:5000 npm start

## Notes

- The backend uses `MONGO_URI` environment variable. When using Docker Compose the backend connects to the `mongodb` service.
- **Do not hardcode the frontend API URL in `docker-compose.yml` or source files.** Instead, set `REACT_APP_API_URL` in `frontend/.env` (example provided in `frontend/.env.example`).
- JWT tokens are stored in `localStorage` and sent in the Authorization header as `Bearer <token>`.

## Project structure

root/
├── frontend/ - React app
├── backend/ - Express API
├── docker-compose.yml
└── README.md
