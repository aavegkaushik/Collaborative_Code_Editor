import React, { useEffect, useState, useRef } from 'react'
import { io } from 'socket.io-client'
import ChatPanel from './ChatPanel'

let socket

export default function EditorRoom({ room, onLeave }) {
  const [code, setCode] = useState('// Start coding here\n')
  const [participants, setParticipants] = useState([])
  const [messages, setMessages] = useState([])
  const textRef = useRef()

  useEffect(() => {
    socket = io('http://localhost:4000')
    socket.emit('join-room', room)

    socket.on('room-joined', ({ code: serverCode, participants }) => {
      if (serverCode) setCode(serverCode)
      setParticipants(participants || [])
    })

    socket.on('participant-joined', ({ username }) => {
      setParticipants(prev => [...prev, username])
    })

    socket.on('participant-left', ({ username }) => {
      setParticipants(prev => prev.filter(p => p !== username))
    })

    socket.on('code-update', ({ code }) => {
      setCode(code)
    })

    socket.on('chat-message', ({ username, message }) => {
      setMessages(prev => [...prev, { username, message }])
    })

    return () => {
      socket.disconnect()
    }
  }, [])

  function handleChange(e) {
    const v = e.target.value
    setCode(v)
    socket.emit('code-change', { roomId: room.roomId, code: v })
  }

  function sendMessage(text) {
    if (!text) return
    socket.emit('chat-message', { roomId: room.roomId, username: room.username, message: text })
    setMessages(prev => [...prev, { username: room.username, message: text }])
  }

  return (
    <div style={{display:'grid', gridTemplateColumns:'2fr 1fr', gap:20}}>
      <div>
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:10}}>
          <div><strong>Room:</strong> {room.roomId}</div>
          <div>
            <button onClick={onLeave} style={{marginRight:10}}>Leave</button>
          </div>
        </div>

        <textarea ref={textRef} value={code} onChange={handleChange} style={{width:'100%', height:'60vh', padding:12, fontFamily:'monospace', fontSize:14}} />

        <div style={{marginTop:10}}>
          <strong>Participants:</strong> {participants.join(', ')}
        </div>
      </div>

      <div>
        <ChatPanel messages={messages} onSend={sendMessage} />
      </div>
    </div>
  )
}
