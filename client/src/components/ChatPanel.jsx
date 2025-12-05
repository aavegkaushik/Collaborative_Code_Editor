import React, { useState } from 'react'

export default function ChatPanel({ messages, onSend }) {
  const [text, setText] = useState('')
  return (
    <div style={{background:'#fff', padding:12, borderRadius:8, boxShadow:'0 2px 8px rgba(0,0,0,0.05)'}}>
      <h3>Chat</h3>
      <div style={{height: '60vh', overflowY:'auto', border:'1px solid #eee', padding:8, marginBottom:8}}>
        {messages.map((m,i)=> <div key={i}><strong>{m.username}:</strong> {m.message}</div>)}
      </div>
      <div style={{display:'flex', gap:8}}>
        <input value={text} onChange={e=>setText(e.target.value)} style={{flex:1, padding:8}} placeholder='Type a message' />
        <button onClick={()=>{ onSend(text); setText('') }} style={{padding:'8px 12px'}}>Send</button>
      </div>
    </div>
  )
}
