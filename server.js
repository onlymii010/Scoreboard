const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

const PORT = process.env.PORT || 3000;

// Serve static files from the 'public' directory
app.use(express.static(path.join(__dirname, 'public')));

// Socket.io connection handling
io.on('connection', (socket) => {
    console.log('A user connected:', socket.id);

    // Relay 'update_score' event to all other clients
    socket.on('update_score', (data) => {
        // Send to everyone else
        socket.broadcast.emit('update_score', data);
    });

    socket.on('disconnect', () => {
        console.log('User disconnected:', socket.id);
    });
});

server.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
    console.log(`Access the Scoreboard at: http://localhost:${PORT}/scoreboard.html`);
    console.log(`Access the Controller at: http://localhost:${PORT}/controller.html`);
});
