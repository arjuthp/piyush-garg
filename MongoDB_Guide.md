# MongoDB Complete Guide

## Understanding Key Terms

### What is a Shell?
A **shell** is a command-line interface (CLI) that allows you to interact with your computer or software by typing commands. Think of it as a text-based way to communicate with programs.

Examples:
- **Bash shell**: The Linux terminal you use (what you're using now)
- **MongoDB shell**: A special terminal to talk to MongoDB database

### What is MongoDB?
MongoDB is a **NoSQL database** that stores data in flexible, JSON-like documents instead of traditional tables with rows and columns.

### What is MongoDB Shell?
The **MongoDB shell** is an interactive JavaScript environment that lets you:
- Connect to your MongoDB database server
- Create, read, update, and delete data
- Manage databases and collections
- Run queries and administrative commands

**Two versions available:**
- **`mongosh`** - Modern shell (recommended) with syntax highlighting, better autocomplete, improved error messages
- **`mongo`** - Legacy shell (still works) but older features

### Why Do We Need to Connect?
MongoDB runs as a **background service** (server) on your computer. To interact with it, you need to:
1. Make sure the MongoDB server is running
2. Connect to it using the MongoDB shell (client)
3. Then you can work with your data

Think of it like:
- **MongoDB Server** = A library building (stores all the books/data)
- **MongoDB Shell** = The librarian interface (helps you find and manage books)
- **Connecting** = Walking into the library to access the books

---

## MongoDB Architecture Flow

```
┌─────────────────────────────────────────────────┐
│  Your Application (Python, Node.js, Java, etc.) │
│                                                  │
└────────────────┬────────────────────────────────┘
                 │
                 │ Connects via Driver/Shell
                 │
                 ▼
┌─────────────────────────────────────────────────┐
│         MongoDB Server (mongod process)          │
│              Running on Port 27017               │
│                                                  │
│  ┌──────────────────────────────────────────┐  │
│  │  Database 1                               │  │
│  │    ├── Collection 1 (like a table)       │  │
│  │    │     ├── Document 1 (JSON object)    │  │
│  │    │     ├── Document 2                  │  │
│  │    │     └── Document 3                  │  │
│  │    └── Collection 2                      │  │
│  │                                           │  │
│  │  Database 2                               │  │
│  │    └── Collection 1                      │  │
│  └──────────────────────────────────────────┘  │
│                                                  │
│  Data stored in: /var/lib/mongodb                │
└─────────────────────────────────────────────────┘
```

---

## Installation & Setup Commands

### Check if MongoDB is Installed
```bash
# Check modern shell
mongosh --version

# Check legacy shell
mongo --version

# Check MongoDB server
mongod --version
```

### Service Management
```bash
# Start MongoDB server
sudo systemctl start mongodb

# Stop MongoDB server
sudo systemctl stop mongodb

# Restart MongoDB server
sudo systemctl restart mongodb

# Check MongoDB status
sudo systemctl status mongodb

# Enable MongoDB to start on boot
sudo systemctl enable mongodb

# Disable auto-start on boot
sudo systemctl disable mongodb
```

---

## Connecting to MongoDB

### Method 1: Interactive Shell
```bash
# Connect to local MongoDB (default: localhost:27017)
mongosh                          # Modern shell (recommended)
mongo                            # Legacy shell (still works)

# Connect to specific host and port
mongosh --host localhost --port 27017
mongo --host localhost --port 27017

# Connect to remote MongoDB
mongosh "mongodb://username:password@hostname:27017/database"
mongo "mongodb://username:password@hostname:27017/database"
```

### Method 2: Execute Single Command
```bash
# Run a command without entering shell
mongosh --eval "db.version()"
mongo --eval "db.version()"

# Run multiple commands
mongosh --eval "show dbs; db.version()"
```

### Method 3: Execute Script File
```bash
# Run a JavaScript file with MongoDB commands
mongosh myDatabase script.js
mongo myDatabase script.js
```

---

## MongoDB Shell Basic Commands

### Database Operations
```javascript
// Show all databases
show dbs

// Create or switch to a database
use myDatabase

// Show current database
db

// Delete current database
db.dropDatabase()

// Get database stats
db.stats()
```

### Collection Operations
```javascript
// Show all collections in current database
show collections

// Create a collection
db.createCollection("users")

// Delete a collection
db.users.drop()

// Rename a collection
db.users.renameCollection("customers")
```

---

## CRUD Operations (Create, Read, Update, Delete)

### CREATE - Insert Data
```javascript
// Insert one document
db.users.insertOne({
    name: "John Doe",
    age: 30,
    email: "john@example.com",
    hobbies: ["reading", "gaming"]
})

// Insert multiple documents
db.users.insertMany([
    {name: "Jane Smith", age: 25, email: "jane@example.com"},
    {name: "Bob Johnson", age: 35, email: "bob@example.com"},
    {name: "Alice Brown", age: 28, email: "alice@example.com"}
])
```

### READ - Query Data
```javascript
// Find all documents
db.users.find()

// Find with pretty formatting
db.users.find().pretty()

// Find specific documents
db.users.find({name: "John Doe"})

// Find with conditions
db.users.find({age: {$gt: 25}})  // age greater than 25
db.users.find({age: {$lt: 30}})  // age less than 30
db.users.find({age: {$gte: 25, $lte: 35}})  // between 25 and 35

// Find one document
db.users.findOne({name: "John Doe"})

// Find with specific fields
db.users.find({}, {name: 1, email: 1, _id: 0})  // only show name and email

// Count documents
db.users.countDocuments()
db.users.countDocuments({age: {$gt: 25}})

// Limit results
db.users.find().limit(5)

// Sort results
db.users.find().sort({age: 1})   // ascending
db.users.find().sort({age: -1})  // descending

// Skip and limit (pagination)
db.users.find().skip(10).limit(5)
```

### UPDATE - Modify Data
```javascript
// Update one document
db.users.updateOne(
    {name: "John Doe"},           // filter
    {$set: {age: 31}}              // update
)

// Update multiple documents
db.users.updateMany(
    {age: {$lt: 30}},
    {$set: {status: "young"}}
)

// Replace entire document
db.users.replaceOne(
    {name: "John Doe"},
    {name: "John Doe", age: 32, email: "newemail@example.com"}
)

// Update operators
db.users.updateOne(
    {name: "John Doe"},
    {
        $set: {email: "new@example.com"},    // set field
        $inc: {age: 1},                       // increment by 1
        $push: {hobbies: "cooking"},          // add to array
        $unset: {status: ""}                  // remove field
    }
)
```

### DELETE - Remove Data
```javascript
// Delete one document
db.users.deleteOne({name: "John Doe"})

// Delete multiple documents
db.users.deleteMany({age: {$gt: 40}})

// Delete all documents in collection
db.users.deleteMany({})
```

---

## Advanced Query Operators

### Comparison Operators
```javascript
$eq     // Equal to
$ne     // Not equal to
$gt     // Greater than
$gte    // Greater than or equal to
$lt     // Less than
$lte    // Less than or equal to
$in     // In array
$nin    // Not in array

// Examples
db.users.find({age: {$eq: 30}})
db.users.find({age: {$ne: 30}})
db.users.find({age: {$in: [25, 30, 35]}})
db.users.find({name: {$nin: ["John", "Jane"]}})
```

### Logical Operators
```javascript
// AND
db.users.find({$and: [{age: {$gt: 25}}, {age: {$lt: 35}}]})

// OR
db.users.find({$or: [{age: {$lt: 25}}, {age: {$gt: 35}}]})

// NOT
db.users.find({age: {$not: {$gt: 30}}})

// NOR
db.users.find({$nor: [{age: {$lt: 25}}, {name: "John"}]})
```

### Element Operators
```javascript
// Check if field exists
db.users.find({email: {$exists: true}})

// Check field type
db.users.find({age: {$type: "number"}})
```

### Array Operators
```javascript
// Match array element
db.users.find({hobbies: "reading"})

// Match all elements
db.users.find({hobbies: {$all: ["reading", "gaming"]}})

// Array size
db.users.find({hobbies: {$size: 2}})
```

---

## Indexing (Performance Optimization)

```javascript
// Create index
db.users.createIndex({email: 1})  // 1 = ascending, -1 = descending

// Create compound index
db.users.createIndex({name: 1, age: -1})

// Create unique index
db.users.createIndex({email: 1}, {unique: true})

// Show all indexes
db.users.getIndexes()

// Drop index
db.users.dropIndex("email_1")

// Drop all indexes
db.users.dropIndexes()
```

---

## Aggregation Pipeline

```javascript
// Group and count
db.users.aggregate([
    {$group: {_id: "$age", count: {$sum: 1}}}
])

// Match, group, and sort
db.users.aggregate([
    {$match: {age: {$gte: 25}}},
    {$group: {_id: "$age", total: {$sum: 1}}},
    {$sort: {total: -1}}
])

// Project specific fields
db.users.aggregate([
    {$project: {name: 1, age: 1, _id: 0}}
])
```

---

## Useful Administrative Commands

```javascript
// Show server version
db.version()

// Show server status
db.serverStatus()

// Show current operations
db.currentOp()

// Get collection statistics
db.users.stats()

// Explain query execution
db.users.find({age: 30}).explain("executionStats")

// Exit MongoDB shell
exit
quit()
```

---

## Common Workflow Example

```javascript
// 1. Connect to MongoDB (use mongosh or mongo)
mongosh

// 2. Create/switch to database
use myApp

// 3. Insert some data
db.users.insertMany([
    {name: "Alice", age: 28, role: "developer"},
    {name: "Bob", age: 32, role: "designer"},
    {name: "Charlie", age: 25, role: "developer"}
])

// 4. Query data
db.users.find({role: "developer"})

// 5. Update data
db.users.updateOne(
    {name: "Alice"},
    {$set: {age: 29}}
)

// 6. Delete data
db.users.deleteOne({name: "Charlie"})

// 7. Verify changes
db.users.find()

// 8. Exit
exit
```

---

## MongoDB from Command Line (Without Entering Shell)

```bash
# Check version (modern)
mongosh --eval "db.version()"

# Check version (legacy)
mongo --eval "db.version()"

# List databases
mongosh --eval "show dbs"

# Query data
mongosh myDatabase --eval "db.users.find()"

# Insert data
mongosh myDatabase --eval 'db.users.insertOne({name: "Test", age: 30})'

# Backup database
mongodump --db myDatabase --out /backup/

# Restore database
mongorestore --db myDatabase /backup/myDatabase/

# Export collection to JSON
mongoexport --db myDatabase --collection users --out users.json

# Import collection from JSON
mongoimport --db myDatabase --collection users --file users.json
```

---

## Connection String Format

```
mongodb://[username:password@]host[:port][/database][?options]
```

Examples:
```bash
# Local connection
mongodb://localhost:27017

# With authentication
mongodb://admin:password@localhost:27017/myDatabase

# Remote connection
mongodb://user:pass@192.168.1.100:27017/production

# MongoDB Atlas (cloud)
mongodb+srv://username:password@cluster.mongodb.net/database
```

---

## Tips & Best Practices

1. **Always use indexes** on fields you query frequently
2. **Use projection** to return only needed fields
3. **Limit results** when querying large collections
4. **Use aggregation** for complex data analysis
5. **Backup regularly** using `mongodump`
6. **Monitor performance** with `explain()`
7. **Use unique indexes** for fields like email
8. **Validate data** before insertion in your application

---

## Troubleshooting

### MongoDB won't start
```bash
# Check status
sudo systemctl status mongodb

# Check logs
sudo journalctl -u mongodb -n 50

# Check if port is in use
sudo netstat -tulpn | grep 27017
```

### Can't connect to MongoDB
```bash
# Verify service is running
sudo systemctl status mongodb

# Check if listening on port
sudo ss -tulpn | grep 27017

# Try connecting with verbose output
mongosh --verbose
mongo --verbose
```

### Permission issues
```bash
# Fix data directory permissions
sudo chown -R mongodb:mongodb /var/lib/mongodb
sudo chown -R mongodb:mongodb /var/log/mongodb
```

---

## Quick Reference Card

| Task | Command |
|------|---------|
| Start MongoDB | `sudo systemctl start mongodb` |
| Connect to shell | `mongosh` or `mongo` |
| Show databases | `show dbs` |
| Use database | `use dbName` |
| Show collections | `show collections` |
| Insert document | `db.collection.insertOne({})` |
| Find all | `db.collection.find()` |
| Update document | `db.collection.updateOne({}, {$set: {}})` |
| Delete document | `db.collection.deleteOne({})` |
| Exit shell | `exit` |

---

**Created:** February 10, 2026
**MongoDB Version:** 7.0.14
