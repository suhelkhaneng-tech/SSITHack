const express = require('express')
const authGuard = require('../middleware/auth')

const router = express.Router()

const bookings = [
  { id: 1, machine: 'Tractor', date: '2026-04-04', location: 'Nashik', creditCost: 5, status: 'confirmed' },
  { id: 2, machine: 'Harvester', date: '2026-04-07', location: 'Pune', creditCost: 8, status: 'pending' },
]

router.get('/', authGuard, (_, res) => {
  res.json(bookings)
})

router.post('/', authGuard, (req, res) => {
  const { machine, date, location, creditCost } = req.body

  if (!machine || !date || !location || !creditCost) {
    return res.status(400).json({ message: 'machine, date, location and creditCost are required' })
  }

  const booking = { id: Date.now(), machine, date, location, creditCost, status: 'pending' }
  bookings.push(booking)
  return res.status(201).json(booking)
})

module.exports = router
