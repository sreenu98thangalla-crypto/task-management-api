const express = require('express')
const initializeDB = require('../config/database')
const {authenticateToken} = require('../middleware/authenticateToken')

const router = express.Router()





// Get all tasks
        router.get('/tasks/', authenticateToken, async (request, response) => {
        try {
            const db = await initializeDB
            const getAllTasksQuery = `
            SELECT
                *
            FROM
                tasks
            WHERE
                user_id = ?;
            `

            const tasks = await db.all(getAllTasksQuery, [
            request.user.userId,
            ])

            response.send(tasks)
        } catch (error) {
            console.error('Error fetching tasks:', error.message)

            response.status(500).send({
            error: 'Internal Server Error',
            })
        }
        })







// Create a new task
        router.post('/tasks/', authenticateToken, async (request, response) => {
        const {title, description, status} = request.body
        const userId = request.user.userId

        if (!title || title.trim() === '') {
            return response.status(400).send('Title is required')
        }

        const validStatuses = ['pending', 'in_progress', 'completed']

        if (status && !validStatuses.includes(status)) {
            return response.status(400).send('Invalid task status')
        }

        const createTaskQuery = `
            INSERT INTO tasks (user_id, title, description, status)
            VALUES (?, ?, ?, ?);
        `

        try {
            const db = await initializeDB
            const result = await db.run(createTaskQuery, [
            userId || null,
            title,
            description || null,
            status || 'pending',
            ])

            response.status(201).send({
            message: 'Task created successfully',
            taskId: result.lastID,
            })
        } catch (error) {
            console.error('Error creating task:', error.message)

            response.status(500).send({error: 'Internal Server Error',})
        }

        })






// Get a single task by ID
router.get('/tasks/:taskId/', authenticateToken, async (request, response) => {
  try {
    const db = await initializeDB
    const {taskId} = request.params

    const getTaskQuery = `
      SELECT *
      FROM tasks
      WHERE task_id = ? AND user_id = ?;
    `

    const task = await db.get(getTaskQuery, [
      taskId,
      request.user.userId,
    ])

    if (task === undefined) {
      return response.status(404).send('Task not found')
    }

    response.send(task)
  } catch (error) {
    console.error('Error fetching task:', error.message)

    response.status(500).send({
      error: 'Internal Server Error',
    })
  }
})






// Update an existing task
router.put('/tasks/:taskId/', authenticateToken, async (request, response) => {
  try {
    const db = await initializeDB
    const {taskId} = request.params
    const {title, description, status} = request.body

    if (!title || title.trim() === '') {
      return response.status(400).send('Title is required')
    }

    const validStatuses = ['pending', 'in_progress', 'completed']

    if (status && !validStatuses.includes(status)) {
      return response.status(400).send('Invalid task status')
    }

    const getTaskQuery = `
      SELECT *
      FROM tasks
      WHERE task_id = ? AND user_id = ?;
    `

    const existingTask = await db.get(getTaskQuery, [
      taskId,
      request.user.userId,
    ])

    if (existingTask === undefined) {
      return response.status(404).send('Task not found')
    }

    const updateTaskQuery = `
      UPDATE tasks
      SET title = ?, description = ?, status = ?
      WHERE task_id = ? AND user_id = ?;
    `

    await db.run(updateTaskQuery, [
      title,
      description,
      status || 'pending',
      taskId,
      request.user.userId,
    ])

    response.send('Task updated successfully')
  } catch (error) {
    console.error('Error updating task:', error.message)

    response.status(500).send({
      error: 'Internal Server Error',
    })
  }
})






// Delete a task by ID
router.delete('/tasks/:taskId/', authenticateToken, async (request, response) => {
  try {
    const db = await initializeDB
    const {taskId} = request.params

    const getTaskQuery = `
      SELECT *
      FROM tasks
      WHERE task_id = ? AND user_id = ?;
    `

    const task = await db.get(getTaskQuery, [
      taskId,
      request.user.userId,
    ])

    if (task === undefined) {
      return response.status(404).send('Task not found')
    }

    const deleteTaskQuery = `
      DELETE FROM tasks
      WHERE task_id = ? AND user_id = ?;
    `

    await db.run(deleteTaskQuery, [
      taskId,
      request.user.userId,
    ])

    response.send('Task deleted successfully')
  } catch (error) {
    console.error('Error deleting task:', error.message)

    response.status(500).send({
      error: 'Internal Server Error',
    })
  }
})














module.exports = router