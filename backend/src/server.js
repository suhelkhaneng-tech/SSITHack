require('dotenv').config()
const express = require('express')
const cors = require('cors')

const authRoutes = require('./routes/auth.routes')
const creditRoutes = require('./routes/credit.routes')
const bookingRoutes = require('./routes/booking.routes')
const livestockRoutes = require('./routes/livestock.routes')
const notificationRoutes = require('./routes/notification.routes')
const aiRoutes = require('./routes/ai.routes')

const app = express()
const port = process.env.PORT || 5000

app.use(cors())
app.use(express.json())

app.get('/api/health', (_, res) => {
  res.json({ status: 'ok', service: 'kisanswap-api' })
})

app.use('/api/auth', authRoutes)
app.use('/api/credits', creditRoutes)
app.use('/api/bookings', bookingRoutes)
app.use('/api/livestock', livestockRoutes)
app.use('/api/notifications', notificationRoutes)
app.use('/api/ai', aiRoutes)

app.listen(port, () => {
  console.log(`API running on http://localhost:${port}`)
})
