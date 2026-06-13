# 🎓 Student Registration System

A full-stack web application to register and manage students, built with **React**, **Spring Boot**, and **PostgreSQL**.

---

## 🛠️ Tech Stack

| Layer          | Technology              |
|----------------|-------------------------|
| Frontend       | React 18 + Vite         |
| Backend        | Java 17 + Spring Boot 3 |
| Database       | PostgreSQL              |
| HTTP Client    | Axios                   |
| Routing        | React Router DOM        |
| DB Access      | JdbcTemplate (Raw SQL)  |

---

## 📁 Project Structure

```
student-registration-system/
│
├── student-api/                        ← Spring Boot Backend
│   └── src/main/java/com/student/student_api/
│       ├── config/
│       │   └── CorsConfig.java         ← CORS settings
│       ├── controller/
│       │   └── StudentController.java  ← REST API endpoints
│       ├── exception/
│       │   ├── StudentNotFoundException.java  ← Custom exception
│       │   └── GlobalExceptionHandler.java    ← Global error handler
│       ├── model/
│       │   └── Student.java            ← Data model
│       ├── repository/
│       │   └── StudentRepository.java  ← Database queries
│       └── StudentApiApplication.java  ← Main class
│   └── src/main/resources/
│       └── application.properties      ← DB configuration
│   └── pom.xml                         ← Maven dependencies
│
├── student-frontend/                   ← React Frontend
│   └── src/
│       ├── pages/
│       │   ├── RegistrationPage.jsx    ← Registration form
│       │   └── StudentListPage.jsx     ← Students table
│       ├── services/
│       │   └── studentService.js       ← API calls (Axios)
│       ├── App.jsx                     ← Routing setup
│       ├── main.jsx                    ← Entry point
│       └── index.css                   ← Global styles
│
└── setup.sql                           ← Database setup script
```

---

## ✅ Prerequisites

Make sure you have these installed before running the project:

| Tool                | Version  | Download                                    |
|---------------------|----------|---------------------------------------------|
| Java JDK            | 17+      | https://adoptium.net                        |
| Spring Tool Suite 4 | Latest   | https://spring.io/tools                     |
| Node.js             | 18+      | https://nodejs.org                          |
| VS Code             | Latest   | https://code.visualstudio.com               |
| PostgreSQL          | 15+      | https://www.postgresql.org/download         |
| pgAdmin 4           | Latest   | Included with PostgreSQL installer          |
| Postman             | Latest   | https://www.postman.com/downloads           |

---

## 🗄️ Step 1 — Database Setup (pgAdmin 4)

### 1. Open pgAdmin 4

### 2. Create the Database
```
Left Panel → Right-click "Databases"
→ Create → Database
→ Name: studentdb
→ Click Save
```

### 3. Open Query Tool
```
Click on "studentdb" in left panel
→ Click Query Tool icon (⚡) at top
```

### 4. Run SQL Script — Part 1 (Run this line alone first)
```sql
CREATE DATABASE studentdb;
```

### 5. Run SQL Script — Part 2 (Create table)
```sql
CREATE TABLE students (
    id                SERIAL          PRIMARY KEY,
    student_name      VARCHAR(100)    NOT NULL,
    email             VARCHAR(150)    NOT NULL UNIQUE,
    date_of_birth     DATE            NOT NULL,
    gender            VARCHAR(10)     NOT NULL CHECK (gender IN ('Male', 'Female', 'Other')),
    course            VARCHAR(100)    NOT NULL,
    registration_date TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP
);
```

### 6. Verify Table Was Created
```sql
SELECT * FROM students;
```
Expected result: `(0 rows)` ✅

---

## ⚙️ Step 2 — Backend Setup (Spring Tool Suite 4)

### 1. Download and Install STS
```
Go to: https://spring.io/tools
→ Download Spring Tools 4 for Eclipse (Windows)
→ Double-click the downloaded .jar file
→ Extract to: C:\STS4\
→ Open: C:\STS4\sts-4.x.x.RELEASE\SpringToolSuite4.exe
→ Right-click → Send to Desktop (create shortcut)
```

### 2. Import the Backend Project
```
Open STS
→ File → Import
→ Maven → Existing Maven Projects
→ Browse → select the "student-api" folder
→ Finish
→ Wait for Maven to download dependencies (first time takes a few minutes)
```

### 3. Configure Database Password
Open this file in STS:
```
src/main/resources/application.properties
```

Update your PostgreSQL password:
```properties
server.port=8080

spring.datasource.url=jdbc:postgresql://localhost:5432/studentdb
spring.datasource.username=postgres
spring.datasource.password=YOUR_ACTUAL_PASSWORD_HERE
spring.datasource.driver-class-name=org.postgresql.Driver

spring.jpa.hibernate.ddl-auto=none
```

> ⚠️ Replace `YOUR_ACTUAL_PASSWORD_HERE` with the password you set when installing PostgreSQL.

### 4. Run the Backend
```
In STS left panel → find StudentApiApplication.java
→ Right-click on it
→ Run As
→ Spring Boot App
```

### 5. Verify Backend is Running
Check the Console tab at the bottom of STS:
```
✅ Tomcat started on port 8080
✅ Started StudentApiApplication in x seconds
```

### 6. Test in Browser
Open: http://localhost:8080/api/students

Expected response: `[]` (empty array = success ✅)

---

## 💻 Step 3 — Frontend Setup (VS Code)

### 1. Open VS Code
```
File → Open Folder
→ Select the "student-frontend" folder
→ Click "Select Folder"
```

### 2. Open Terminal in VS Code
```
Top menu → Terminal → New Terminal
```

### 3. Install All Dependencies
```powershell
npm install
```

This installs React, Axios, React Router DOM and all other packages.

### 4. Run the Frontend
```powershell
npm run dev
```

### 5. Verify Frontend is Running
You should see in the terminal:
```
  VITE v5.x.x  ready in 500ms
  ➜  Local:   http://localhost:5173/
```

### 6. Open in Browser
Go to: **http://localhost:5173** ✅

---

## 🚀 Running the Full Project

> ⚠️ You need the backend AND frontend running at the same time.

### Terminal 1 — Start Backend (STS)
```
STS → Right-click StudentApiApplication.java
    → Run As → Spring Boot App
```

### Terminal 2 — Start Frontend (VS Code)
```powershell
npm run dev
```

### Then Open Browser
```
http://localhost:5173
```

---

## 🌐 Application Pages

| Page              | URL                              | Description                      |
|-------------------|----------------------------------|----------------------------------|
| Registration Form | http://localhost:5173/           | Register a new student           |
| Student List      | http://localhost:5173/students   | View all registered students     |

---

## 📡 API Endpoints

Base URL: `http://localhost:8080/api/students`

| Method | Endpoint                          | Description               | Status Code |
|--------|-----------------------------------|---------------------------|-------------|
| POST   | `/api/students`                   | Register a new student    | 200         |
| GET    | `/api/students`                   | Get all students          | 200         |
| GET    | `/api/students/{id}`              | Get student by ID         | 200 / 404   |
| PUT    | `/api/students/{id}`              | Update student            | 200 / 404   |
| DELETE | `/api/students/{id}`              | Delete student            | 200 / 404   |
| GET    | `/api/students/search?name=xyz`   | Search by name            | 200         |
| GET    | `/api/students/count`             | Get total student count   | 200         |
| GET    | `/api/students/course/{course}`   | Filter by course          | 200         |
| GET    | `/api/students/gender/{gender}`   | Filter by gender          | 200         |
| GET    | `/api/students/exists/{id}`       | Check if student exists   | 200         |

### Sample POST Request Body
```json
{
    "studentName": "Surya Kumar",
    "email": "surya@gmail.com",
    "dateOfBirth": "2000-06-15",
    "gender": "Male",
    "course": "Computer Science"
}
```

### Success Response
```
Student registered successfully!
```

### Error Response Format (from GlobalExceptionHandler)
```json
{
    "timestamp": "2026-06-10T15:30:00",
    "status": 404,
    "error": "Student Not Found",
    "message": "Student not found with ID: 999"
}
```

### Duplicate Email Response
```json
{
    "timestamp": "2026-06-10T15:30:00",
    "status": 409,
    "error": "Duplicate Email",
    "message": "This email is already registered!"
}
```

---

## ✨ Features

### Registration Form
- ✅ Student Name — required field validation
- ✅ Email — required + valid email format validation
- ✅ Date of Birth — required field validation
- ✅ Gender — dropdown (Male / Female / Other)
- ✅ Course — required field validation
- ✅ Red error messages shown under each invalid field
- ✅ Green success message after successful registration
- ✅ Form resets automatically after success
- ✅ Loading state shown during API call
- ✅ API error message shown if backend fails

### Student List
- ✅ Displays all registered students in a table
- ✅ Sorted by latest registration date (newest first)
- ✅ Stats cards showing Total, Male, Female counts
- ✅ Color-coded gender badges (Blue/Pink/Green)
- ✅ Course shown as purple pill badges
- ✅ Formatted dates (15 Jun 2000)
- ✅ Refresh button to reload data
- ✅ Loading spinner while fetching
- ✅ Error message if backend is not running
- ✅ Empty state message when no students registered

### Exception Handling
- ✅ StudentNotFoundException — thrown when ID not found → returns 404
- ✅ DuplicateKeyException — thrown on duplicate email → returns 409
- ✅ GlobalExceptionHandler — catches all errors in one place
- ✅ Clean JSON error responses with timestamp and message

---

## 🧱 Maven Dependencies (pom.xml)

| Dependency               | Purpose                                    |
|--------------------------|--------------------------------------------|
| spring-boot-starter-web  | Build REST APIs (@RestController, etc.)    |
| spring-boot-starter-jdbc | JdbcTemplate for raw SQL queries           |
| postgresql               | PostgreSQL JDBC driver                     |
| spring-boot-starter-test | Unit testing support                       |

---

## 🔧 Troubleshooting

| Problem                            | Solution                                                    |
|------------------------------------|-------------------------------------------------------------|
| `password authentication failed`   | Update password in `application.properties`                 |
| `Port 8080 already in use`         | Change `server.port=8081` in `application.properties`       |
| `CORS error` in browser            | Verify `CorsConfig.java` allows `http://localhost:5173`     |
| `Failed to load students`          | Make sure Spring Boot is running on port 8080               |
| `relation "students" does not exist`| Run `setup.sql` script in pgAdmin Query Tool               |
| `Cannot find SpringToolSuite4.exe` | Extract STS to `C:\STS4\` and look inside the inner folder  |
| `npm install` fails                | Make sure Node.js 18+ is installed: `node --version`        |
| `Module not found` error           | Run `npm install` again in the student-frontend folder      |

---

## 👨‍💻 Author

** Surya **
Built as part of a Full-Stack Developer Interview Task

Stack: React + Spring Boot + PostgreSQL
