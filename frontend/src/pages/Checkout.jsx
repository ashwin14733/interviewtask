import React, { useEffect } from 'react'

const BACKEND = import.meta.env.VITE_BACKEND_URL

export default function Checkout(){
  console.log(BACKEND);
  
  useEffect(() => {
    const go = async () => {
      try{
        const res = await fetch(`${BACKEND}/create-checkout-session`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ plan: 'founders_lifetime' })
        })
        const data = await res.json()
        if (data?.url) {
          window.location.href = data.url
        } else {
          alert('Unable to start checkout. Please try again.')
        }
      }catch(e){
        alert('Checkout error.')
      }
    }
    go()
  }, [])

  return <p>Redirecting to Stripe Checkout…</p>
}
