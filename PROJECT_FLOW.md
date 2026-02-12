# Backend Project Flow Documentation

## 🎯 Complete Application Flow Overview

```
Client Request
      ↓
[index.js] - Entry Point
      ↓
MongoDB Connection (connection.js)
      ↓
Middleware Layer (middlewares/index.js)
      ↓
Routes (routes/user.js)
      ↓
Controllers (controllers/user.js)
      ↓
Models (models/user.js)
      ↓
MongoDB Database
      ↓
Response to Client
```

---

## 📁 Folder Structure & Responsibilities

```
project-root/
├── index.js              → Application Entry Point
├── connection.js         → Database Connection Handler
├── package.json          → Dependencies & Scripts
├── MOCK_DATA.json        → Sample Data
├── log.txt              → Request Logs
│
├── routes/              → URL Endpoint Definitions
│   └── user.js          → User-related routes
│
├── controllers/         → Business Logic Layer
│   └── user.js          → User operations handlers
│
├── models/              → Database Schema Definitions
│   └── user.js          → User data model
│
└── middlewares/         → Request Processing Layer
    └── index.js         → Logging middleware
```

---

## 🔄 MVC Architecture Flow

```
┌─────────────────────────────────────────────────────────┐
│                    CLIENT REQUEST                        │
│              (GET, POST, PATCH, DELETE)                  │
└────────────────────┬────────────────────────────────────┘
                     ↓
┌─────────────────────────────────────────────────────────┐
│                   ENTRY POINT                            │
│                   index.js                               │
│  • Initializes Express App                              │
│  • Connects to MongoDB                                   │
│  • Registers Middlewares                                 │
│  • Mounts Routes                                         │
└────────────────────┬────────────────────────────────────┘
                     ↓
┌─────────────────────────────────────────────────────────┐
│                  MIDDLEWARE LAYER                        │
│              middlewares/index.js                        │
│  • Logs request details (IP, method, path)              │
│  • Parses request body (JSON, URL-encoded)              │
└────────────────────┬────────────────────────────────────┘
                     ↓
┌─────────────────────────────────────────────────────────┐
│                   ROUTES LAYER                           │
│                routes/user.js                            │
│  • Matches URL patterns                                  │
│  • Maps HTTP methods to controllers                      │
└────────────────────┬────────────────────────────────────┘
                     ↓
┌─────────────────────────────────────────────────────────┐
│                 CONTROLLERS LAYER                        │
│              controllers/user.js                         │
│  • Handles business logic                               │
│  • Validates input data                                  │
│  • Calls Model methods                                   │
│  • Formats responses                                     │
└────────────────────┬────────────────────────────────────┘
                     ↓
┌─────────────────────────────────────────────────────────┐
│                   MODELS LAYER                           │
│                models/user.js                            │
│  • Defines data schema                                   │
│  • Validates data types                                  │
│  • Interacts with MongoDB                                │
└────────────────────┬────────────────────────────────────┘
                     ↓
┌─────────────────────────────────────────────────────────┐
│                  MongoDB DATABASE                        │
│              mongodb://127.0.0.1:27017/kahadb           │
└────────────────────┬────────────────────────────────────┘
                     ↓
┌─────────────────────────────────────────────────────────┐
│                  RESPONSE TO CLIENT                      │
│              (JSON with data or error)                   │
└─────────────────────────────────────────────────────────┘
```

---

## 🚀 Quick Reference: Where to Fix What

| Issue Type | File to Check | What to Look For |
|------------|---------------|------------------|
| Server won't start | `index.js` | Port conflicts, MongoDB connection |
| Database connection fails | `connection.js` | MongoDB URL, network issues |
| Route not found (404) | `routes/user.js` | URL patterns, HTTP methods |
| Wrong data returned | `controllers/user.js` | Business logic, query filters |
| Data validation errors | `models/user.js` | Schema definitions, required fields |
| Request not logged | `middlewares/index.js` | Middleware registration order |

