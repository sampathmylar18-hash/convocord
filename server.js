const jwt = require("jsonwebtoken");
const express = require("express");
const user = require("./models/user");
const message = require("./models/message");
const http = require("http");
require("dotenv").config();
const connectDB = require("./database/database");
const { Server } = require("socket.io");
const auth = require("./routes/auth");

const app = express();

const server = http.createServer(app);
const io = new Server(server);

io.use(async (socket, next) => {
  const token = socket.handshake.auth.token;
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const User = await user.findById(decoded.id);
    if (!User) {
      next(new Error("invalid user"));
      return;
    }
    socket.user = User;
    next();
  } catch (e) {
    console.log("socket auth failed ", e.message);
    next(new Error("authentication falied"));
  }
});
app.use(express.json());
app.use(express.static("public"));
app.use("/auth", auth);
io.on("connection", async (socket) => {
  console.log(" a user connected");
  try {
    const messages = await message.find().sort({ createdAt: -1 }).limit(50);
    socket.emit("chat history", messages.reverse());
  } catch (e) {
    console.log(e.message);
  }
  socket.on("chat message", async (msg) => {
    try {
      const newMessage = await message.create({
        sender: socket.user._id,
        message: msg.message,
      });

      io.emit("chat message", {
        Name: socket.user.name,
        message: msg.message,
      });
    } catch (e) {
      console.log(e.message);
    }
  });
});
const startServer = async () => {
  await connectDB();
  server.listen(3000, () => {
    console.log("listening on 3000");
  });
};
startServer();
