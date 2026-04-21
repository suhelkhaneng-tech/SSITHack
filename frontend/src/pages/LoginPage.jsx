import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api/client'

function LoginPage() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: 'farmer@kisanswap.in', password: 'password123' })
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('Use demo credentials prefilled to log in quickly.')
  const [error, setError] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()
    setLoading(true)
    setError('')
    setMessage('')

    try {
      const { data } = await api.post('/auth/login', form)
      localStorage.setItem('kisanswap_token', data.token)
      localStorage.setItem('kisanswap_user', JSON.stringify(data.user))
      setMessage('Login successful. Redirecting...')
      navigate('/')
    } catch (submitError) {
      setError(submitError?.response?.data?.message || 'Unable to login right now.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="mx-auto max-w-md rounded-2xl border border-amber-200 bg-white/90 p-6 shadow-sm">
      <h2 className="text-2xl font-extrabold text-amber-950">Login</h2>
      <form className="mt-5 space-y-4" onSubmit={handleSubmit}>
        <label className="block space-y-2">
          <span className="text-sm font-semibold text-amber-900">Email</span>
          <input
            type="email"
            value={form.email}
            onChange={(event) => setForm((prev) => ({ ...prev, email: event.target.value }))}
            className="w-full rounded-lg border border-amber-300 px-3 py-2"
          />
        </label>
        <label className="block space-y-2">
          <span className="text-sm font-semibold text-amber-900">Password</span>
          <input
            type="password"
            value={form.password}
            onChange={(event) => setForm((prev) => ({ ...prev, password: event.target.value }))}
            className="w-full rounded-lg border border-amber-300 px-3 py-2"
          />
        </label>
        <button
          disabled={loading}
          className="w-full rounded-lg bg-amber-800 px-4 py-2 font-semibold text-amber-50 hover:bg-amber-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? 'Signing in...' : 'Sign In'}
        </button>
        {message && <p className="text-sm text-emerald-700">{message}</p>}
        {error && <p className="text-sm text-red-700">{error}</p>}
      </form>
    </section>
  )
}

export default LoginPage
