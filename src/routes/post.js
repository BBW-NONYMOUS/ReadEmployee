import express from 'express';
import mysql2 from 'mysql2/promise';

const router = express.Router();

const dbPromise = mysql2.createConnection({
    host: 'localhost',
    user: 'root',
    password: '$ud02007',
    database: 'employeesystem',
});

router.post('/', async (req, res) => {
    const { name, age, country } = req.body;

    if (!name || !age || !country) {
        return res.status(400).send('Missing required fields');
    }

    try {
        const db = await dbPromise;
        await db.execute(
            'INSERT INTO employees (name, age, country) VALUES (?,?,?)',
            [name, age, country],
        );
        res.status(201).send('Data inserted successfully');
    } catch (err) {
        console.error('Failed to insert data:', err);
        res.status(500).send('Error inserting data');
    }
});

router.get('/', async (req, res) => {
    try {
        const db = await dbPromise;
        const [rows] = await db.execute('SELECT id, name, age, country FROM employees ORDER BY id DESC');
        res.status(200).json(rows);
    } catch (err) {
        console.error('Failed to fetch data:', err);
        res.status(500).send('Error fetching data');
    }
});

export default router;
