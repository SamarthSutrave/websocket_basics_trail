const express = require('express');
const { Socket } = require('node:dgram');
const { createServer } = require('node:http');
const{Server}  = require('socket.io');


const app = express();
const server = createServer(app);
const io = new Server(server);
app.use(express.static('public'));

app.get('/', (req, res) => {
  return res.sendFile('/index.html');
})

io.on('connection', (socket) => {
  console.log('a user connected'+ socket.id);   
  
  socket.on('message', (msg) => {
    console.log('message: ' + msg);
    io.emit('message', msg); 
  })
});

server.listen(3000, () => {
  console.log('Server is listening on port 3000');
});