import { useEffect, useState } from 'react'
import api from '../api/client'

function InsightsPage() {
  const [forecast, setForecast] = useState(null)
  const [matches, setMatches] = useState([])
  const [cropIntel, setCropIntel] = useState([])
  const [loading, setLoading] = useState(true)

  const [animalType, setAnimalType] = useState('buffalo')
  const [imageName, setImageName] = useState('buffalo-side-view.jpg')
  const [healthResult, setHealthResult] = useState(null)
  const [healthLoading, setHealthLoading] = useState(false)

  useEffect(() => {
    async function loadAiData() {
      try {
        setLoading(true)
        const [forecastRes, matchRes, cropRes] = await Promise.all([
          api.get('/ai/demand-forecast?crop=paddy&village=Niphad cluster'),
          api.get('/ai/matchmaking?resource=tractor'),
          api.get('/ai/crop-intelligence?district=Nashik'),
        ])

        setForecast(forecastRes.data)
        setMatches(matchRes.data.matches || [])
        setCropIntel(cropRes.data.recommendations || [])
      } finally {
        setLoading(false)
      }
    }

    loadAiData()
  }, [])

  async function runHealthCheck(event) {
    event.preventDefault()
    try {
      setHealthLoading(true)
      const { data } = await api.post('/ai/livestock-health-check', { animalType, imageName })
      setHealthResult(data)
    } finally {
      setHealthLoading(false)
    }
  }

  return (
    <section className="space-y-5">
      <h2 className="text-3xl font-extrabold text-amber-950">AI Insights</h2>
      <p className="text-amber-900/80">Demand prediction, smart matchmaking, and crop intelligence for price stability.</p>

      {loading && <p className="text-amber-900">Loading AI recommendations...</p>}

      {forecast && (
        <article className="rounded-2xl bg-gradient-to-br from-emerald-700 to-teal-800 p-5 text-white shadow-lg">
          <h3 className="text-xl font-extrabold">Demand Forecast Alert</h3>
          <p className="mt-2 text-emerald-50">{forecast.trend.suggestedAction}</p>
          <p className="mt-2 text-sm text-emerald-100">
            Labor: +{forecast.trend.laborDemandIncreasePct}% · Machinery: +{forecast.trend.machineryDemandIncreasePct}%
          </p>
        </article>
      )}

      <article className="rounded-2xl border border-sky-200 bg-sky-50/80 p-5">
        <h3 className="text-xl font-extrabold text-sky-950">Smart Matchmaking</h3>
        <p className="mt-1 text-sm text-sky-900">Auto-matching by distance, urgency, availability, and trust score.</p>
        <div className="mt-3 space-y-2">
          {matches.map((item) => (
            <div key={item.farmer} className="rounded-xl border border-sky-200 bg-white p-3 text-sm text-sky-900">
              {item.farmer} · {item.resource} · {item.distanceKm} km · {item.availability} · Trust {item.trustScore}
            </div>
          ))}
        </div>
      </article>

      <article className="rounded-2xl border border-lime-200 bg-lime-50/80 p-5">
        <h3 className="text-xl font-extrabold text-lime-950">AI Livestock Health Check</h3>
        <form className="mt-3 grid gap-3 md:grid-cols-3" onSubmit={runHealthCheck}>
          <input
            value={animalType}
            onChange={(event) => setAnimalType(event.target.value)}
            className="rounded-lg border border-lime-300 px-3 py-2"
            placeholder="animal type"
          />
          <input
            value={imageName}
            onChange={(event) => setImageName(event.target.value)}
            className="rounded-lg border border-lime-300 px-3 py-2"
            placeholder="image file name"
          />
          <button className="rounded-lg bg-lime-800 px-4 py-2 font-semibold text-lime-50 hover:bg-lime-700">
            {healthLoading ? 'Checking...' : 'Run Basic Health Scan'}
          </button>
        </form>
        {healthResult && (
          <p className="mt-3 text-sm text-lime-900">
            {healthResult.assessment} Confidence: {Math.round(healthResult.confidence * 100)}%. {healthResult.recommendation}
          </p>
        )}
      </article>

      <article className="rounded-2xl border border-amber-200 bg-white/80 p-5">
        <h3 className="text-xl font-extrabold text-amber-950">Crop Intelligence Engine</h3>
        <p className="mt-1 text-sm text-amber-900">
          Recommends crops from mandi trends, seasonal demand, weather, soil suitability, local patterns, and expected supply.
        </p>
        <div className="mt-3 space-y-2">
          {cropIntel.map((item) => (
            <div key={item.crop} className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900">
              <span className="font-bold">{item.crop}</span> · Stability {item.stabilityScore} · Margin
              {' '}
              {new Intl.NumberFormat('en-IN').format(item.expectedMarginPerAcre)}/acre
            </div>
          ))}
        </div>
      </article>
    </section>
  )
}

export default InsightsPage
