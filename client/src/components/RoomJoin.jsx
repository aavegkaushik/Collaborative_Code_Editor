import React, { useState } from 'react'

export default function RoomJoin({ onJoin }) {
  const [username, setUsername] = useState('')
  const [roomId, setRoomId] = useState('')

  async function createRoom() {
    try {
      const resp = await fetch('http://localhost:4000/api/rooms', { method: 'POST' })
      const data = await resp.json()
      setRoomId(data.roomId)
    } catch (e) {
      alert('Could not create room. Make sure server is running.')
    }
  }

  function join() {
    if (!username || !roomId) return alert('Enter username and room ID')
    onJoin({ roomId, username })
  }

  return (
    <div style={{background:'#fff', padding:20, borderRadius:8, boxShadow:'0 2px 8px rgba(0,0,0,0.05)', maxWidth:600}}>
      <h2>Join or Create Room</h2>
      <div style={{display:'flex', gap:10, marginBottom:10}}>
        <input placeholder='Your name' value={username} onChange={e=>setUsername(e.target.value)} style={{flex:1, padding:8}} />
        <input placeholder='Room ID' value={roomId} onChange={e=>setRoomId(e.target.value)} style={{flex:1, padding:8}} />
        <button onClick={createRoom} style={{padding:'8px 12px'}}>Create</button>
      </div>
      <div style={{display:'flex', gap:10}}>
        <button onClick={join} style={{padding:'8px 12px', background:'#0b76ef', color:'#fff', border:'none', borderRadius:4}}>Join Room</button>
      </div>
    </div>
  )
}
