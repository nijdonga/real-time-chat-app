const socket = io();

// Ask for username
const username = prompt("Enter your username");
socket.emit("join", username);

const messagesDiv = document.getElementById("messages");
const messageInput = document.getElementById("messageInput");
const sendBtn = document.getElementById("sendBtn");

// Receive messages
socket.on("message", (data) => {
    const msg = document.createElement("div");
    msg.classList.add("message");
    msg.innerHTML = `<strong>${data.user}:</strong> ${data.text}`;
    messagesDiv.appendChild(msg);
    messagesDiv.scrollTop = messagesDiv.scrollHeight;
});

// Send message
sendBtn.addEventListener("click", sendMessage);
messageInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") sendMessage();
});

function sendMessage() {
    const msg = messageInput.value.trim();
    if (msg) {
        socket.emit("chatMessage", msg);
        messageInput.value = "";
    }
}
