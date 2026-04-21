import { NavLink, Route, Routes } from 'react-router-dom'
import DashboardPage from './pages/DashboardPage'
import MarketplacePage from './pages/MarketplacePage'
import BookingPage from './pages/BookingPage'
import InsightsPage from './pages/InsightsPage'
import LoginPage from './pages/LoginPage'
import SignupPage from './pages/SignupPage'

function App() {
  const navLinkClass = ({ isActive }) =>
    `rounded-full px-4 py-2 text-sm font-semibold transition ${
      isActive
        ? 'bg-amber-700 text-amber-50'
        : 'bg-amber-100 text-amber-900 hover:bg-amber-200'
    }`

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_#fef3c7,_#fffbeb_45%,_#d9f99d_100%)]">
      <header className="border-b border-amber-200/80 bg-amber-50/70 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-5 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-black tracking-tight text-amber-950">KisanSwap</h1>
            <p className="text-sm text-amber-900/80">Time Bank + Resource Bank for rural India</p>
          </div>
          <nav className="flex flex-wrap gap-2">
            <NavLink to="/" className={navLinkClass} end>
              Dashboard
            </NavLink>
            <NavLink to="/marketplace" className={navLinkClass}>
              Resource Bank
            </NavLink>
            <NavLink to="/booking" className={navLinkClass}>
              Machinery Access
            </NavLink>
            <NavLink to="/insights" className={navLinkClass}>
              AI Insights
            </NavLink>
            <NavLink to="/login" className={navLinkClass}>
              Login
            </NavLink>
            <NavLink to="/signup" className={navLinkClass}>
              Sign Up
            </NavLink>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8">
        <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/marketplace" element={<MarketplacePage />} />
          <Route path="/booking" element={<BookingPage />} />
          <Route path="/insights" element={<InsightsPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
