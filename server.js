// server.js
const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const open = require("open").default; // <-- use .default for CommonJS

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static("public")); // serve HTML/CSS/JS from public folder

// Socket.IO events
io.on("connection", (socket) => {
    console.log("A user connected:", socket.id);

    socket.on("join", (username) => {
        socket.username = username;
        io.emit("message", { user: "SYSTEM", text: `${username} joined the chat.` });
    });

    socket.on("chatMessage", (msg) => {
        io.emit("message", { user: socket.username, text: msg });
    });

    socket.on("disconnect", () => {
        if (socket.username) {
            io.emit("message", { user: "SYSTEM", text: `${socket.username} left the chat.` });
        }
    });
});

// Start server and open browser automatically
const PORT = 3000;
server.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
    open(`http://localhost:${PORT}`);
});
