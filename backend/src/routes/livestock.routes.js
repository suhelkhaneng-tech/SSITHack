const express = require('express')
const authGuard = require('../middleware/auth')

const router = express.Router()

const listings = [
  {
    id: 1,
    animal: 'Gir Cow',
    age: '4 years',
    price: 68000,
    location: 'Anand',
    village: 'Karamsad',
    distanceKm: 5,
    seller: 'Mahesh Patel',
    verifiedProfile: true,
    trustScore: 4.7,
    healthRecord: 'Vaccinated, regular deworming, vet check: 2026-03-18',
  },
  {
    id: 2,
    animal: 'Murrah Buffalo',
    age: '5 years',
    price: 82000,
    location: 'Karnal',
    village: 'Indri',
    distanceKm: 8,
    seller: 'Sunita Devi',
    verifiedProfile: true,
    trustScore: 4.8,
    healthRecord: 'Milk yield certified, vet check: 2026-03-21',
  },
  {
    id: 3,
    animal: 'Sirohi Goat',
    age: '2 years',
    price: 15500,
    location: 'Ajmer',
    village: 'Kishangarh',
    distanceKm: 4,
    seller: 'Rafiq Khan',
    verifiedProfile: true,
    trustScore: 4.5,
    healthRecord: 'Routine vaccination complete, vet check: 2026-03-25',
  },
]

router.get('/', (req, res) => {
  const maxDistanceKm = Number(req.query.maxDistanceKm || 10)
  const verifiedOnly = req.query.verifiedOnly !== 'false'

  const results = listings.filter((item) => {
    const isNear = item.distanceKm <= maxDistanceKm
    const isVerified = verifiedOnly ? item.verifiedProfile : true
    return isNear && isVerified
  })

  res.json({
    marketplaceType: 'peer-to-peer',
    middlemanFree: true,
    filters: { maxDistanceKm, verifiedOnly },
    results,
  })
})

router.post('/', authGuard, (req, res) => {
  const { animal, age, price, location, village, distanceKm, healthRecord } = req.body

  if (!animal || !age || !price || !location || !village) {
    return res.status(400).json({ message: 'animal, age, price, location and village are required' })
  }

  const listing = {
    id: Date.now(),
    animal,
    age,
    price,
    location,
    village,
    distanceKm: Number(distanceKm || 10),
    seller: req.user.email,
    verifiedProfile: true,
    trustScore: 4.4,
    healthRecord: healthRecord || 'Pending community vet upload',
  }

  listings.push(listing)
  return res.status(201).json(listing)
})

module.exports = router
