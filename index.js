// server.js
const express = require('express');
const cors = require('cors');
const http = require("http");
const { Server } = require("socket.io");

const app = express();
app.use(cors());
app.use(express.json());

const port = process.env.PORT || 5000;

// HTTP server তৈরি
const server = http.createServer(app);

// Socket.IO attach
const io = new Server(server, {
    cors: { origin: "*" }
});

io.on("connection", (socket) => {
    console.log("New user connected:", socket.id);

    // send offer
    socket.on("call-user", ({ to, offer }) => {
        io.to(to).emit("call-made", { from: socket.id, offer });
    });

    // send answer
    socket.on("make-answer", ({ to, answer }) => {
        io.to(to).emit("answer-made", { from: socket.id, answer });
    });

    // send ICE
    socket.on("ice-candidate", ({ to, candidate }) => {
        io.to(to).emit("ice-candidate", { candidate });
    });

    socket.on("disconnect", () => {
        console.log("User disconnected:", socket.id);
    });
});

// Express test route
app.get('/', (req, res) => {
    res.send('WebRTC Signaling Server Running');
});

// এই server.listen ই ভুল ছিল (আপনি app.listen করেছিলেন)
// Socket.IO কাজ করতে হলে অবশ্যই server.listen ব্যবহার হবে
server.listen(port, () => {
    console.log(`🚀 Signaling server running on port ${port}`);
});
