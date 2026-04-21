const express = require('express')
const authGuard = require('../middleware/auth')

const router = express.Router()

const laborWallet = {
  totalEarnedHours: 142,
  redeemedHours: 124,
  availableHours: 18,
}

const ledger = [
  { id: 1, date: '2026-03-25', activity: 'Sowing support', hours: 6, type: 'earned' },
  { id: 2, date: '2026-03-27', activity: 'Used for tractor', hours: 5, type: 'redeemed' },
]

router.get('/', authGuard, (req, res) => {
  res.json({ user: req.user.email, summary: laborWallet })
})

router.get('/ledger', authGuard, (_, res) => {
  res.json(ledger)
})

router.post('/earn', authGuard, (req, res) => {
  const { hours, activity } = req.body

  if (!hours || !activity) {
    return res.status(400).json({ message: 'hours and activity are required' })
  }

  const entry = {
    id: Date.now(),
    date: new Date().toISOString().slice(0, 10),
    activity,
    hours,
    type: 'earned',
  }

  laborWallet.totalEarnedHours += Number(hours)
  laborWallet.availableHours += Number(hours)
  ledger.unshift(entry)

  return res.status(201).json({ message: 'Labor hours added', entry, summary: laborWallet })
})

router.post('/redeem', authGuard, (req, res) => {
  const { hours, activity } = req.body

  if (!hours || !activity) {
    return res.status(400).json({ message: 'hours and activity are required' })
  }

  if (Number(hours) > laborWallet.availableHours) {
    return res.status(400).json({ message: 'Not enough labor hours in wallet' })
  }

  const entry = {
    id: Date.now(),
    date: new Date().toISOString().slice(0, 10),
    activity,
    hours,
    type: 'redeemed',
  }

  laborWallet.redeemedHours += Number(hours)
  laborWallet.availableHours -= Number(hours)
  ledger.unshift(entry)

  return res.status(201).json({
    message: 'Labor hours redeemed',
    entry,
    summary: laborWallet,
  })
})

module.exports = router
