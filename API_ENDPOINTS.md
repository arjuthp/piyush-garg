# API Endpoints Reference Guide

## 📋 Complete API Documentation

This document provides a comprehensive reference for all available API endpoints in your backend application.

---

## 🌐 Base URL

```
http://localhost:8000
```

---

## 📚 All Endpoints Overview

```
┌──────────────────────────────────────────────────────────────┐
│                    API ENDPOINTS MAP                          │
├────────────────────┬──────────┬─────────────────────────────┤
│ Endpoint           │ Method   │ Description                 │
├────────────────────┼──────────┼─────────────────────────────┤
│ /api/users         │ GET      │ Get all users               │
│ /api/users         │ POST     │ Create new user             │
│ /api/users/:id     │ GET      │ Get user by ID              │
│ /api/users/:id     │ PATCH    │ Update user by ID           │
│ /api/users/:id     │ DELETE   │ Delete user by ID           │
└────────────────────┴──────────┴─────────────────────────────┘
```

---

## 1️⃣ Get All Users

### Endpoint:
```
GET /api/users
```

### Request:
```http
GET http://localhost:8000/api/users
```

### Response:
```json
Status: 200 OK
Content-Type: application/json

[
  {
    "_id": "507f1f77bcf86cd799439011",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "jobTitle": "Developer",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  },
  {
    "_id": "507f1f77bcf86cd799439012",
    "firstName": "Jane",
    "lastName": "Smith",
    "email": "jane@example.com",
    "jobTitle": "Designer",
    "createdAt": "2024-01-02T00:00:00.000Z",
    "updatedAt": "2024-01-02T00:00:00.000Z"
  }
]
```

### Flow:
```
Client → GET /api/users
      ↓
routes/user.js → handleGetAllUsers
      ↓
controllers/user.js → User.find({})
      ↓
models/user.js → MongoDB query
      ↓
Response: Array of all users
```

### cURL Example:
```bash
curl http://localhost:8000/api/users
```

---

## 2️⃣ Get User by ID

### Endpoint:
```
GET /api/users/:id
```

### Request:
```http
GET http://localhost:8000/api/users/507f1f77bcf86cd799439011
```

### Response (Success):
```json
Status: 200 OK
Content-Type: application/json

{
  "_id": "507f1f77bcf86cd799439011",
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "jobTitle": "Developer",
  "createdAt": "2024-01-01T00:00:00.000Z",
  "updatedAt": "2024-01-01T00:00:00.000Z"
}
```

### Response (Not Found):
```json
Status: 404 Not Found
Content-Type: application/json

{
  "error": "user not found"
}
```

### Flow:
```
Client → GET /api/users/507f1f77bcf86cd799439011
      ↓
routes/user.js → handleGetAllUserById
      ↓
Extract: req.params.id = "507f1f77bcf86cd799439011"
      ↓
controllers/user.js → User.findById(id)
      ↓
models/user.js → MongoDB query
      ↓
Found? → Yes: Return user | No: Return 404
```

### cURL Example:
```bash
curl http://localhost:8000/api/users/507f1f77bcf86cd799439011
```

---

## 3️⃣ Create New User

### Endpoint:
```
POST /api/users
```

### Request:
```http
POST http://localhost:8000/api/users
Content-Type: application/json

{
  "first_name": "John",
  "last_name": "Doe",
  "email": "john@example.com",
  "job_title": "Developer"
}
```

### Required Fields:
```
✓ first_name (String)
✓ last_name (String)
✓ email (String, must be unique)
✓ job_title (String)
```

### Response (Success):
```json
Status: 201 Created
Content-Type: application/json

{
  "msg": "success",
  "id": "507f1f77bcf86cd799439011"
}
```

### Response (Validation Error):
```json
Status: 400 Bad Request
Content-Type: application/json

{
  "msg": "All fields are required"
}
```

### Response (Duplicate Email):
```json
Status: 500 Internal Server Error

{
  "error": "E11000 duplicate key error"
}
```

### Flow:
```
Client → POST /api/users + Body
      ↓
routes/user.js → handleCreateNewUser
      ↓
Extract: req.body
      ↓
Validate: All fields present?
      ↓
   Valid?
   ↓     ↓
  Yes    No
   ↓     ↓
Create  Return
User    400
   ↓
User.create() → MongoDB
   ↓
Return 201 + new user ID
```

### cURL Example:
```bash
curl -X POST http://localhost:8000/api/users \
  -H "Content-Type: application/json" \
  -d '{
    "first_name": "John",
    "last_name": "Doe",
    "email": "john@example.com",
    "job_title": "Developer"
  }'
```

### JavaScript Fetch Example:
```javascript
fetch('http://localhost:8000/api/users', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    first_name: 'John',
    last_name: 'Doe',
    email: 'john@example.com',
    job_title: 'Developer'
  })
})
.then(response => response.json())
.then(data => console.log(data));
```

---

## 4️⃣ Update User by ID

### Endpoint:
```
PATCH /api/users/:id
```

### Request:
```http
PATCH http://localhost:8000/api/users/507f1f77bcf86cd799439011
Content-Type: application/json
```

⚠️ **Note:** Currently hardcoded to update lastName to 'Changed'. Should be modified to accept req.body.

### Response:
```json
Status: 200 OK
Content-Type: application/json

{
  "status": "Success"
}
```

### Flow:
```
Client → PATCH /api/users/507f1f77bcf86cd799439011
      ↓
routes/user.js → handleUpdateUserById
      ↓
Extract: req.params.id
      ↓
User.findByIdAndUpdate(id, {lastName: 'Changed'})
      ↓
MongoDB updates document
      ↓
Return {status: "Success"}
```

### cURL Example:
```bash
curl -X PATCH http://localhost:8000/api/users/507f1f77bcf86cd799439011
```

### Recommended Improvement:
```javascript
// In controllers/user.js
async function handleUpdateUserById(req, res) {
    const updates = req.body;
    await User.findByIdAndUpdate(req.params.id, updates);
    return res.json({status: "Success"});
}
```

---

## 5️⃣ Delete User by ID

### Endpoint:
```
DELETE /api/users/:id
```

### Request:
```http
DELETE http://localhost:8000/api/users/507f1f77bcf86cd799439011
```

### Response:
```json
Status: 200 OK
Content-Type: application/json

{
  "status": "success"
}
```

### Flow:
```
Client → DELETE /api/users/507f1f77bcf86cd799439011
      ↓
routes/user.js → handleDeleteUserById
      ↓
Extract: req.params.id
      ↓
User.findByIdAndDelete(id)
      ↓
MongoDB removes document
      ↓
Return {status: "success"}
```

### cURL Example:
```bash
curl -X DELETE http://localhost:8000/api/users/507f1f77bcf86cd799439011
```

---

## 🔄 Complete CRUD Flow

```
CREATE (POST)
Client sends user data
      ↓
Validation
      ↓
User.create()
      ↓
New user in DB
      ↓
Return user ID

READ (GET)
Client requests users
      ↓
User.find() or User.findById()
      ↓
Query MongoDB
      ↓
Return user(s)

UPDATE (PATCH)
Client sends user ID + updates
      ↓
User.findByIdAndUpdate()
      ↓
Update MongoDB document
      ↓
Return success

DELETE (DELETE)
Client sends user ID
      ↓
User.findByIdAndDelete()
      ↓
Remove from MongoDB
      ↓
Return success
```

---

## 🧪 Testing with Postman

### Collection Structure:
```
User API
├── Get All Users (GET)
├── Get User by ID (GET)
├── Create User (POST)
├── Update User (PATCH)
└── Delete User (DELETE)
```

### Test Sequence:
```
1. POST /api/users → Create user → Save returned ID
2. GET /api/users → Verify user in list
3. GET /api/users/:id → Get specific user
4. PATCH /api/users/:id → Update user
5. GET /api/users/:id → Verify update
6. DELETE /api/users/:id → Delete user
7. GET /api/users/:id → Verify 404
```

---

## 🐛 Common API Errors

### 400 Bad Request
```json
{
  "msg": "All fields are required"
}

Cause: Missing required fields in POST request
Fix: Include all required fields (first_name, last_name, email, job_title)
```

### 404 Not Found
```json
{
  "error": "user not found"
}

Cause: Invalid user ID or user doesn't exist
Fix: Verify user ID is correct and user exists
```

### 500 Internal Server Error
```
Cause: Database error (duplicate email, connection issue, etc.)
Fix: Check server logs, verify MongoDB connection
```

---

## 📊 Status Codes Reference

```
┌──────────────────────────────────────────────────────┐
│              HTTP STATUS CODES USED                   │
├────────┬─────────────────────────────────────────────┤
│ Code   │ Meaning                                     │
├────────┼─────────────────────────────────────────────┤
│ 200    │ OK - Request successful                     │
│ 201    │ Created - New resource created              │
│ 400    │ Bad Request - Invalid input                 │
│ 404    │ Not Found - Resource doesn't exist          │
│ 500    │ Internal Server Error - Server issue        │
└────────┴─────────────────────────────────────────────┘
```

---

## 🔐 Request Headers

### Required for POST/PATCH:
```
Content-Type: application/json
```

### Example:
```http
POST /api/users HTTP/1.1
Host: localhost:8000
Content-Type: application/json

{
  "first_name": "John",
  ...
}
```

---

## 📝 Field Name Mapping

⚠️ **Important:** Request body uses snake_case, but database uses camelCase

```
Request Body (snake_case) → Database (camelCase)
├── first_name            → firstName
├── last_name             → lastName
├── email                 → email (same)
└── job_title             → jobTitle
```

This mapping happens in `controllers/user.js`:
```javascript
User.create({
  firstName: body.first_name,
  lastName: body.last_name,
  email: body.email,
  jobTitle: body.job_title,
});
```
