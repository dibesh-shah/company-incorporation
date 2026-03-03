# Company Incorporation Management System

## Overview

The Company Incorporation Management System is a full-stack web application designed to manage company registration and shareholder information. The project is built using React for the frontend, Node.js with Express for backend APIs, and PostgreSQL as the database engine. Docker is used only to host the PostgreSQL database locally for development convenience. 

## Database Setup Using Docker PostgreSQL

The database layer uses PostgreSQL running inside a Docker container.

```bash
docker run -d --name postgres-db -e POSTGRES_USER=postgres -e POSTGRES_PASSWORD=postgres -e POSTGRES_DB=incorporationdb -p 5432:5432 postgres
```

## Backend Server Setup 

The backend server is built using Node.js and Express framework. The backend server automatically executes database initialization SQL scripts on startup which create companies and shareholders tables if they do not already exist.
Navigate to backend folder and run :

```bash
cd backend
npm install
npm run dev
```

## Frontend Setup 

The frontend application is built using React.
Navigate to frontend folder and run :

```bash
cd frontend
npm install
npm run dev
```

