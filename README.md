# Student Record Management System

Full-stack web application with Spring Boot (backend) + React (frontend) + MySQL (database).

---

## Project Structure

```
student-app/
├── backend/                        # Spring Boot project
│   ├── pom.xml
│   └── src/main/java/com/studentapp/
│       ├── StudentManagementApplication.java
│       ├── controller/StudentController.java
│       ├── model/Student.java
│       ├── repository/StudentRepository.java
│       └── service/StudentService.java
│   └── src/main/resources/
│       └── application.properties
├── frontend/                       # React project
│   └── src/
│       ├── App.js
│       ├── components/StudentForm.js
│       └── services/studentService.js
└── schema.sql                      # MySQL schema + sample data
```

---

## Setup Instructions

### 1. MySQL Database

```sql
-- Run in MySQL Workbench or terminal:
mysql -u root -p < schema.sql
```

Or manually:
```sql
CREATE DATABASE student_db;
```

### 2. Backend (Spring Boot)

```bash
cd backend

# Update DB credentials in src/main/resources/application.properties:
# spring.datasource.username=root
# spring.datasource.password=your_password_here

# Run the app
./mvnw spring-boot:run
# Backend starts at: http://localhost:8080
```

### 3. Frontend (React)

```bash
cd frontend

# Install dependencies
npm install axios

# Start the app
npm start
# Frontend starts at: http://localhost:3000
```

---

## REST API Endpoints (for Postman)

| Method | Endpoint                        | Description         |
|--------|---------------------------------|---------------------|
| GET    | /api/students                   | Get all students    |
| GET    | /api/students/{id}              | Get student by ID   |
| GET    | /api/students/search?keyword=x  | Search students     |
| POST   | /api/students                   | Add new student     |
| PUT    | /api/students/{id}              | Update student      |
| DELETE | /api/students/{id}              | Delete student      |

### Sample POST / PUT body:
```json
{
  "firstName": "Arjun",
  "lastName": "Sharma",
  "email": "arjun@example.com",
  "phone": "9876543210",
  "course": "Computer Science",
  "year": 2
}
```

---

## Tech Stack

- **Backend**: Java 17, Spring Boot 3.2, Spring Data JPA, Hibernate
- **Database**: MySQL 8
- **Frontend**: React 18, Axios
- **Testing**: Postman
