const express = require('express')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const authGuard = require('../middleware/auth')

const router = express.Router()
const jwtSecret = process.env.JWT_SECRET || 'dev_secret'

const users = [
  {
    id: 1,
    name: 'Demo Farmer',
    email: 'farmer@kisanswap.in',
    mobile: '9999999999',
    passwordHash: bcrypt.hashSync('password123', 10),
  },
]

function createToken(user) {
  return jwt.sign({ id: user.id, role: 'farmer', email: user.email, name: user.name }, jwtSecret, {
    expiresIn: '7d',
  })
}

router.post('/signup', async (req, res) => {
  const { name, email, password, mobile } = req.body

  if (!name || !email || !password) {
    return res.status(400).json({ message: 'name, email and password are required' })
  }

  const exists = users.some((item) => item.email.toLowerCase() === String(email).toLowerCase())
  if (exists) {
    return res.status(409).json({ message: 'Email already registered' })
  }

  const passwordHash = await bcrypt.hash(password, 10)
  const user = {
    id: Date.now(),
    name,
    email,
    mobile: mobile || '',
    passwordHash,
  }

  users.push(user)
  const token = createToken(user)

  return res.status(201).json({
    message: 'User registered',
    token,
    user: { id: user.id, name: user.name, email: user.email, mobile: user.mobile },
  })
})

router.post('/login', async (req, res) => {
  const { email, password } = req.body

  if (!email || !password) {
    return res.status(400).json({ message: 'email and password are required' })
  }

  const user = users.find((item) => item.email.toLowerCase() === String(email).toLowerCase())
  if (!user) {
    return res.status(401).json({ message: 'Invalid credentials' })
  }

  const isValid = await bcrypt.compare(password, user.passwordHash)

  if (!isValid) {
    return res.status(401).json({ message: 'Invalid credentials' })
  }

  const token = createToken(user)

  return res.json({
    message: 'Login successful',
    token,
    user: { id: user.id, name: user.name, email: user.email, mobile: user.mobile },
  })
})

router.get('/me', authGuard, (req, res) => {
  const user = users.find((item) => item.email.toLowerCase() === String(req.user.email).toLowerCase())
  if (!user) {
    return res.status(404).json({ message: 'User not found' })
  }

  return res.json({
    user: { id: user.id, name: user.name, email: user.email, mobile: user.mobile },
  })
})

module.exports = router
