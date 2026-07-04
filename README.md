# CareerConnect - Job Portal Platform

A full-stack job portal platform built with Next.js, TypeScript, PostgreSQL, and Drizzle ORM. The application allows job seekers to browse and apply for jobs, while administrators can manage users, companies, and job listings through an admin dashboard.

## Features

### User Features

* User Authentication (Login & Registration)
* Browse Available Jobs
* Search and Filter Jobs
* View Company Information
* Apply for Jobs
* Responsive User Interface

### Admin Features

* Admin Dashboard
* Manage Users
* Manage Companies
* Manage Job Listings
* Database Management
* Secure Authentication and Authorization

## Tech Stack

### Frontend

* Next.js
* React
* TypeScript
* Tailwind CSS
* Framer Motion
* Lucide React

### Backend

* Next.js API Routes
* Node.js
* PostgreSQL
* Drizzle ORM

### Authentication & Security

* bcryptjs (Password Hashing)
* jose (JWT Authentication)
* Environment Variables

## Project Structure

```text
src/
├── app/
│   ├── admin/
│   ├── api/
│   ├── jobs/
│   ├── companies/
│   └── auth/
├── components/
├── db/
├── lib/
└── types/
```

## Installation

### Clone the Repository

```bash
git clone https://github.com/your-username/careerconnect-job-portal.git
cd careerconnect-job-portal
```

### Install Dependencies

```bash
npm install
```

### Configure Environment Variables

Create a `.env` file:

```env
DATABASE_URL=your_postgresql_database_url
JWT_SECRET=your_secret_key
```

### Run Database Migration

```bash
npm run db:push
```

### Seed the Database

```bash
npm run seed
```

### Start Development Server

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

## Database

* PostgreSQL Database
* Drizzle ORM for database operations
* Secure password hashing using bcryptjs

## Security Features

* Password Hashing
* Authentication using JWT
* Protected Admin Routes
* Environment Variable Configuration
* SQL Injection Prevention through ORM

## Future Enhancements

* Email Notifications
* Resume Upload
* Company Reviews
* Job Recommendation System
* Real-time Notifications

## Author

Developed by Ponnammal K

## License

This project is developed for educational and learning purposes.
