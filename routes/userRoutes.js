const express = require('express')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const initializeDB = require('../config/database')
const {jwtSecret} = require('../middleware/authenticateToken')

const router = express.Router()








//REGISTER
 router.post('/register/', async (request, response) => {
  try {
    const db = await initializeDB
    const {name, email, password} = request.body

    if (!name || !email || !password) {
      return response.status(400).send('All fields are required')
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailRegex.test(email)) {
      return response.status(400).send('Invalid email format')
    }

    if (password.length < 6) {
      return response.status(400).send('Password must be at least 6 characters')
    }

    const getUserQuery = `
      SELECT * FROM users WHERE email = ?;
    `

    const existingUser = await db.get(getUserQuery, [email])

    if (existingUser !== undefined) {
      return response.status(400).send('User already exists')
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    const createUserQuery = `
      INSERT INTO users (name, email, password)
      VALUES (?, ?, ?);
    `

    await db.run(createUserQuery, [name, email, hashedPassword])

    response.status(201).send('User created successfully')
  } catch (error) {
    console.error('Error registering user:', error.message)

    response.status(500).send({
      error: 'Internal Server Error',
    })
  }
})



//USER LOGIN
router.post('/login/', async (request, response) => {
  try {
    const db = await initializeDB
    const {email, password} = request.body

    if (!email || !password) {
      return response.status(400).send('Email and password are required')
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailRegex.test(email)) {
      return response.status(400).send('Invalid email format')
    }

    const getUserQuery = `
      SELECT *
      FROM users
      WHERE email = ?;
    `

    const user = await db.get(getUserQuery, [email])

    if (user === undefined) {
      return response.status(400).send('Invalid user')
    }

    const isPasswordMatched = await bcrypt.compare(
      password,
      user.password,
    )

    if (!isPasswordMatched) {
      return response.status(400).send('Invalid password')
    }

    const payload = {
      userId: user.user_id,
    }

    const token = jwt.sign(payload, jwtSecret)

    response.send({
      jwtToken: token,
    })
  } catch (error) {
    console.error('Error logging in:', error.message)

    response.status(500).send({
      error: 'Internal Server Error',
    })
  }
})














module.exports = router
