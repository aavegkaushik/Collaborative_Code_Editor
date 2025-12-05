import React, { useState } from 'react'
import RoomJoin from './components/RoomJoin'
import EditorRoom from './components/EditorRoom'

export default function App(){
  const [room, setRoom] = useState(null)
  return (
    <div style={{fontFamily:'Arial, sans-serif', padding:20}}>
      <h1>Real-time Collaborative Editor</h1>
      {!room ? <RoomJoin onJoin={setRoom} /> : <EditorRoom room={room} onLeave={() => setRoom(null)} />}
    </div>
  )
}
