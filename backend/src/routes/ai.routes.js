const express = require('express')
const {
  getDemandForecast,
  getSmartMatches,
  getLivestockHealthCheck,
  getCropIntelligence,
} = require('../services/ai.service')

const router = express.Router()

router.get('/demand-forecast', async (req, res) => {
  const crop = req.query.crop || 'paddy'
  const village = req.query.village || 'your village cluster'

  const forecast = await getDemandForecast({ crop, village })
  res.json(forecast)
})

router.get('/matchmaking', async (req, res) => {
  const resource = req.query.resource || 'tractor'

  const matchmaking = await getSmartMatches({ resource })
  res.json(matchmaking)
})

router.post('/livestock-health-check', async (req, res) => {
  const { animalType, imageName } = req.body

  if (!animalType || !imageName) {
    return res.status(400).json({ message: 'animalType and imageName are required' })
  }

  const healthCheck = await getLivestockHealthCheck({ animalType, imageName })
  return res.json(healthCheck)
})

router.get('/crop-intelligence', async (req, res) => {
  const district = req.query.district || 'Nashik'

  const intelligence = await getCropIntelligence({ district })
  res.json(intelligence)
})

module.exports = router
