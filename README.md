# CampusConnect - Backend API Development

## DecodeLabs Full Stack Development Internship

### Project 2: Backend API Development

CampusConnect is a student portal backend developed using Node.js and Express.js. This project demonstrates RESTful API development, CRUD operations, JSON communication, input validation, HTTP status codes, error handling, cloud deployment and frontend-backend integration with CampusConnect Project 1.

---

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
- Git
- GitHub
- Render Cloud Deployment
- GitHub Pages

---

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
- Deploy backend on a cloud platform
- Connect frontend with the live backend
- Test publicly accessible API endpoints

---

## 3. Project Structure

```text
project 2/
├── server.js
├── package.json
├── package-lock.json
└── README.md
```

| File | Description |
|------|-------------|
| server.js | Main backend server and REST API implementation |
| package.json | Project configuration and dependencies |
| package-lock.json | Dependency version information |
| README.md | Project documentation and testing details |

---

## 4. Installation and Local Execution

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

### Expected Server Response

Open the backend URL in a browser.

```json
{
  "success": true,
  "message": "CampusConnect Backend is running"
}
```

Status Code: `200 OK`

---

## 5. Live Backend Deployment

The CampusConnect Backend API is successfully deployed on Render and is publicly accessible through the internet.

### Live Backend URL

https://decodelabs-project-2-campusconnect.onrender.com

### Deployment Details

| Parameter | Details |
|-----------|---------|
| Hosting Platform | Render |
| Runtime | Node.js |
| Framework | Express.js |
| Build Command | npm install |
| Start Command | node server.js |
| Hosting Plan | Free |
| Deployment Status | Successfully Deployed |
| Source Code Hosting | GitHub |
| Communication Format | JSON |

### Live Server Status

https://decodelabs-project-2-campusconnect.onrender.com/

### Expected Response

```json
{
  "success": true,
  "message": "CampusConnect Backend is running"
}
```

### Benefits of Cloud Deployment

- Backend is publicly accessible.
- Localhost is not required to access the deployed API.
- Frontend and backend can communicate over the internet.
- API endpoints can be tested using a web browser or API testing tools.
- The deployed backend can be accessed through its public URL.

---

## 6. REST API Endpoints

Base URL:

```text
https://decodelabs-project-2-campusconnect.onrender.com
```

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

### Publicly Accessible GET Endpoints

| API | Live URL |
|-----|----------|
| Server Status | [Open API](https://decodelabs-project-2-campusconnect.onrender.com/) |
| All Students | [Open API](https://decodelabs-project-2-campusconnect.onrender.com/api/students) |
| Announcements | [Open API](https://decodelabs-project-2-campusconnect.onrender.com/api/announcements) |
| Resources | [Open API](https://decodelabs-project-2-campusconnect.onrender.com/api/resources) |

These GET endpoints can be opened directly in a web browser.

POST, PUT and DELETE endpoints require appropriate HTTP requests and cannot be fully tested by simply entering their URLs in a browser.

---

## 7. HTTP Methods

| Method | Operation | Purpose |
|--------|-----------|---------|
| GET | Read | Retrieve data |
| POST | Create | Create new data |
| PUT | Update | Replace editable student data |
| DELETE | Delete | Remove data |

---

## 8. CRUD Operations

CRUD represents the four basic operations performed on application data.

| Operation | HTTP Method | Function |
|-----------|-------------|----------|
| Create | POST | Create a new student |
| Read | GET | Retrieve student information |
| Update | PUT | Modify student information |
| Delete | DELETE | Remove a student |

---

## 9. API Documentation and Examples

The following examples demonstrate the API request structure, expected JSON responses and HTTP status codes.

For live testing, use the deployed base URL:

```text
https://decodelabs-project-2-campusconnect.onrender.com
```

### 9.1 GET — Server Status

Endpoint:

```http
GET /
```

Live URL:

```text
https://decodelabs-project-2-campusconnect.onrender.com/
```

Example response:

```json
{
  "success": true,
  "message": "CampusConnect Backend is running"
}
```

Status Code: `200 OK`

---

### 9.2 GET — All Students

Endpoint:

```http
GET /api/students
```

Live URL:

```text
https://decodelabs-project-2-campusconnect.onrender.com/api/students
```

Example response when no students are available:

```json
{
  "success": true,
  "data": []
}
```

Status Code: `200 OK`

---

### 9.3 GET — Single Student

Endpoint:

```http
GET /api/students/:id
```

Replace `:id` with an existing student ID.

Example:

```http
GET /api/students/123
```

Status Code: `200 OK`

If the requested student does not exist:

Status Code: `404 Not Found`

---

### 9.4 POST — Create Student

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

---

### 9.5 PUT — Update Student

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

---

### 9.6 DELETE — Delete Student

Endpoint:

```http
DELETE /api/students/:id
```

Replace `:id` with an existing student ID.

Status Code: `204 No Content`

The student is removed successfully. No response body is returned.

---

### 9.7 POST — Student Login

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

Description:

Validates the submitted details and creates or retrieves a temporary demo student record.

This login is intended for demonstration and frontend integration. It is not a production authentication system.

---

### 9.8 GET — Announcements

Endpoint:

```http
GET /api/announcements
```

Live URL:

```text
https://decodelabs-project-2-campusconnect.onrender.com/api/announcements
```

Status Code: `200 OK`

Description: Retrieves campus announcements.

---

### 9.9 GET — Resources

Endpoint:

```http
GET /api/resources
```

Live URL:

```text
https://decodelabs-project-2-campusconnect.onrender.com/api/resources
```

Status Code: `200 OK`

Description: Retrieves academic resources.

---

### 9.10 POST — Contact Form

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

---

## 10. Input Validation

Input validation is used to prevent invalid or incomplete data from being processed by the backend.

### Syntactic Validation

- Valid email format
- Valid password format
- Correct JSON structure
- Required data types
- Required fields

### Semantic Validation

- Student name must contain at least two characters.
- Duplicate student email is rejected.
- Attendance must be between 0% and 100%.
- CGPA must be between 0 and 10.
- Course and contact message must not be empty.
- Existing student records must be found before updating or deleting.

---

## 11. HTTP Status Codes

HTTP status codes communicate the result of a client's request.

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

### 200 OK

Indicates that the request has been processed successfully.

Example:

```http
GET /api/announcements
```

### 201 Created

Indicates that a new record or resource has been successfully created.

Example:

```http
POST /api/students
```

### 204 No Content

Indicates that the operation was successful and no response body is returned.

Example:

```http
DELETE /api/students/:id
```

### 400 Bad Request

Indicates that the submitted request contains invalid or incomplete data.

### 404 Not Found

Indicates that the requested endpoint or resource does not exist.

Live 404 testing URL:

https://decodelabs-project-2-campusconnect.onrender.com/abcxyz

This URL can be used to demonstrate the unknown endpoint error handling.

### 409 Conflict

Indicates a conflict with existing data, such as a duplicate student email.

### 500 Internal Server Error

Indicates that an unexpected error occurred while processing the request.

The backend includes error-handling logic for unexpected server errors.

---

## 12. Middleware

Middleware functions are used to process requests and responses in the Express application.

The following middleware is used:

- `cors()` — Allows cross-origin requests.
- `express.json()` — Parses JSON request bodies.
- Custom validation logic — Validates student input.
- Error-handling middleware — Handles invalid JSON and server errors.
- 404 middleware — Handles unknown endpoints.

### CORS

Cross-Origin Resource Sharing allows the frontend hosted on GitHub Pages to communicate with the backend hosted on Render.

### JSON Middleware

The Express JSON middleware converts incoming JSON request bodies into JavaScript objects that can be processed by the server.

---

## 13. API Testing

The CRUD endpoints were manually tested using a browser and PowerShell during local development.

### GET Test

```powershell
Invoke-RestMethod -Uri "http://localhost:3001/api/students" -Method Get
```

Result: PASS — Data retrieved successfully.

---

### POST Test

```powershell
Invoke-RestMethod -Uri "http://localhost:3001/api/students" -Method Post -ContentType "application/json" -Body '{"name":"Test Student","email":"test@gmail.com","password":"Test@123"}'
```

Result: PASS — Student created successfully.

---

### PUT Test

```powershell
$id = (Invoke-RestMethod -Uri "http://localhost:3001/api/students").data[0].id
Invoke-RestMethod -Uri "http://localhost:3001/api/students/$id" -Method Put -ContentType "application/json" -Body '{"name":"Updated Student","email":"test@gmail.com","course":"Information Technology","attendance":"90%","cgpa":"9.0"}'
```

Result: PASS — Student updated successfully.

---

### DELETE Test

```powershell
curl.exe -i -X DELETE "http://localhost:3001/api/students/$id"
```

Result: PASS — `204 No Content`

---

### Final CRUD Testing Results

| HTTP Method | Expected Result | Actual Result | Status |
|-------------|----------------|---------------|--------|
| GET | Retrieve data | Data retrieved | PASS |
| POST | Create student | Student created | PASS |
| PUT | Update student | Student updated | PASS |
| DELETE | Delete student | 204 No Content | PASS |

All four CRUD operations were successfully tested on localhost port 3001.

---

## 14. Live Deployment Testing

After cloud deployment, the following publicly accessible endpoints were checked.

| Test | Expected Result | Status |
|------|----------------|--------|
| Live Backend | Backend running | Verified |
| Announcements API | JSON response | Verified |
| Resources API | JSON response | Verified |
| Cloud Deployment | Successful deployment | Verified |

### Live Backend Test

URL:

https://decodelabs-project-2-campusconnect.onrender.com

Result: PASS — Backend running successfully.

### Live Announcements API Test

URL:

https://decodelabs-project-2-campusconnect.onrender.com/api/announcements

Result: PASS — Announcements API returned a successful response.

### Live Resources API Test

URL:

https://decodelabs-project-2-campusconnect.onrender.com/api/resources

Result: PASS — Resources API returned a successful response.

### Live CRUD Testing

The CRUD operations were tested locally. The deployed backend also exposes the corresponding API endpoints for live testing using PowerShell, Postman or another REST API client.

### Example Live GET Test

```powershell
Invoke-RestMethod -Uri "https://decodelabs-project-2-campusconnect.onrender.com/api/students" -Method Get
```

### Example Live POST Test

```powershell
Invoke-RestMethod -Uri "https://decodelabs-project-2-campusconnect.onrender.com/api/students" -Method Post -ContentType "application/json" -Body '{"name":"Demo Student","email":"demo@example.com","password":"Demo@123"}'
```

### Example Live PUT Test

```powershell
$id = (Invoke-RestMethod -Uri "https://decodelabs-project-2-campusconnect.onrender.com/api/students").data[0].id
Invoke-RestMethod -Uri "https://decodelabs-project-2-campusconnect.onrender.com/api/students/$id" -Method Put -ContentType "application/json" -Body '{"name":"Updated Demo Student","email":"demo@example.com","course":"Information Technology","attendance":"90%","cgpa":"9.0"}'
```

### Example Live DELETE Test

```powershell
curl.exe -i -X DELETE "https://decodelabs-project-2-campusconnect.onrender.com/api/students/$id"
```

The above live CRUD commands are provided for reproducible API testing. The server uses temporary in-memory storage, so records may disappear when the service restarts.

---

## 15. Frontend and Backend Integration

The backend is integrated with CampusConnect Project 1 using the JavaScript Fetch API.

### Frontend and Backend Hosting

| Component | Platform |
|-----------|----------|
| Frontend | GitHub Pages |
| Backend | Render |
| Backend Framework | Express.js |
| Communication | Fetch API |
| Data Format | JSON |
| Cross-Origin Communication | CORS |

### Live Frontend Application

https://tanishkajaiswal324-hash.github.io/Decodes-Lab-Project-1---CampusConnect/project%201/announcements.html

### Live Backend Application

https://decodelabs-project-2-campusconnect.onrender.com

### Frontend and Backend Integration Table

| Frontend Feature | Backend Endpoint |
|------------------|------------------|
| Login | /api/login |
| Student Dashboard | /api/student/:id |
| Announcements | /api/announcements |
| Resources | /api/resources |
| Contact Form | /api/contact |

The frontend sends HTTP requests to the backend and processes JSON responses.

### Frontend API Configuration

The frontend JavaScript uses the following deployed backend base URL:

```javascript
const API_URL = "https://decodelabs-project-2-campusconnect.onrender.com";
```

This configuration replaces the local development server address with the publicly accessible backend URL.

### Example Frontend GET Request

```javascript
fetch(`${API_URL}/api/announcements`)
  .then(response => response.json())
  .then(data => console.log(data))
  .catch(error => console.error(error));
```

### Example Frontend POST Request

```javascript
fetch(`${API_URL}/api/contact`, {
  method: "POST",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify({
    name: "Test Student",
    email: "test@gmail.com",
    subject: "General Inquiry",
    message: "I need assistance."
  })
})
  .then(response => response.json())
  .then(data => console.log(data))
  .catch(error => console.error(error));
```

---

## 16. System Architecture

CampusConnect follows a client-server architecture.

```text
        Student / User
               |
               v
     CampusConnect Frontend
       HTML, CSS, JavaScript
               |
               v
         JavaScript Fetch API
               |
         HTTP / HTTPS
               |
               v
       CampusConnect Backend
          Node.js + Express
               |
               v
         REST API Endpoints
               |
               v
        Input Validation
               |
               v
       In-Memory Data Storage
               |
               v
          JSON Response
               |
               v
       Frontend Display
```

### Request and Response Flow

1. The student interacts with the frontend.
2. The frontend generates an HTTP request.
3. The Fetch API sends the request to the backend.
4. The Express server receives the request.
5. The server identifies the corresponding API endpoint.
6. Input validation is performed where required.
7. The server processes the requested operation.
8. A JSON response is generated.
9. An appropriate HTTP status code is returned.
10. The frontend processes and displays the response.

---

## 17. Features Implemented

### Backend Features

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
- Cloud deployment using Render
- Publicly accessible API endpoints
- GitHub repository hosting

### Student Management Features

- Create student records
- Retrieve student records
- Retrieve individual student details
- Update student information
- Delete student records
- Validate duplicate email addresses

### Campus Portal Features

- Student login
- Student dashboard API support
- Campus announcements
- Academic resources
- Contact form submission

---

## 18. Security and Validation Considerations

The application includes basic validation and error handling suitable for an internship demonstration project.

Implemented considerations:

- Required input validation
- Email format validation
- Duplicate email detection
- JSON parsing
- Invalid request handling
- Unknown endpoint handling
- Centralized server error handling

The current implementation is a demonstration backend and is not intended for production use.

---

## 19. Current Limitations

- Data is stored temporarily in memory.
- Data is lost when the server restarts.
- Login is for demonstration purposes only.
- Real password authentication is not implemented.
- No permanent database is connected.
- Contact messages are not sent through email.
- User authorization is not implemented.
- The free cloud hosting service may introduce a delay when starting an inactive server.

---

## 20. Future Improvements

- Database integration
- Secure authentication
- Password hashing
- Persistent data storage
- User authorization
- Email notifications
- Role-based access control
- API authentication tokens
- Automated API testing
- Production-level security
- Improved database management
- Additional student portal features

---

## 21. Conclusion

CampusConnect Backend API successfully demonstrates the practical implementation of RESTful API development using Node.js and Express.js.

The project implements CRUD operations through GET, POST, PUT and DELETE methods, along with JSON communication, data validation, HTTP status codes, middleware and error handling.

All four CRUD methods were manually tested successfully during local development.

The backend is deployed on Render and provides publicly accessible API support for the CampusConnect frontend developed in Project 1.

The project demonstrates the complete workflow of backend development, local testing, frontend-backend integration and cloud deployment.

---

## 22. Project Links

### Project 2 — Backend GitHub Repository

https://github.com/tanishkajaiswal324-hash/DecodeLabs-Project-2-CampusConnect-Backend

### Project 1 — Live Frontend

https://tanishkajaiswal324-hash.github.io/Decodes-Lab-Project-1---CampusConnect/project%201/announcements.html

### Project 2 — Live Backend

https://decodelabs-project-2-campusconnect.onrender.com

### Live Announcements API

https://decodelabs-project-2-campusconnect.onrender.com/api/announcements

### Live Resources API

https://decodelabs-project-2-campusconnect.onrender.com/api/resources

### Live Error Handling Endpoint

https://decodelabs-project-2-campusconnect.onrender.com/abcxyz

---

## 23. How to Review This Project

The evaluator can review the project using the following steps:

1. Open the GitHub backend repository.
2. Review the source code in `server.js`.
3. Review the dependencies in `package.json`.
4. Read the API documentation in `README.md`.
5. Open the live backend URL.
6. Test the publicly accessible GET endpoints.
7. Review the CRUD request and response examples.
8. Test POST, PUT and DELETE requests using an API client.
9. Open the live CampusConnect frontend.
10. Review the frontend-backend integration.

---

## Internship Details

**Organization:** DecodeLabs

**Domain:** Full Stack Development

**Project Number:** 2

**Project Title:** Backend API Development

**Application:** CampusConnect

**Backend Technology:** Node.js and Express.js

**Frontend Hosting:** GitHub Pages

**Backend Hosting:** Render

**Project Status:** Completed and Deployed

---

## Developer

**Tanishka Jaiswal**

DecodeLabs Full Stack Development Internship
