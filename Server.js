// server.js
const express = require("express");
const http = require("http");
const { createClient } = require("redis");
const { Server } = require("socket.io");
const path = require("path");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// Redis client (explicit URL helps avoid connection-refused surprises)
const redisClient = createClient({ url: "redis://127.0.0.1:6379" });

redisClient.on("error", (err) => console.error("Redis Client Error", err));

async function startRedis() {
  await redisClient.connect();
  console.log("Connected to local Redis");
}
startRedis().catch((err) => {
  console.error("Failed to connect Redis:", err);
  process.exit(1);
});

// Create a subscriber (duplicate the connection)
const subscriber = redisClient.duplicate();
subscriber.on("error", (err) => console.error("Redis Subscriber Error", err));

(async () => {
  await subscriber.connect();
  console.log("Redis subscriber connected.");

  // Subscribe to the 'notifications' channel
  await subscriber.subscribe("notifications", (message) => {
    console.log("Received notification from Redis:", message);
    // send to all connected websocket clients
    io.emit("notification", message);
  });
})();

// Serve static files (index.html)
app.use(express.static(path.join(__dirname)));

app.post("/like/:username", async (req, res) => {
  const username = req.params.username;
  const message = `${username} liked your post!`;
  await redisClient.publish("notifications", message);
  res.send(`Notification sent: ${message}`);
});

io.on("connection", (socket) => {
  console.log("A user connected:", socket.id);
  socket.on("disconnect", () => console.log("User disconnected:", socket.id));
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
