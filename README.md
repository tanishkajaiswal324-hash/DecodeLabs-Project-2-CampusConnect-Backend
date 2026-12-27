# CampusConnect - Backend API Development

## DecodeLabs Full Stack Development Internship

### Project 2: Backend API Development

CampusConnect is a student portal backend developed using Node.js and Express.js. This project demonstrates RESTful API development, CRUD operations, JSON communication, input validation, HTTP status codes, error handling and frontend-backend integration with CampusConnect Project 1.

## 1. Technologies Used

- Node.js
- Express.js
- JavaScript
- REST API
- JSON
- CORS
- HTML
- CSS
- JavaScript Fetch API
- VS Code
- PowerShell

## 2. Project Objectives

- Develop a backend API
- Create RESTful endpoints
- Implement GET, POST, PUT and DELETE methods
- Perform CRUD operations
- Handle user input and responses
- Validate basic data
- Implement HTTP status codes
- Handle errors
- Integrate backend with frontend

## 3. Project Structure

```text
project 2/
├── server.js
├── package.json
├── package-lock.json
└── README.md
```

## 4. Installation

Install the dependencies:

```bash
npm install
```

Start the backend server:

```bash
node server.js
```

Default server URL:

```text
http://localhost:3000
```

Testing was performed on:

```text
http://localhost:3001
```

## 5. REST API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | / | Server status |
| POST | /api/login | Demo student login |
| GET | /api/students | Retrieve all students |
| GET | /api/students/:id | Retrieve a single student |
| POST | /api/students | Create a new student |
| PUT | /api/students/:id | Update student information |
| DELETE | /api/students/:id | Delete a student |
| GET | /api/announcements | Retrieve announcements |
| GET | /api/resources | Retrieve study resources |
| POST | /api/contact | Submit contact form |

A compatibility endpoint `/api/student/:id` is also available for the existing frontend.

## 6. HTTP Methods

| Method | Operation | Purpose |
|--------|-----------|---------|
| GET | Read | Retrieve data |
| POST | Create | Create new data |
| PUT | Update | Replace editable student data |
| DELETE | Delete | Remove data |

## 7. CRUD Operations

- Create — POST
- Read — GET
- Update — PUT
- Delete — DELETE

## 8. API Documentation and Examples

### GET — Server Status

Endpoint:

```http
GET /
```

Example response:

```json
{
  "success": true,
  "message": "CampusConnect Backend is running"
}
```

Status Code: `200 OK`

### GET — All Students

Endpoint:

```http
GET /api/students
```

Example response when no students are available:

```json
{
  "success": true,
  "data": []
}
```

Status Code: `200 OK`

### GET — Single Student

Endpoint:

```http
GET /api/students/:id
```

Replace `:id` with an existing student ID.

Status Code: `200 OK`

### POST — Create Student

Endpoint:

```http
POST /api/students
```

Request body:

```json
{
  "name": "Test Student",
  "email": "test@gmail.com",
  "password": "Test@123"
}
```

Example response:

```json
{
  "success": true,
  "message": "Student created successfully.",
  "data": {
    "id": "<generated-id>",
    "name": "Test Student",
    "email": "test@gmail.com",
    "studentId": "<generated-student-id>",
    "course": "Information Technology",
    "attendance": "85%",
    "cgpa": "8.5"
  }
}
```

Status Code: `201 Created`

### PUT — Update Student

Endpoint:

```http
PUT /api/students/:id
```

Request body:

```json
{
  "name": "Updated Student",
  "email": "test@gmail.com",
  "course": "Information Technology",
  "attendance": "90%",
  "cgpa": "9.0"
}
```

Example response:

```json
{
  "success": true,
  "message": "Student updated successfully.",
  "data": {
    "id": "<existing-id>",
    "studentId": "<existing-student-id>",
    "name": "Updated Student",
    "email": "test@gmail.com",
    "course": "Information Technology",
    "attendance": "90%",
    "cgpa": "9.0"
  }
}
```

Status Code: `200 OK`

### DELETE — Delete Student

Endpoint:

```http
DELETE /api/students/:id
```

Replace `:id` with an existing student ID.

Status Code: `204 No Content`

The student is removed successfully. No response body is returned.

### POST — Student Login

Endpoint:

```http
POST /api/login
```

Request body:

```json
{
  "name": "Test Student",
  "email": "test@gmail.com",
  "password": "Test@123"
}
```

Status Code: `200 OK`

Description: Validates the submitted details and creates or retrieves a temporary demo student record.

### GET — Announcements

Endpoint:

```http
GET /api/announcements
```

Status Code: `200 OK`

Description: Retrieves campus announcements.

### GET — Resources

Endpoint:

```http
GET /api/resources
```

Status Code: `200 OK`

Description: Retrieves academic resources.

### POST — Contact Form

Endpoint:

```http
POST /api/contact
```

Request body:

```json
{
  "name": "Test Student",
  "email": "test@gmail.com",
  "subject": "General Inquiry",
  "message": "I need assistance."
}
```

Example response:

```json
{
  "success": true,
  "message": "Message submitted successfully."
}
```

Status Code: `201 Created`

## 9. Input Validation

### Syntactic Validation

- Valid email format
- Valid password format
- Correct JSON structure
- Required data types
- Required fields

### Semantic Validation

- Student name must contain at least two characters
- Duplicate student email is rejected
- Attendance must be between 0% and 100%
- CGPA must be between 0 and 10
- Course and contact message must not be empty
- Existing student records must be found before updating or deleting

## 10. HTTP Status Codes

| Status Code | Meaning | Usage |
|-------------|---------|-------|
| 200 | OK | Successful retrieval or update |
| 201 | Created | Successful creation |
| 204 | No Content | Successful deletion |
| 400 | Bad Request | Invalid input or malformed JSON |
| 404 | Not Found | Endpoint or student not found |
| 409 | Conflict | Duplicate student email |
| 500 | Internal Server Error | Unexpected server error |

### Error Response Example

```json
{
  "success": false,
  "message": "Student not found."
}
```

## 11. Middleware

The following middleware is used:

- `cors()` — Allows cross-origin requests
- `express.json()` — Parses JSON request bodies
- Custom validation middleware — Validates student input
- Error-handling middleware — Handles invalid JSON and server errors
- 404 middleware — Handles unknown endpoints

## 12. API Testing

The CRUD endpoints were manually tested using a browser and PowerShell.

### GET Test

```powershell
Invoke-RestMethod -Uri "http://localhost:3001/api/students" -Method Get
```

Result: PASS

### POST Test

```powershell
Invoke-RestMethod -Uri "http://localhost:3001/api/students" -Method Post -ContentType "application/json" -Body '{"name":"Test Student","email":"test@gmail.com","password":"Test@123"}'
```

Result: PASS — Student created successfully.

### PUT Test

```powershell
$id = (Invoke-RestMethod -Uri "http://localhost:3001/api/students").data[0].id
Invoke-RestMethod -Uri "http://localhost:3001/api/students/$id" -Method Put -ContentType "application/json" -Body '{"name":"Updated Student","email":"test@gmail.com","course":"Information Technology","attendance":"90%","cgpa":"9.0"}'
```

Result: PASS — Student updated successfully.

### DELETE Test

```powershell
curl.exe -i -X DELETE "http://localhost:3001/api/students/$id"
```

Result: PASS — `204 No Content`

### Final CRUD Testing Results

| HTTP Method | Expected Result | Actual Result | Status |
|-------------|----------------|---------------|--------|
| GET | Retrieve data | Data retrieved | PASS |
| POST | Create student | Student created | PASS |
| PUT | Update student | Student updated | PASS |
| DELETE | Delete student | 204 No Content | PASS |

All four CRUD operations were successfully tested on localhost port 3001.

## 13. Frontend and Backend Integration

The backend is integrated with CampusConnect Project 1 using the JavaScript Fetch API.

| Frontend Feature | Backend Endpoint |
|------------------|------------------|
| Login | /api/login |
| Student Dashboard | /api/student/:id |
| Announcements | /api/announcements |
| Resources | /api/resources |
| Contact Form | /api/contact |

The frontend sends HTTP requests to the backend and processes JSON responses.

## 14. Features Implemented

- RESTful API development
- CRUD operations
- GET, POST, PUT and DELETE methods
- JSON request and response
- Student data management
- Demo login validation
- Input validation
- Duplicate email validation
- HTTP status codes
- Error handling
- CORS configuration
- Express middleware
- Frontend-backend integration
- Manual API testing

## 15. Current Limitations

- Data is stored temporarily in memory.
- Data is lost when the server restarts.
- Login is for demonstration purposes only.
- Real password authentication is not implemented.
- No permanent database is connected.
- Contact messages are not sent through email.
- Online deployment is not configured.

## 16. Future Improvements

- Database integration
- Secure authentication
- Password hashing
- Persistent data storage
- Authorization
- Email notifications
- Online deployment

## 17. Conclusion

CampusConnect Backend API successfully demonstrates the practical implementation of RESTful API development using Node.js and Express.js.

The project implements CRUD operations through GET, POST, PUT and DELETE methods, along with JSON communication, data validation, HTTP status codes and error handling.

All four CRUD methods were manually tested successfully. The backend provides API support for the CampusConnect frontend developed in Project 1.

## Internship

**Organization:** DecodeLabs  
**Domain:** Full Stack Development  
**Project:** Backend API Development  
**Application:** CampusConnect