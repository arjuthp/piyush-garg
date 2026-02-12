# models/user.js - Data Model Flow

## 📋 File Purpose
Defines the database schema and data structure for User documents. Acts as the interface between your application and MongoDB database.

---

## 🔄 Model Architecture Flow

```
Controller calls User.method()
            ↓
┌───────────────────────────┐
│   Mongoose Model (User)   │
│   models/user.js          │
└───────────┬───────────────┘
            ↓
┌───────────────────────────┐
│   Schema Validation       │
│   (userSchema)            │
│   • Check data types      │
│   • Check required fields │
│   • Check unique fields   │
└───────────┬───────────────┘
            ↓
    Valid Data?
    ↓         ↓
   Yes        No
    ↓         ↓
Execute    Throw
Query      Error
    ↓
┌───────────────────────────┐
│   MongoDB Database        │
│   Collection: users       │
└───────────┬───────────────┘
            ↓
    Return Result
```

---

## 📐 Schema Definition

```javascript
userSchema = {
  firstName: String (required),
  lastName: String (optional),
  email: String (required, unique),
  jobTitle: String (optional),
  gender: String (optional),
  timestamps: true (auto-generated)
}
```

### Visual Schema Structure:
```
┌─────────────────────────────────────────────────────────┐
│                    USER DOCUMENT                         │
├──────────────┬──────────┬──────────┬───────────────────┤
│ Field        │ Type     │ Required │ Constraints       │
├──────────────┼──────────┼──────────┼───────────────────┤
│ _id          │ ObjectId │ Auto     │ Auto-generated    │
├──────────────┼──────────┼──────────┼───────────────────┤
│ firstName    │ String   │ Yes ✓    │ Must be provided  │
├──────────────┼──────────┼──────────┼───────────────────┤
│ lastName     │ String   │ No       │ Optional          │
├──────────────┼──────────┼──────────┼───────────────────┤
│ email        │ String   │ Yes ✓    │ Must be unique    │
├──────────────┼──────────┼──────────┼───────────────────┤
│ jobTitle     │ String   │ No       │ Optional          │
├──────────────┼──────────┼──────────┼───────────────────┤
│ gender       │ String   │ No       │ Optional          │
├──────────────┼──────────┼──────────┼───────────────────┤
│ createdAt    │ Date     │ Auto     │ Timestamp enabled │
├──────────────┼──────────┼──────────┼───────────────────┤
│ updatedAt    │ Date     │ Auto     │ Timestamp enabled │
└──────────────┴──────────┴──────────┴───────────────────┘
```

---

## 🔍 Field Details

### 1. firstName
```
Type: String
Required: Yes ✓
Validation: Must be provided
Example: "John"

Flow:
User.create({ firstName: "John" })
      ↓
Schema checks: ✓ String type
               ✓ Value provided
      ↓
Saved to MongoDB
```

### 2. lastName
```
Type: String
Required: No
Validation: None
Example: "Doe"

Flow:
User.create({ lastName: "Doe" })
      ↓
Schema checks: ✓ String type (if provided)
      ↓
Saved to MongoDB (can be empty)
```

### 3. email
```
Type: String
Required: Yes ✓
Unique: Yes ✓
Validation: Must be provided and unique
Example: "john@example.com"

Flow:
User.create({ email: "john@example.com" })
      ↓
Schema checks: ✓ String type
               ✓ Value provided
               ✓ Not already in database
      ↓
Saved to MongoDB

If duplicate:
      ↓
Error: E11000 duplicate key error
```

### 4. jobTitle
```
Type: String
Required: No
Validation: None
Example: "Developer"
```

### 5. gender
```
Type: String
Required: No
Validation: None
Example: "Male" / "Female"
```

### 6. Timestamps (Auto-generated)
```
createdAt: Date (when document created)
updatedAt: Date (when document last modified)

Automatically managed by Mongoose
```

---

## 🔗 Model Methods Used

### From controllers/user.js:

```
┌────────────────────────────────────────────────────────┐
│              MONGOOSE MODEL METHODS                     │
├──────────────────────┬─────────────────────────────────┤
│ Method               │ Purpose                         │
├──────────────────────┼─────────────────────────────────┤
│ User.find({})        │ Get all documents               │
│                      │ Returns: Array of users         │
├──────────────────────┼─────────────────────────────────┤
│ User.findById(id)    │ Get one document by _id         │
│                      │ Returns: Single user or null    │
├──────────────────────┼─────────────────────────────────┤
│ User.create(data)    │ Create new document             │
│                      │ Returns: Created user           │
├──────────────────────┼─────────────────────────────────┤
│ User.findByIdAnd     │ Update document by _id          │
│ Update(id, data)     │ Returns: Updated user           │
├──────────────────────┼─────────────────────────────────┤
│ User.findByIdAnd     │ Delete document by _id          │
│ Delete(id)           │ Returns: Deleted user           │
└──────────────────────┴─────────────────────────────────┘
```

---

## 📊 Data Validation Flow

### Example: Creating a User

```
Controller calls:
User.create({
  firstName: "John",
  lastName: "Doe",
  email: "john@example.com",
  jobTitle: "Developer"
})
      ↓
┌─────────────────────────────────┐
│  Schema Validation Checks       │
├─────────────────────────────────┤
│ ✓ firstName: String? Yes        │
│ ✓ firstName: Provided? Yes      │
│ ✓ email: String? Yes            │
│ ✓ email: Provided? Yes          │
│ ✓ email: Unique? Checking...    │
└──────────────┬──────────────────┘
               ↓
        All Valid?
        ↓         ↓
       Yes        No
        ↓         ↓
    Insert     Throw
    to DB      Error
        ↓
┌─────────────────────────────────┐
│  MongoDB Collection: users      │
│  {                              │
│    _id: ObjectId("..."),        │
│    firstName: "John",           │
│    lastName: "Doe",             │
│    email: "john@example.com",   │
│    jobTitle: "Developer",       │
│    createdAt: ISODate("..."),   │
│    updatedAt: ISODate("...")    │
│  }                              │
└─────────────────────────────────┘
```

---

## 🔗 Dependencies & Connections

### Imports FROM:
```javascript
mongoose → Schema, model functionality
```

### Exports TO:
```javascript
controllers/user.js → User model
```

### Connects TO:
```javascript
MongoDB Database → Collection: "users"
```

---

## 🗄️ Database Collection

```
MongoDB Database: kahadb
      ↓
Collection Name: "users"
      ↓
Documents: User objects following userSchema
```

**Collection Naming:**
```javascript
mongoose.model('user', userSchema)
                ↓
MongoDB creates collection: "users" (pluralized)
```

---

## 🐛 Common Issues & Solutions

### Issue 1: Required Field Missing
```
Error: User validation failed: firstName: Path `firstName` is required.

Cause: Trying to create user without firstName
Solution: Ensure all required fields are provided
  • firstName ✓
  • email ✓
```

### Issue 2: Duplicate Email
```
Error: E11000 duplicate key error collection: kahadb.users index: email_1

Cause: Email already exists in database
Solution: Use unique email or update existing user
```

### Issue 3: Invalid Data Type
```
Error: Cast to String failed for value...

Cause: Providing wrong data type (e.g., number for string field)
Solution: Ensure data types match schema:
  firstName: "John" ✓ (not 123)
  email: "john@example.com" ✓ (not null)
```

### Issue 4: Cannot Find User
```
Result: null from User.findById()

Cause: Invalid ObjectId or user doesn't exist
Solution: 
1. Check ID format: Must be 24 hex characters
2. Verify user exists in database
```

---

## 📝 What This File Controls

✅ Data structure definition
✅ Field types and validation
✅ Required field enforcement
✅ Unique constraint (email)
✅ Automatic timestamps
✅ MongoDB collection interface

❌ Does NOT handle:
- Business logic (see controllers/)
- URL routing (see routes/)
- Request validation (see controllers/)

---

## 🎯 Schema to Database Flow

```
JavaScript Object (Controller)
      ↓
{
  firstName: "John",
  email: "john@example.com"
}
      ↓
[Mongoose Schema Validation]
      ↓
MongoDB Document
      ↓
{
  _id: ObjectId("507f1f77bcf86cd799439011"),
  firstName: "John",
  email: "john@example.com",
  createdAt: ISODate("2024-01-01T00:00:00Z"),
  updatedAt: ISODate("2024-01-01T00:00:00Z"),
  __v: 0
}
```

---

## 🔧 How to Modify Schema

### Adding a New Field:
```javascript
// In userSchema
age: {
  type: Number,
  required: false,
  min: 0,
  max: 120
}
```

### Adding Validation:
```javascript
email: {
  type: String,
  required: true,
  unique: true,
  lowercase: true,  // Convert to lowercase
  trim: true,       // Remove whitespace
  match: /^\S+@\S+\.\S+$/  // Email regex
}
```

---

## 📚 Model Export

```javascript
const User = mongoose.model('user', userSchema);
module.exports = User;
      ↓
Available in controllers as:
const User = require('../models/user');
      ↓
Use methods:
User.find()
User.create()
User.findById()
etc.
```
