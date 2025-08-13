import React, { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import toast from 'react-hot-toast'

export default function Profile(){
  const { search } = useLocation()
  useEffect(() => {
    const params = new URLSearchParams(search)
    if (params.get('status') === 'success') {
      toast.success('Thank you! Your profile is now live.')
    }
  }, [search])
  return (
    <div>
      <h1>My Profile</h1>
      <p>Welcome to LanguageKonnect! Your founder access is active (test).</p>
    </div>
  )
}
