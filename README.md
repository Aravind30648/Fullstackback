# 🎓 KL University — Student Project & Portfolio Platform

> **FSAD-PS39** · Full-Stack Web Application  
> Track and manage student projects and portfolios with role-based access control.

---

## 📌 Project Overview

A production-ready full-stack platform where:
- **Students** upload projects, track milestones, and maintain their portfolio
- **Admins (Teachers)** review submissions, provide feedback, and manage the student list

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + Vite, React Router v6 |
| Styling | Vanilla CSS (dark theme, KL Navy & Gold branding) |
| Forms | React Hook Form + Yup validation |
| HTTP Client | Axios (centralized interceptors) |
| Backend | Spring Boot 3.2 (Java 17) |
| Security | JWT Authentication + Spring Security |
| Database | H2 In-Memory (dev), JPA/Hibernate |
| Build Tool | Maven |

---

## 🚀 Getting Started

### Prerequisites
- Node.js ≥ 18
- Java 17 (JDK)
- Maven 3.x

### 1. Backend (Spring Boot)

```bash
cd backend
mvn spring-boot:run
```

Backend runs at: `http://localhost:8080`  
H2 Console: `http://localhost:8080/h2-console`

### 2. Frontend (React + Vite)

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at: `http://localhost:5173`

---

## 🔐 Demo Credentials

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@kluniversity.in | admin123 |
| Student | student@kluniversity.in | student123 |

---

## 📁 Project Structure

```
final full stack/
├── backend/                    # Spring Boot Application
│   ├── src/main/java/com/kluniversity/portfolio/
│   │   ├── config/             # Security, CORS, DataInitializer
│   │   ├── controller/         # REST API Controllers
│   │   ├── dto/                # Request/Response DTOs
│   │   ├── entity/             # JPA Entities
│   │   ├── repository/         # Spring Data Repositories
│   │   ├── security/           # JWT Filter & Utilities
│   │   └── service/            # Business Logic Services
│   └── pom.xml
│
└── frontend/                   # React + Vite Application
    ├── src/
    │   ├── api/                # Axios client & service layer
    │   ├── auth/               # AuthContext (JWT session management)
    │   ├── components/         # Reusable UI components
    │   ├── hooks/              # Custom React hooks
    │   ├── pages/
    │   │   ├── admin/          # Admin dashboard, projects, students
    │   │   └── student/        # Student dashboard, projects, portfolio
    │   ├── styles/             # Global CSS design system
    │   └── utils/              # Validators (Yup schemas), helpers
    └── vite.config.js
```

---

## 🎯 Features

### Student Portal
- 🔐 Register & Login with JWT
- 📊 Dashboard with project statistics
- ➕ Add / ✏️ Edit / 🗑️ Delete projects
- 🏷️ Track project milestones
- 💼 Manage personal portfolio (bio, skills, links)

### Admin Portal
- 📋 View all student projects
- 🔍 Review project details
- 💬 Provide feedback with grade
- 🔄 Update project status
- 👥 View registered students

---

## 🌐 API Endpoints

| Method | Endpoint | Access |
|--------|----------|--------|
| POST | `/api/auth/login` | Public |
| POST | `/api/auth/register` | Public |
| GET | `/api/projects` | Student |
| POST | `/api/projects` | Student |
| PUT | `/api/projects/{id}` | Student (owner) |
| DELETE | `/api/projects/{id}` | Student (owner) |
| GET | `/api/portfolio` | Student |
| PUT | `/api/portfolio` | Student |
| GET | `/api/admin/projects` | Admin |
| POST | `/api/admin/projects/{id}/feedback` | Admin |
| PATCH | `/api/admin/projects/{id}/status` | Admin |
| GET | `/api/admin/students` | Admin |
| GET | `/api/admin/stats` | Admin |

---

## 👥 Team

- **Aravind Polkam** — Full Stack Developer (KL University)

---

## 📄 License

This project is developed for academic purposes under the FSAD course at KL University.
