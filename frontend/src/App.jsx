import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import Home from './pages/Home.jsx'
import Checkout from './pages/Checkout.jsx'
import Profile from './pages/Profile.jsx'
import Contest from './pages/Contest.jsx'
import Referral from './pages/Referral.jsx'
import Terms from './pages/Terms.jsx'
import Privacy from './pages/Privacy.jsx'

export default function App(){
  return (
    <>
      <header>
        <Link aria-label="Home link" to="/">LanguageKonnect</Link>
        <nav>
          <Link aria-label="Go to Contest page" to="/contest">Contest</Link>
          <Link aria-label="Go to Referral page" to="/referral">Referral</Link>
          <Link aria-label="Go to Terms page" to="/terms">Terms</Link>
          <Link aria-label="Go to Privacy page" to="/privacy">Privacy</Link>
        </nav>
      </header>
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/contest" element={<Contest />} />
          <Route path="/referral" element={<Referral />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/privacy" element={<Privacy />} />
        </Routes>
      </main>
      <Toaster />
    </>
  )
}
