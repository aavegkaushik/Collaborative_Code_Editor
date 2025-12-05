# Real-time Collaborative Editor (Working Demo)

## Quick start

1. Open two terminals.

2. Server:
   cd server
   npm install
   node server.js

3. Client:
   cd client
   npm install
   npm run dev

4. Open http://localhost:5173 in two browser windows, create a room from one and join from the other.

This simplified demo uses a <textarea> instead of CodeMirror to avoid heavy editor dependencies. It demonstrates real-time synchronization, rooms, and chat.
