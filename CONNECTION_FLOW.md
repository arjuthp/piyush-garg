# connection.js - Database Connection Flow

## 📋 File Purpose
Handles MongoDB database connection using Mongoose. Provides a reusable connection function that can be called from anywhere in the application.

---

## 🔄 Connection Flow

```
Application Start (index.js)
      ↓
Calls: connectMongoDb(url)
      ↓
┌─────────────────────────────────────┐
│  connection.js                      │
│  async function connectMongoDb()    │
└──────────────┬──────────────────────┘
               ↓
┌─────────────────────────────────────┐
│  mongoose.connect(url)              │
│  → Attempts connection to MongoDB   │
└──────────────┬──────────────────────┘
               ↓
        Connection Status?
        ↓              ↓
    Success         Failure
        ↓              ↓
    Returns         Throws
    Promise         Error
        ↓              ↓
    Connected       Handle
    to DB           Error
```

---

## 🔍 Function Breakdown

### connectMongoDb Function:
```javascript
async function connectMongoDb(url) {
   return mongoose.connect(url);
}
```

### Flow Diagram:
```
┌─────────────────────────────────────────────────────┐
│  connectMongoDb(url)                                │
├─────────────────────────────────────────────────────┤
│  Input: MongoDB connection URL                      │
│  Example: "mongodb://127.0.0.1:27017/kahadb"       │
└──────────────────┬──────────────────────────────────┘
                   ↓
┌─────────────────────────────────────────────────────┐
│  mongoose.connect(url)                              │
│  • Establishes connection to MongoDB               │
│  • Returns Promise                                  │
│  • Handles connection pooling                       │
│  • Manages reconnection logic                       │
└──────────────────┬──────────────────────────────────┘
                   ↓
┌─────────────────────────────────────────────────────┐
│  Promise Resolution                                 │
│  • Success: Connection established                  │
│  • Failure: Connection error thrown                 │
└──────────────────┬──────────────────────────────────┘
                   ↓
        Return to caller (index.js)
```

---

## 🔗 Connection URL Breakdown

```
mongodb://127.0.0.1:27017/kahadb
    ↓         ↓        ↓      ↓
Protocol   Host     Port   Database
```

### Components:
```
┌─────────────────────────────────────────────────────┐
│              CONNECTION URL PARTS                    │
├──────────────┬──────────────────────────────────────┤
│ Component    │ Description                          │
├──────────────┼──────────────────────────────────────┤
│ mongodb://   │ Protocol (MongoDB connection)        │
├──────────────┼──────────────────────────────────────┤
│ 127.0.0.1    │ Host (localhost IP)                  │
│              │ Could also be: "localhost"           │
├──────────────┼──────────────────────────────────────┤
│ 27017        │ Port (default MongoDB port)          │
├──────────────┼──────────────────────────────────────┤
│ kahadb       │ Database name                        │
│              │ Created automatically if not exists  │
└──────────────┴──────────────────────────────────────┘
```

---

## 🔄 Usage in Application

### In index.js:
```javascript
const {connectMongoDb} = require('./connection')

connectMongoDb('mongodb://127.0.0.1:27017/kahadb')
  .then(() => console.log("MongoDB connected!"))
  .catch(err => console.error("Connection failed:", err));
```

### Flow:
```
index.js starts
      ↓
Import connectMongoDb
      ↓
Call connectMongoDb(url)
      ↓
┌─────────────────────────────┐
│  connection.js executes     │
│  mongoose.connect()         │
└──────────┬──────────────────┘
           ↓
    MongoDB Server
    (localhost:27017)
           ↓
    Connection Result
           ↓
    ┌──────┴──────┐
    ↓             ↓
Success         Error
    ↓             ↓
.then()       .catch()
executes      executes
    ↓             ↓
"MongoDB      "Connection
connected!"   failed: ..."
```

---

## 🔗 Dependencies & Connections

### Imports FROM:
```javascript
mongoose → MongoDB ODM (Object Data Modeling)
```

### Exports TO:
```javascript
index.js → connectMongoDb function
```

### Connects TO:
```javascript
MongoDB Server → localhost:27017
Database → kahadb
```

---

## 📊 Connection States

```
┌─────────────────────────────────────────────────────┐
│           MONGOOSE CONNECTION STATES                 │
├──────────────────┬──────────────────────────────────┤
│ State            │ Description                      │
├──────────────────┼──────────────────────────────────┤
│ 0 - Disconnected │ No connection to MongoDB         │
├──────────────────┼──────────────────────────────────┤
│ 1 - Connected    │ Successfully connected           │
├──────────────────┼──────────────────────────────────┤
│ 2 - Connecting   │ Connection in progress           │
├──────────────────┼──────────────────────────────────┤
│ 3 - Disconnecting│ Disconnection in progress        │
└──────────────────┴──────────────────────────────────┘

Check state: mongoose.connection.readyState
```

---

## 🐛 Common Issues & Solutions

### Issue 1: Connection Refused
```
Error: connect ECONNREFUSED 127.0.0.1:27017

Cause: MongoDB server not running
Solution: Start MongoDB service

Linux:
sudo systemctl start mongod
sudo systemctl status mongod

macOS:
brew services start mongodb-community

Windows:
net start MongoDB
```

### Issue 2: Authentication Failed
```
Error: Authentication failed

Cause: Wrong credentials or auth required
Solution: Add credentials to URL

mongodb://username:password@127.0.0.1:27017/kahadb
```

### Issue 3: Database Not Found
```
Note: This is NOT an error!

MongoDB creates database automatically when:
1. Connection is made
2. First document is inserted

Empty databases won't show in 'show dbs' until data is added.
```

### Issue 4: Connection Timeout
```
Error: Server selection timed out after 30000 ms

Cause: 
1. MongoDB not running
2. Wrong host/port
3. Firewall blocking connection

Solution:
1. Verify MongoDB is running
2. Check connection URL
3. Test connection: mongo --host 127.0.0.1 --port 27017
```

---

## 📝 What This File Controls

✅ Database connection establishment
✅ Connection URL handling
✅ Promise-based connection
✅ Mongoose configuration

❌ Does NOT handle:
- Data models (see models/)
- Database queries (see controllers/)
- Schema definitions (see models/)
- Connection error handling (handled in index.js)

---

## 🔧 Connection Options (Advanced)

### Basic Connection (Current):
```javascript
mongoose.connect(url);
```

### With Options:
```javascript
mongoose.connect(url, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
  serverSelectionTimeoutMS: 5000,
  socketTimeoutMS: 45000,
});
```

### Connection Options Explained:
```
┌─────────────────────────────────────────────────────┐
│              CONNECTION OPTIONS                      │
├──────────────────────────┬──────────────────────────┤
│ Option                   │ Purpose                  │
├──────────────────────────┼──────────────────────────┤
│ useNewUrlParser          │ Use new URL parser       │
├──────────────────────────┼──────────────────────────┤
│ useUnifiedTopology       │ Use new topology engine  │
├──────────────────────────┼──────────────────────────┤
│ serverSelectionTimeoutMS │ Timeout for server select│
├──────────────────────────┼──────────────────────────┤
│ socketTimeoutMS          │ Socket timeout           │
└──────────────────────────┴──────────────────────────┘
```

---

## 🎯 Connection Lifecycle

```
Application Start
      ↓
┌─────────────────────────────┐
│  connectMongoDb() called    │
└──────────┬──────────────────┘
           ↓
┌─────────────────────────────┐
│  State: Connecting (2)      │
│  Attempting connection...   │
└──────────┬──────────────────┘
           ↓
    Connection Result
           ↓
    ┌──────┴──────┐
    ↓             ↓
Success         Failure
    ↓             ↓
┌─────────┐   ┌─────────┐
│ State:  │   │ State:  │
│Connected│   │Disconn- │
│   (1)   │   │ected(0) │
└────┬────┘   └────┬────┘
     ↓             ↓
Application    Application
  Runs         Crashes/
 Normally       Retries
     ↓
┌─────────────────────────────┐
│  Connection maintained      │
│  • Auto-reconnect enabled   │
│  • Connection pooling       │
│  • Heartbeat monitoring     │
└─────────────────────────────┘
```

---

## 🔍 Testing Connection

### Method 1: Check in Code
```javascript
connectMongoDb('mongodb://127.0.0.1:27017/kahadb')
  .then(() => {
    console.log("✓ MongoDB connected!");
    console.log("State:", mongoose.connection.readyState); // Should be 1
  })
  .catch(err => {
    console.error("✗ Connection failed:", err.message);
  });
```

### Method 2: MongoDB Shell
```bash
# Connect to MongoDB
mongo mongodb://127.0.0.1:27017/kahadb

# Check databases
show dbs

# Check current database
db

# Check collections
show collections
```

### Method 3: Mongoose Events
```javascript
mongoose.connection.on('connected', () => {
  console.log('Mongoose connected to MongoDB');
});

mongoose.connection.on('error', (err) => {
  console.error('Mongoose connection error:', err);
});

mongoose.connection.on('disconnected', () => {
  console.log('Mongoose disconnected');
});
```

---

## 📚 Complete Connection Example

```javascript
// connection.js
const mongoose = require("mongoose");

async function connectMongoDb(url) {
  try {
    await mongoose.connect(url);
    console.log("✓ Database connected successfully");
    console.log("Database:", mongoose.connection.name);
    console.log("Host:", mongoose.connection.host);
    console.log("Port:", mongoose.connection.port);
  } catch (error) {
    console.error("✗ Database connection failed:", error.message);
    throw error;
  }
}

module.exports = { connectMongoDb };
```

---

## 🌐 Environment-Based Connections

### Development vs Production:
```javascript
const DB_URL = process.env.NODE_ENV === 'production'
  ? process.env.MONGODB_PROD_URL
  : 'mongodb://127.0.0.1:27017/kahadb';

connectMongoDb(DB_URL);
```

### Using .env file:
```
# .env
MONGODB_URL=mongodb://127.0.0.1:27017/kahadb
```

```javascript
require('dotenv').config();
connectMongoDb(process.env.MONGODB_URL);
```
