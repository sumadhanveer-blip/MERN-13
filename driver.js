import 'dotenv/config';
import { MongoClient } from 'mongodb';

const client = new MongoClient(process.env.MONGO_URI);
await client.connect();

const students = client.db('school').collection('students');

await students.insertOne({ name: 'Alex', age: 21, grade: 'A' });
console.log(await students.find({ grade: 'A' }).toArray());
await students.updateOne({ name: 'Alex' }, { $set: { age: 22 } });
await students.deleteOne({ name: 'Alex' });

await client.close();
