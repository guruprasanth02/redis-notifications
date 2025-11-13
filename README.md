# 📢 Real-Time Notifications using Redis, Node.js & Socket.IO

A simple real-time notification system built using Redis Pub/Sub, Node.js (Express), and Socket.IO.
This project demonstrates how backend events (likes, actions, alerts, etc.) can instantly appear on a client web page without refreshing — using WebSockets.

## 🚀 Features

- 🔴 Redis Pub/Sub for real-time event publishing
- ⚡ Socket.IO for instant push notifications to connected clients
- 🌐 Express.js API to trigger new notifications
- 💻 WSL Ubuntu setup for Redis on Windows
- 🖥️ Simple front-end to display live notifications
- 📡 Fully working real-time communication flow

## 🏗️ Tech Stack

| Component          | Technology          |
|--------------------|---------------------|
| Backend Server    | Node.js + Express   |
| WebSockets        | Socket.IO           |
| Data Broker       | Redis (Pub/Sub)     |
| Frontend          | HTML + JavaScript   |
| OS Environment    | Windows WSL (Ubuntu)|

## 🧰 Prerequisites

Before running the project:

### ✔ Inside Windows
- WSL enabled (Windows Subsystem for Linux)
- Ubuntu installed using: `wsl --install`

### ✔ Inside Ubuntu
- Redis installed
- Node.js + npm installed

## 🔧 Install Dependencies

### 1️⃣ Update system & install Redis
```bash
sudo apt update
sudo apt install redis-server -y
```

Start Redis:
```bash
sudo service redis-server start
```

Check Redis:
```bash
redis-cli ping
# Output: PONG
```

### 2️⃣ Install Node.js (if not installed)
```bash
sudo apt install nodejs npm -y
```

### 3️⃣ Install project dependencies
```bash
npm install
```

## ▶️ Running the Project

Start Redis server (if not running):
```bash
sudo service redis-server start
```

Start Node.js server:
```bash
node Server.js
```

You should see:
```
Connected to local Redis
Redis subscriber connected.
Server running on port 3000
```

## 🌐 Open Frontend

Visit in browser:
👉 http://localhost:3000

A page with Real-Time Notifications will appear.

## 📡 Sending Notifications

### 1️⃣ Trigger via API
Open another terminal and run:
```bash
curl -X POST http://localhost:3000/like/Alice
```

Output:
```
Notification sent: Alice liked your post!
```

📌 This will instantly appear on the webpage.

### 2️⃣ Trigger directly from Redis CLI
```bash
redis-cli publish notifications "Bob liked your post!"
```

This will also appear immediately on the webpage.

## 🧠 How It Works (Short Explanation)

- Redis Pub/Sub acts as a message broker.
- `Server.js` subscribes to a Redis channel called `notifications`.
- When a message is published to Redis:
  - Subscriber receives it
  - Server broadcasts it via Socket.IO
  - All connected clients instantly get the message
- Browser updates the list dynamically without refresh.

## 📸 Demo Flow Diagram

```
[Client Browser] ← Socket.IO ← [Node.js Server] ← Redis SUBSCRIBE
                                       ↑
                                 Redis PUBLISH
                                       ↑
                         POST /like/:username
```

## 📝 API Endpoints

| Method | Route              | Description                          |
|--------|--------------------|--------------------------------------|
| POST   | /like/:username   | Sends a like notification for that username |

## 🛡️ Security Notes

- Redis should NOT be exposed publicly in production.
- Use password-protected Redis configuration if deploying.
- Add HTTPS when deploying the server.

## 📜 License

This project is open-source and available under the MIT License.

## 🤝 Contributing

Pull requests and suggestions are welcome!
Feel free to fork this repo and improve the UI or add more features.

If you want, I can also generate:
✅ A professional GitHub repo description
✅ LICENSE file
✅ .gitignore
✅ Screenshots for the README
Just tell me!

## Screenshots

### Processing Image
![Processing Image](path/to/processing-image.png)
*Description: Add a description of the processing image here, e.g., showing the server processing a notification.*

### Output Image
![Output Image](path/to/output-image.png)
*Description: Add a description of the output image here, e.g., displaying the notification on the web interface.*
