
require('dotenv').config()
const jwt = require('jsonwebtoken')

const jwtSecret = process.env.JWT_SECRET

const authenticateToken = (request, response, next) => {
  const authHeader = request.headers['authorization']
  const token = authHeader && authHeader.split(' ')[1]

  if (token === undefined) {
    return response.status(401).send('Access token required')
  }

  jwt.verify(token, jwtSecret, (error, payload) => {
    if (error) {
      return response.status(401).send('Invalid or expired token')
    }

    request.user = payload
    next()
  })
}

module.exports = {
  authenticateToken,
  jwtSecret,
}
