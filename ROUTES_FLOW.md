# routes/user.js - URL Routing Flow

## 📋 File Purpose
Defines URL endpoints and maps HTTP methods to controller functions. Acts as the traffic controller between incoming requests and business logic.

---

## 🔄 Request Routing Flow

```
Request: GET /api/users/123
              ↓
    [index.js forwards to userRouter]
              ↓
┌──────────────────────────────────────┐
│     routes/user.js                   │
│     Pattern Matching                 │
└──────────────┬───────────────────────┘
               ↓
        Does URL match?
               ↓
    ┌──────────┴──────────┐
    │                     │
    ↓                     ↓
"/" route            "/:id" route
(base path)          (with parameter)
    │                     │
    ↓                     ↓
Check HTTP Method    Check HTTP Method
    │                     │
    ↓                     ↓
[Controller Function Called]
```

---

## 🛣️ Route Definitions

### Route 1: Base Path `/`
```
URL: /api/users/
         ↓
┌─────────────────────────────────────────┐
│  HTTP Method → Controller Function      │
├─────────────────────────────────────────┤
│  GET         → handleGetAllUsers        │
│              Returns: All users array   │
│                                         │
│  POST        → handleCreateNewUser      │
│              Creates: New user record   │
└─────────────────────────────────────────┘
```

### Route 2: ID Parameter Path `/:id`
```
URL: /api/users/123
         ↓
┌─────────────────────────────────────────┐
│  HTTP Method → Controller Function      │
├─────────────────────────────────────────┤
│  GET         → handleGetAllUserById     │
│              Returns: Single user       │
│                                         │
│  PATCH       → handleUpdateUserById     │
│              Updates: User fields       │
│                                         │
│  DELETE      → handleDeleteUserById     │
│              Deletes: User record       │
└─────────────────────────────────────────┘
```

---

## 📊 Complete Route Map

```
┌─────────────────────────────────────────────────────────────┐
│                    ROUTE MAPPING TABLE                       │
├──────────────────┬──────────┬──────────────────────────────┤
│ Endpoint         │ Method   │ Controller Function          │
├──────────────────┼──────────┼──────────────────────────────┤
│ /api/users       │ GET      │ handleGetAllUsers            │
│                  │          │ → Fetch all users            │
├──────────────────┼──────────┼──────────────────────────────┤
│ /api/users       │ POST     │ handleCreateNewUser          │
│                  │          │ → Create new user            │
├──────────────────┼──────────┼──────────────────────────────┤
│ /api/users/:id   │ GET      │ handleGetAllUserById         │
│                  │          │ → Fetch single user          │
├──────────────────┼──────────┼──────────────────────────────┤
│ /api/users/:id   │ PATCH    │ handleUpdateUserById         │
│                  │          │ → Update user                │
├──────────────────┼──────────┼──────────────────────────────┤
│ /api/users/:id   │ DELETE   │ handleDeleteUserById         │
│                  │          │ → Delete user                │
└──────────────────┴──────────┴──────────────────────────────┘
```

---

## 🔗 Dependencies & Connections

### Imports FROM:
```javascript
express                  → Router functionality
controllers/user.js      → All handler functions
```

### Exports TO:
```javascript
index.js                 → Mounted as userRouter
```

---

## 📝 Request Flow Examples

### Example 1: Get All Users
```
Client Request:
GET http://localhost:8000/api/users
        ↓
index.js → routes/user.js
        ↓
Match: router.route('/')
        ↓
Method: GET
        ↓
Call: handleGetAllUsers()
        ↓
[Goes to controllers/user.js]
```

### Example 2: Create New User
```
Client Request:
POST http://localhost:8000/api/users
Body: {
  "first_name": "John",
  "last_name": "Doe",
  "email": "john@example.com",
  "job_title": "Developer"
}
        ↓
index.js → routes/user.js
        ↓
Match: router.route('/')
        ↓
Method: POST
        ↓
Call: handleCreateNewUser(req, res)
        ↓
[Goes to controllers/user.js]
```

### Example 3: Update User
```
Client Request:
PATCH http://localhost:8000/api/users/507f1f77bcf86cd799439011
        ↓
index.js → routes/user.js
        ↓
Match: router.route('/:id')
        ↓
Extract: req.params.id = "507f1f77bcf86cd799439011"
        ↓
Method: PATCH
        ↓
Call: handleUpdateUserById(req, res)
        ↓
[Goes to controllers/user.js]
```

---

## 🎯 Route Parameters

### URL Parameter Extraction
```javascript
URL: /api/users/123
                 ↓
Route Pattern: /:id
                 ↓
Extracted: req.params.id = "123"
                 ↓
Available in controller as: req.params.id
```

---

## 🐛 Common Issues & Solutions

### Issue 1: 404 Not Found
```
Problem: GET /api/users/123 returns 404
Check:
1. Is route pattern correct? (/:id)
2. Is HTTP method defined? (GET)
3. Is controller function imported?
```

### Issue 2: Wrong Controller Called
```
Problem: POST /api/users calls wrong function
Check:
1. Route method mapping (.post vs .get)
2. Controller function name in import
3. Function passed to route handler
```

### Issue 3: Cannot Read req.params.id
```
Problem: req.params.id is undefined
Check:
1. URL includes ID: /api/users/123 ✓
2. Route has :id parameter: /:id ✓
3. Not using base route / by mistake
```

---

## 🔧 How to Add New Routes

### Step 1: Import controller function
```javascript
const { newFunction } = require('../controllers/user');
```

### Step 2: Add route
```javascript
router.route('/new-endpoint')
  .get(newFunction);
```

### Step 3: Test
```bash
curl http://localhost:8000/api/users/new-endpoint
```

---

## 📝 What This File Controls

✅ URL pattern matching
✅ HTTP method routing
✅ Parameter extraction (req.params)
✅ Controller function mapping

❌ Does NOT handle:
- Business logic (see controllers/)
- Data validation (see controllers/)
- Database operations (see models/)
- Response formatting (see controllers/)

---

## 🎨 Router Pattern Explained

```javascript
router.route('/')           // Define path
  .get(handlerFunc1)        // GET method
  .post(handlerFunc2);      // POST method

// Equivalent to:
router.get('/', handlerFunc1);
router.post('/', handlerFunc2);
```

This chaining pattern keeps related routes together and reduces code duplication.
