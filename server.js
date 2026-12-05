const express = require('express')
const initializeDB = require('./config/database')
const userRoutes = require('./routes/userRoutes')
const taskRoutes = require('./routes/taskRoutes')




const app = express()
app.use(express.json())
app.use('/', userRoutes)
app.use('/', taskRoutes)

const startServer = async () => {
    try {
        const db = await initializeDB

// Enable foreign key support
    await db.exec('PRAGMA foreign_keys = ON')

//CREATE USER TABLE IN DATABASE
        const createUserTableQuery = `
            CREATE TABLE IF NOT EXISTS users (
                user_id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                email TEXT NOT NULL UNIQUE,
                password TEXT NOT NULL);`

        await db.exec(createUserTableQuery)

        console.log('Users table created successfully')

//CREATE TASKS TABLE IN DATABASE
        const createTaskTableQuery = `
            CREATE TABLE IF NOT EXISTS tasks (
                task_id INTEGER PRIMARY KEY AUTOINCREMENT,
                user_id INTEGER,
                title TEXT NOT NULL,
                description TEXT,
                status TEXT DEFAULT 'pending',
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (user_id) REFERENCES users(user_id)
                ON DELETE CASCADE);`

        await db.exec(createTaskTableQuery)

        console.log('Tasks table created successfully')

        app.get('/', (request, response) => {
            response.send('Welcom to Kadapa')
        })






   



        app.listen(3000, () => {
            console.log('Server Running at: http://localhost:3000')
        })


    } catch (e) {
        console.log(`DB Error: ${e.message}`)
        process.exit(1)
    }
}




startServer()