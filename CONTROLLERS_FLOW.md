# controllers/user.js - Business Logic Flow

## 📋 File Purpose
Contains all business logic for user operations. Handles data validation, database interactions, and response formatting. This is where the actual work happens.

---

## 🔄 Controller Functions Flow

```
Request from routes/user.js
            ↓
┌───────────────────────────┐
│   Controller Function     │
│   (Business Logic)        │
└───────────┬───────────────┘
            ↓
    ┌───────┴────────┐
    │                │
    ↓                ↓
Validate Input   Extract Data
    │                │
    └───────┬────────┘
            ↓
┌───────────────────────────┐
│   Call Model Methods      │
│   (Database Operations)   │
└───────────┬───────────────┘
            ↓
┌───────────────────────────┐
│   Format Response         │
│   (JSON)                  │
└───────────┬───────────────┘
            ↓
    Return to Client
```

---

## 📚 Function Breakdown

### 1️⃣ handleGetAllUsers()
```
Purpose: Fetch all users from database
Route: GET /api/users
        ↓
┌─────────────────────────────────────┐
│ async handleGetAllUsers(req, res)   │
├─────────────────────────────────────┤
│ 1. Call: User.find({})              │
│    → Mongoose query to get all      │
│    → Returns: Array of user objects │
│                                     │
│ 2. Return: res.json(allDbUsers)     │
│    → Status: 200 (implicit)         │
│    → Body: JSON array               │
└─────────────────────────────────────┘
        ↓
Response: [
  { _id: "...", firstName: "John", ... },
  { _id: "...", firstName: "Jane", ... }
]
```

**Flow Diagram:**
```
Client Request
      ↓
routes/user.js (GET /)
      ↓
handleGetAllUsers()
      ↓
User.find({}) → MongoDB
      ↓
allDbUsers ← All records
      ↓
res.json(allDbUsers)
      ↓
Client receives JSON array
```

---

### 2️⃣ handleGetAllUserById()
```
Purpose: Fetch single user by ID
Route: GET /api/users/:id
        ↓
┌─────────────────────────────────────┐
│ async handleGetAllUserById(req,res) │
├─────────────────────────────────────┤
│ 1. Extract: req.params.id           │
│    → ID from URL parameter          │
│                                     │
│ 2. Call: User.findById(id)          │
│    → Mongoose query by _id          │
│                                     │
│ 3. Check: if (!user)                │
│    → Return 404 if not found        │
│                                     │
│ 4. Return: res.json(user)           │
│    → Status: 200                    │
│    → Body: Single user object       │
└─────────────────────────────────────┘
```

**Flow Diagram:**
```
GET /api/users/507f1f77bcf86cd799439011
      ↓
Extract: req.params.id
      ↓
User.findById(id) → MongoDB
      ↓
   Found?
   ↓     ↓
  Yes    No
   ↓     ↓
Return  Return 404
user    error
```

---

### 3️⃣ handleCreateNewUser()
```
Purpose: Create new user in database
Route: POST /api/users
        ↓
┌─────────────────────────────────────┐
│ async handleCreateNewUser(req, res) │
├─────────────────────────────────────┤
│ 1. Extract: req.body                │
│    → first_name, last_name, etc.    │
│                                     │
│ 2. Validate: Check all fields       │
│    if (!body || !first_name...)     │
│    → Return 400 if missing          │
│                                     │
│ 3. Call: User.create({...})         │
│    → Creates document in MongoDB    │
│    → Returns: Created user object   │
│                                     │
│ 4. Return: res.status(201).json()   │
│    → Status: 201 (Created)          │
│    → Body: {msg, id}                │
└─────────────────────────────────────┘
```

**Flow Diagram:**
```
POST /api/users
Body: {
  first_name: "John",
  last_name: "Doe",
  email: "john@example.com",
  job_title: "Developer"
}
      ↓
Extract req.body
      ↓
Validate all fields
      ↓
   Valid?
   ↓     ↓
  Yes    No
   ↓     ↓
Create  Return 400
User    error
   ↓
User.create() → MongoDB
   ↓
Return 201 + new user ID
```

---

### 4️⃣ handleUpdateUserById()
```
Purpose: Update existing user
Route: PATCH /api/users/:id
        ↓
┌─────────────────────────────────────┐
│ async handleUpdateUserById(req,res) │
├─────────────────────────────────────┤
│ 1. Extract: req.params.id           │
│                                     │
│ 2. Call: User.findByIdAndUpdate()   │
│    → Updates: {lastName: 'Changed'} │
│    → Note: Hardcoded update!        │
│                                     │
│ 3. Return: res.json({status})       │
│    → Status: 200                    │
└─────────────────────────────────────┘
```

**Flow Diagram:**
```
PATCH /api/users/507f1f77bcf86cd799439011
      ↓
Extract: req.params.id
      ↓
User.findByIdAndUpdate(id, {lastName: 'Changed'})
      ↓
MongoDB updates document
      ↓
Return {status: "Success"}
```

⚠️ **Note:** Currently hardcoded to update lastName. Should use req.body for dynamic updates.

---

### 5️⃣ handleDeleteUserById()
```
Purpose: Delete user from database
Route: DELETE /api/users/:id
        ↓
┌─────────────────────────────────────┐
│ async handleDeleteUserById(req,res) │
├─────────────────────────────────────┤
│ 1. Extract: req.params.id           │
│                                     │
│ 2. Call: User.findByIdAndDelete()   │
│    → Removes document from MongoDB  │
│                                     │
│ 3. Return: res.json({status})       │
│    → Status: 200                    │
└─────────────────────────────────────┘
```

**Flow Diagram:**
```
DELETE /api/users/507f1f77bcf86cd799439011
      ↓
Extract: req.params.id
      ↓
User.findByIdAndDelete(id) → MongoDB
      ↓
Document removed
      ↓
Return {status: "success"}
```

---

## 🔗 Dependencies & Connections

### Imports FROM:
```javascript
models/user.js → User model (Mongoose)
```

### Exports TO:
```javascript
routes/user.js → All 5 handler functions
```

### Uses FROM Request:
```javascript
req.params.id  → URL parameter (from routes)
req.body       → Request body (from middleware)
```

---

## 📊 Complete Function Map

```
┌──────────────────────────────────────────────────────────────┐
│                  CONTROLLER FUNCTIONS                         │
├────────────────────────┬─────────────┬──────────────────────┤
│ Function               │ Model Method│ Response             │
├────────────────────────┼─────────────┼──────────────────────┤
│ handleGetAllUsers      │ find({})    │ 200 + users array    │
├────────────────────────┼─────────────┼──────────────────────┤
│ handleGetAllUserById   │ findById()  │ 200 + user object    │
│                        │             │ 404 if not found     │
├────────────────────────┼─────────────┼──────────────────────┤
│ handleCreateNewUser    │ create()    │ 201 + new user ID    │
│                        │             │ 400 if invalid       │
├────────────────────────┼─────────────┼──────────────────────┤
│ handleUpdateUserById   │ findByIdAnd │ 200 + success msg    │
│                        │ Update()    │                      │
├────────────────────────┼─────────────┼──────────────────────┤
│ handleDeleteUserById   │ findByIdAnd │ 200 + success msg    │
│                        │ Delete()    │                      │
└────────────────────────┴─────────────┴──────────────────────┘
```

---

## 🐛 Common Issues & Solutions

### Issue 1: Validation Error
```
Error: All fields are required
Location: handleCreateNewUser()
Check:
1. Request body contains all fields
2. Field names match (first_name not firstName)
3. Content-Type: application/json header set
```

### Issue 2: User Not Found
```
Error: 404 user not found
Location: handleGetAllUserById()
Check:
1. ID format is valid MongoDB ObjectId
2. User exists in database
3. Database connection is active
```

### Issue 3: Update Not Working
```
Problem: PATCH doesn't update expected fields
Location: handleUpdateUserById()
Issue: Hardcoded {lastName: 'Changed'}
Fix: Change to use req.body:
  User.findByIdAndUpdate(req.params.id, req.body)
```

---

## 🔧 Request/Response Examples

### Example 1: Create User
```javascript
// Request
POST /api/users
Content-Type: application/json

{
  "first_name": "John",
  "last_name": "Doe",
  "email": "john@example.com",
  "job_title": "Developer"
}

// Response
Status: 201 Created
{
  "msg": "success",
  "id": "507f1f77bcf86cd799439011"
}
```

### Example 2: Get All Users
```javascript
// Request
GET /api/users

// Response
Status: 200 OK
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "jobTitle": "Developer",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
]
```

---

## 📝 What This File Controls

✅ Business logic
✅ Input validation
✅ Database operations (via Model)
✅ Response formatting
✅ Error handling
✅ Status codes

❌ Does NOT handle:
- URL routing (see routes/)
- Data schema (see models/)
- Request parsing (see middlewares/)

---

## 🎯 Data Flow Summary

```
req.params.id  ←─── From URL
req.body       ←─── From client request
      ↓
[Controller validates & processes]
      ↓
User.method()  ───→ To MongoDB
      ↓
result         ←─── From MongoDB
      ↓
res.json()     ───→ To client
```
