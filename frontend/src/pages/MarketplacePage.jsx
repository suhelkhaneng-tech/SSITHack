import { useEffect, useState } from 'react'
import api from '../api/client'

function MarketplacePage() {
  const [maxDistanceKm, setMaxDistanceKm] = useState(10)
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function loadListings() {
      try {
        setLoading(true)
        setError('')
        const { data } = await api.get(`/livestock?maxDistanceKm=${maxDistanceKm}&verifiedOnly=true`)
        setItems(data.results || [])
      } catch {
        setError('Could not load marketplace listings.')
      } finally {
        setLoading(false)
      }
    }

    loadListings()
  }, [maxDistanceKm])

  return (
    <section className="space-y-5">
      <h2 className="text-3xl font-extrabold text-amber-950">Middleman-Free Livestock Marketplace</h2>
      <p className="text-amber-900/80">
        Buy and sell directly with nearby villages using verified profiles and trusted health records.
      </p>

      <div className="rounded-2xl border border-amber-200 bg-white/80 p-5">
        <p className="text-sm font-semibold text-amber-900">Search radius: {maxDistanceKm} km</p>
        <input
          type="range"
          min="3"
          max="25"
          value={maxDistanceKm}
          onChange={(event) => setMaxDistanceKm(Number(event.target.value))}
          className="mt-2 w-full"
        />
        <p className="mt-2 text-sm text-amber-700">Find a buffalo from 5 km away instead of 60 km away.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {loading && <p className="text-amber-900">Loading nearby livestock...</p>}
        {error && <p className="text-red-700">{error}</p>}
        {!loading && !error && items.length === 0 && (
          <p className="text-amber-900">No verified listings found in this distance range.</p>
        )}
        {items.map((item) => (
          <article key={item.id} className="rounded-2xl border border-lime-200 bg-lime-50/70 p-5">
            <h3 className="text-xl font-bold text-lime-900">{item.animal}</h3>
            <p className="mt-1 text-sm text-lime-900">Seller: {item.seller}</p>
            <p className="mt-1 text-sm text-lime-800">
              {item.village}, {item.location} · {item.distanceKm} km away
            </p>
            <p className="mt-3 text-sm text-lime-800">Trust Score: {item.trustScore}/5</p>
            <p className="mt-1 text-sm text-lime-800">Health: {item.healthRecord}</p>
            <p className="mt-4 text-2xl font-black text-lime-950">{new Intl.NumberFormat('en-IN').format(item.price)} credits</p>
            <button className="mt-4 rounded-lg bg-lime-800 px-4 py-2 font-semibold text-lime-50 hover:bg-lime-700">
              Connect Directly
            </button>
          </article>
        ))}
      </div>
    </section>
  )
}

export default MarketplacePage
