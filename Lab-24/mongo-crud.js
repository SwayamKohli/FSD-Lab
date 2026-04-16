const { MongoClient } = require('mongodb');

async function main() {
    const uri = 'mongodb://localhost:27017';
    const client = new MongoClient(uri);

    try {
        await client.connect();
        console.log('Connected to MongoDB');

        const db = client.db('university_db');
        const students = db.collection('students');

        // CREATE: Insert documents
        console.log('\n--- CREATE ---');
        const insertResult = await students.insertMany([
            { name: 'Swayam', age: 20, course: 'B.Tech', marks: 85 },
            { name: 'Rahul', age: 22, course: 'MBA', marks: 78 },
            { name: 'Priya', age: 19, course: 'BBA', marks: 92 },
            { name: 'Amit', age: 21, course: 'M.Tech', marks: 88 }
        ]);
        console.log(`Inserted ${insertResult.insertedCount} documents`);

        // READ: Find all with projection (exclude _id)
        console.log('\n--- READ (Projection) ---');
        const allStudents = await students.find({}, { projection: { _id: 0, name: 1, course: 1 } }).toArray();
        console.log('All students (name, course):', allStudents);

        // READ + SORT + LIMIT
        console.log('\n--- SORT + LIMIT ---');
        const topStudents = await students
            .find()
            .sort({ marks: -1 })      // descending by marks
            .limit(2)
            .project({ _id: 0, name: 1, marks: 1 })
            .toArray();
        console.log('Top 2 students by marks:', topStudents);

        // UPDATE: Update one document
        console.log('\n--- UPDATE ---');
        const updateResult = await students.updateOne(
            { name: 'Swayam' },
            { $set: { marks: 90 } }
        );
        console.log(`Updated ${updateResult.modifiedCount} document(s)`);

        // DELETE: Remove one document
        console.log('\n--- DELETE ---');
        const deleteResult = await students.deleteOne({ name: 'Amit' });
        console.log(`Deleted ${deleteResult.deletedCount} document(s)`);

        // Final count
        const count = await students.countDocuments();
        console.log(`\nTotal students remaining: ${count}`);

    } finally {
        await client.close();
        console.log('\nDisconnected from MongoDB');
    }
}

main().catch(console.error);