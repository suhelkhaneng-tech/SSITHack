import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api/client'

function SignupPage() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', mobile: '', password: '' })
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()
    setLoading(true)
    setError('')
    setMessage('')

    try {
      const { data } = await api.post('/auth/signup', form)
      localStorage.setItem('kisanswap_token', data.token)
      localStorage.setItem('kisanswap_user', JSON.stringify(data.user))
      setMessage('Account created successfully. Redirecting...')
      navigate('/')
    } catch (submitError) {
      setError(submitError?.response?.data?.message || 'Unable to create account right now.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="mx-auto max-w-md rounded-2xl border border-lime-200 bg-lime-50/70 p-6 shadow-sm">
      <h2 className="text-2xl font-extrabold text-lime-950">Create Account</h2>
      <form className="mt-5 space-y-4" onSubmit={handleSubmit}>
        <label className="block space-y-2">
          <span className="text-sm font-semibold text-lime-900">Full Name</span>
          <input
            required
            value={form.name}
            onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))}
            className="w-full rounded-lg border border-lime-300 px-3 py-2"
          />
        </label>
        <label className="block space-y-2">
          <span className="text-sm font-semibold text-lime-900">Mobile Number</span>
          <input
            value={form.mobile}
            onChange={(event) => setForm((prev) => ({ ...prev, mobile: event.target.value }))}
            className="w-full rounded-lg border border-lime-300 px-3 py-2"
          />
        </label>
        <label className="block space-y-2">
          <span className="text-sm font-semibold text-lime-900">Email</span>
          <input
            type="email"
            required
            value={form.email}
            onChange={(event) => setForm((prev) => ({ ...prev, email: event.target.value }))}
            className="w-full rounded-lg border border-lime-300 px-3 py-2"
          />
        </label>
        <label className="block space-y-2">
          <span className="text-sm font-semibold text-lime-900">Password</span>
          <input
            type="password"
            required
            value={form.password}
            onChange={(event) => setForm((prev) => ({ ...prev, password: event.target.value }))}
            className="w-full rounded-lg border border-lime-300 px-3 py-2"
          />
        </label>
        <button
          disabled={loading}
          className="w-full rounded-lg bg-lime-800 px-4 py-2 font-semibold text-lime-50 hover:bg-lime-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? 'Creating account...' : 'Register'}
        </button>
        {message && <p className="text-sm text-emerald-700">{message}</p>}
        {error && <p className="text-sm text-red-700">{error}</p>}
      </form>
    </section>
  )
}

export default SignupPage
