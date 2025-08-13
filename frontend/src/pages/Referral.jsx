import React, { useEffect, useState } from 'react'

const BACKEND = import.meta.env.VITE_BACKEND_URL

export default function Referral(){
  const [referralId, setReferralId] = useState('')
  const [tickets, setTickets] = useState(null)

  useEffect(()=>{
    const v = localStorage.getItem('ref_id') || Math.random().toString(36).slice(2,10)
    localStorage.setItem('ref_id', v)
    setReferralId(v)
  }, [])

  const enterRaffle = async () => {
    const res = await fetch(`${BACKEND}/raffle-entry`, {
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body: JSON.stringify({ referralId })
    })
    const data = await res.json()
    setTickets(data.tickets)
  }

  const shareLink = () => {
    const url = `${window.location.origin}/?ref=${referralId}`
    if (navigator.share) {
      navigator.share({ title: 'LanguageKonnect', text: 'Join me on LanguageKonnect!', url })
    } else {
      navigator.clipboard.writeText(url)
      alert('Referral link copied!')
    }
  }

  const copyId = () => {
    navigator.clipboard.writeText(referralId)
    alert('Referral ID copied!')
  }

  return (
    <div>
      <h1>Referral / Raffle</h1>
      <div className="card">
        <p aria-label="Referral id">Your Referral ID: <strong>{referralId}</strong></p>
        <div className="row">
          <button aria-label="Copy referral ID" onClick={copyId}>Copy ID</button>
          <button aria-label="Share referral link" onClick={shareLink}>Share Link</button>
        </div>
        <div className="row" style={{marginTop:12}}>
          <button aria-label="Enter raffle" onClick={enterRaffle}>Enter Raffle (Get Ticket)</button>
          <p aria-label="Ticket count" style={{marginLeft:12}}>Tickets: <strong>{tickets ?? '-'}</strong></p>
        </div>
      </div>
    </div>
  )
}
