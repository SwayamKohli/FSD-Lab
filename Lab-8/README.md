# Lab 8: MongoDB Installation and Basic CRUD Operations

## Objective
Install MongoDB locally and perform fundamental Create, Read, Update, and Delete (CRUD) operations using the MongoDB Shell (`mongosh`).

---

## 1. Installation (macOS)

### Step 1: Install via Homebrew (Recommended)
```bash
# Tap the official MongoDB repository
brew tap mongodb/brew

# Install MongoDB Community Edition
brew install mongodb-community@7.0

# Start MongoDB as a macOS service
brew services start mongodb-community

# Verify running status
brew services list | grep mongodb
```

MongoDB will run on default port 27017.

Step 2: Connect via Shell
```bash
# Open MongoDB Shell
mongosh
```

You should see:
Current Mongosh Log ID: ...
Connecting to:          mongodb://127.0.0.1:27017/?directConnection=true&serverSelectionTimeoutMS=2000
Using MongoDB:          7.0.x

2. Basic MongoDB Commands
Database & Collection Management

```bash
// Show all databases
show dbs

// Create or switch to a database
use fsd_lab

// Show current database
db

// List collections in current DB
show collections
```

3. CRUD Operations

Assume a collection named students.
➕ Create (Insert)
```bash
// Insert one document
db.students.insertOne({
  name: "Swayam Kohli",
  age: 20,
  program: "B.Tech CSE",
  enrolled: true
})

// Insert multiple documents
db.students.insertMany([
  { name: "Rahul", age: 21, program: "MBA", enrolled: true },
  { name: "Priya", age: 19, program: "BBA", enrolled: false }
])
```
🔍 Read (Find)
```bash
// Find all documents
db.students.find()

// Find with pretty print
db.students.find().pretty()

// Find by condition
db.students.find({ age: { $gt: 20 } })

// Find one document
db.students.findOne({ name: "Swayam Kohli" })
```
✏️ Update
```bash
// Update one document
db.students.updateOne(
  { name: "Priya" },
  { $set: { enrolled: true } }
)

// Update multiple documents
db.students.updateMany(
  { program: "B.Tech CSE" },
  { $set: { department: "Computer Science" } }
)

// Replace entire document (except _id)
db.students.replaceOne(
  { name: "Rahul" },
  { name: "Rahul Sankar", age: 22, program: "MS CS", enrolled: true }
)
```
🗑️ Delete
```
// Delete one document
db.students.deleteOne({ name: "Priya" })

// Delete multiple documents
db.students.deleteMany({ enrolled: false })

// Delete all documents (but keep collection)
db.students.deleteMany({})
```

4. Additional Useful Commands
```bash
// Count documents
db.students.countDocuments()

// Sort results
db.students.find().sort({ age: 1 })  // 1 = ascending, -1 = descending

// Limit results
db.students.find().limit(2)

// Project specific fields
db.students.find({}, { name: 1, program: 1, _id: 0 })

// Drop collection
db.students.drop()

// Drop database
db.dropDatabase()
```

## Notes

    All commands are tested on MongoDB 7.0+ with mongosh.
    _id is auto-generated if not provided.
    Use .pretty() for readable output.
    Always specify database with use <db> before operating on collections.

    🧪 This lab satisfies academic requirements for MongoDB CRUD implementation using native shell commands.