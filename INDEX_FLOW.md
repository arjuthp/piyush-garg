# index.js - Application Entry Point Flow

## 📋 File Purpose
Main entry point that initializes the Express server, connects to MongoDB, registers middlewares, and sets up routes.

---

## 🔄 Execution Flow

```
START: node index.js
      ↓
┌─────────────────────────────────────┐
│ 1. Import Dependencies              │
│    • express                        │
│    • connectMongoDb (connection.js) │
│    • logReqRes (middlewares)        │
│    • userRouter (routes/user)       │
└──────────────┬──────────────────────┘
               ↓
┌─────────────────────────────────────┐
│ 2. Initialize Express App           │
│    const app = express()            │
│    const PORT = 8000                │
└──────────────┬──────────────────────┘
               ↓
┌─────────────────────────────────────┐
│ 3. Connect to MongoDB               │
│    connectMongoDb(                  │
│      'mongodb://127.0.0.1:27017/    │
│       kahadb'                       │
│    )                                │
│    ✓ Connection established         │
└──────────────┬──────────────────────┘
               ↓
┌─────────────────────────────────────┐
│ 4. Register Middlewares (in order)  │
│    ① express.urlencoded()           │
│       → Parses form data            │
│    ② logReqRes('log.txt')           │
│       → Logs all requests           │
│    ③ express.json()                 │
│       → Parses JSON body            │
└──────────────┬──────────────────────┘
               ↓
┌─────────────────────────────────────┐
│ 5. Mount Routes                     │
│    app.use("/api/users", userRouter)│
│    → All /api/users/* requests      │
│       go to routes/user.js          │
└──────────────┬──────────────────────┘
               ↓
┌─────────────────────────────────────┐
│ 6. Start Server                     │
│    app.listen(8000)                 │
│    ✓ Server running on port 8000    │
└─────────────────────────────────────┘
      ↓
Server Ready: http://localhost:8000
```

---

## 🔗 Dependencies & Connections

### Imports FROM:
```javascript
connection.js        → connectMongoDb()
middlewares/index.js → logReqRes()
routes/user.js       → userRouter
```

### Exports TO:
```
None (Entry point - doesn't export)
```

---

## 🌐 Request Flow Example

```
Client sends: GET http://localhost:8000/api/users
                              ↓
                    [index.js receives]
                              ↓
                    Middleware Chain:
                    ① urlencoded parser
                    ② logReqRes → writes to log.txt
                    ③ json parser
                              ↓
                    Route Matching:
                    "/api/users" → userRouter
                              ↓
                    [Forwarded to routes/user.js]
```

---

## ⚙️ Configuration Details

| Setting | Value | Purpose |
|---------|-------|---------|
| Port | 8000 | Server listening port |
| MongoDB URL | mongodb://127.0.0.1:27017/kahadb | Database connection |
| Base Route | /api/users | User API endpoint prefix |
| Log File | log.txt | Request logging destination |

---

## 🐛 Common Issues & Solutions

### Issue 1: Server won't start
```
Error: Port 8000 already in use
Solution: Kill existing process or change PORT value
Command: lsof -ti:8000 | xargs kill -9
```

### Issue 2: MongoDB connection failed
```
Error: connect ECONNREFUSED 127.0.0.1:27017
Solution: Start MongoDB service
Command: sudo systemctl start mongod
```

### Issue 3: Routes not working
```
Error: Cannot GET /api/users
Check: 
1. Is userRouter properly imported?
2. Is route mounted correctly?
3. Check routes/user.js for route definitions
```

---

## 🔧 Middleware Order (IMPORTANT!)

```
Request arrives
    ↓
express.urlencoded()  ← Must be BEFORE routes
    ↓
logReqRes()          ← Logs before processing
    ↓
express.json()       ← Parses JSON body
    ↓
Route handlers       ← Your business logic
```

⚠️ **Order matters!** Body parsers must come before routes.

---

## 📝 What This File Controls

✅ Server initialization
✅ Database connection
✅ Middleware registration
✅ Route mounting
✅ Server startup

❌ Does NOT handle:
- Individual route logic (see routes/)
- Business logic (see controllers/)
- Data models (see models/)
