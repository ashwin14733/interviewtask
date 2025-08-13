import React from 'react'
import { Link } from 'react-router-dom'

export default function Home(){
  return (
    <div>
      <h1>LanguageKonnect</h1>
      <p>Global language network – connect, compete, and earn with real-world speaking skills.</p>
      <div className="card">
        <h2>Founder’s Lifetime Access – $19</h2>
        <p>Unlock all features forever. Test mode Stripe Checkout integrated.</p>
        <Link aria-label="Buy Founder access" to="/checkout">
          <button style={{padding:'10px 16px', borderRadius:8, border:'1px solid #ccc'}}>Buy Now</button>
        </Link>
      </div>
    </div>
  )
}
