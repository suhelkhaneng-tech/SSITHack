const express = require('express')
const authGuard = require('../middleware/auth')

const router = express.Router()

const notifications = [
  { id: 1, type: 'booking', message: 'Your tractor booking is confirmed', seen: false },
  { id: 2, type: 'credit', message: 'Credit request moved to review stage', seen: false },
]

router.get('/', authGuard, (_, res) => {
  res.json(notifications)
})

router.patch('/:id/read', authGuard, (req, res) => {
  const id = Number(req.params.id)
  const notification = notifications.find((item) => item.id === id)

  if (!notification) {
    return res.status(404).json({ message: 'Notification not found' })
  }

  notification.seen = true
  return res.json(notification)
})

module.exports = router
