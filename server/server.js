const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
const { nanoid } = require('nanoid');

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);
const io = new Server(server, { cors: { origin: '*' }});

const rooms = {};

app.post('/api/rooms', (req, res) => {
  const roomId = nanoid(8);
  rooms[roomId] = { code: '', participants: {}, cursors: {} };
  res.json({ roomId });
});

app.get('/api/rooms/:roomId', (req, res) => {
  const r = rooms[req.params.roomId];
  if (!r) return res.status(404).json({ error: 'Room not found' });
  res.json({ roomId: req.params.roomId, code: r.code });
});

io.on('connection', socket => {
  console.log('client connected', socket.id);

  socket.on('join-room', ({ roomId, username }) => {
    if (!rooms[roomId]) rooms[roomId] = { code: '', participants: {}, cursors: {} };
    rooms[roomId].participants[socket.id] = { username };
    socket.join(roomId);
    socket.emit('room-joined', { code: rooms[roomId].code, participants: Object.values(rooms[roomId].participants).map(p=>p.username) });
    socket.to(roomId).emit('participant-joined', { username });
    console.log(username, 'joined', roomId);
  });

  socket.on('code-change', ({ roomId, code }) => {
    if (rooms[roomId]) {
      rooms[roomId].code = code;
      socket.to(roomId).emit('code-update', { code });
    }
  });

  socket.on('chat-message', ({ roomId, username, message }) => {
    socket.to(roomId).emit('chat-message', { username, message });
  });

  socket.on('disconnect', () => {
    for (const roomId in rooms) {
      if (rooms[roomId].participants[socket.id]) {
        const username = rooms[roomId].participants[socket.id].username;
        delete rooms[roomId].participants[socket.id];
        socket.to(roomId).emit('participant-left', { username });
        console.log(username, 'left', roomId);
      }
    }
  });
});

const PORT = process.env.PORT || 4000;
server.listen(PORT, () => console.log('Server running on port', PORT));
