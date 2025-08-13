import React, { useEffect, useState } from 'react'

const BACKEND = import.meta.env.VITE_BACKEND_URL

export default function Contest(){
  const [file, setFile] = useState(null)
  const [username, setUsername] = useState('')
  const [entries, setEntries] = useState([])
  const [sortBy, setSortBy] = useState('recent')

  const fetchEntries = async () => {
    const res = await fetch(`${BACKEND}/contest/leaderboard?sort=${sortBy}`, { cache: 'no-store' })
    const data = await res.json()
    setEntries(data.entries || [])
  }

  useEffect(() => {
    fetchEntries()
    const id = setInterval(fetchEntries, 5 * 60 * 1000) // auto-refresh every 5 min
    return () => clearInterval(id)
  }, [sortBy])

  const onUpload = async (e) => {
    e.preventDefault()
    if (!file || !username) return alert('Please enter your name and pick a video')
    const fd = new FormData()
    fd.append('video', file)
    fd.append('username', username)
    const res = await fetch(`${BACKEND}/contest/entry`, { method:'POST', body: fd })
    const data = await res.json()
    if (data?.ok) {
      setEntries(prev => [data.entry, ...prev]) // instant insert (no reload)
      setFile(null); setUsername('')
      document.getElementById('video-input').value = ''
    } else {
      alert('Upload failed')
    }
  }

  return (
    <div>
      <h1>Contest</h1>
      <form aria-label="Contest upload form" className="card" onSubmit={onUpload}>
        <div>
          <label htmlFor="username-input">Your Name</label>
          <input id="username-input" aria-label="Your name input" value={username} onChange={e=>setUsername(e.target.value)} placeholder="e.g. Aanya" />
        </div>
        <div>
          <label htmlFor="video-input">Upload Video</label>
          <input id="video-input" aria-label="Upload contest video" type="file" accept="video/*" onChange={e=>setFile(e.target.files?.[0] || null)} />
        </div>
        <button aria-label="Submit contest entry" type="submit" style={{marginTop:12, padding:'8px 12px'}}>Submit</button>
      </form>

      <div className="row" style={{marginTop:16}}>
        <label htmlFor="sort-select">Sort by:</label>
        <select id="sort-select" aria-label="Sort leaderboard" value={sortBy} onChange={e=>setSortBy(e.target.value)}>
          <option value="votes">Votes</option>
          <option value="recent">Most Recent</option>
          <option value="rating">Top Rated</option>
        </select>
      </div>

      <ul style={{listStyle:'none', padding:0, marginTop:16}}>
        {entries.map(e => (
          <li key={e.id} className="card" style={{marginBottom:12}}>
            <div className="row" style={{justifyContent:'space-between'}}>
              <strong>{e.username}</strong>
              <span aria-label={`Votes ${e.votes}`}>👍 {e.votes}</span>
              <span aria-label={`Rating ${e.rating}`}>⭐ {Number(e.rating).toFixed(1)}</span>
            </div>
            <video src={e.videoUrl} controls width={600} style={{marginTop:8}} aria-label={`Video by ${e.username}`} />
          </li>
        ))}
      </ul>
    </div>
  )
}
