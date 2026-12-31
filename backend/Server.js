
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const mongoose = require("mongoose");
const http = require("http");
const WebSocket = require("ws");
const path = require("path");
const bcrypt = require("bcryptjs");
const helmet = require("helmet");

dotenv.config();

const connectDB = require("./config/db");
const Admin = require("./models/Admin");

const feedbackRoutes = require("./routers/feedback");
const adminRoutes = require("./routers/adminRoutes");
const wallpaperRoutes = require("./routers/wallpaperRoutes");
const quotationRoutes = require("./routers/quotationRoutes");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(helmet({
  crossOriginResourcePolicy: { policy: "cross-origin" }
}));

app.use(cors({
  origin: process.env.FRONTEND_URL || "http://localhost:3000",
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(express.json({ limit: "2mb" }));
app.use(express.urlencoded({ extended: true }));

app.use(
  "/uploads",
  express.static(path.join(__dirname, "uploads"))
);

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Siventhra backend is running"
  });
});

// Existing feedback API
app.use("/api/feedback", feedbackRoutes);

// Admin API
app.use("/api/admin", adminRoutes);

// Wallpaper catalogue API
app.use("/api/wallpapers", wallpaperRoutes);

// Wallpaper quotation API
app.use("/api/wallpaper-quotations", quotationRoutes);

// Error handler
app.use((error, req, res, next) => {
  console.error(error);

  res.status(error.status || 400).json({
    success: false,
    message: error.message || "Something went wrong"
  });
});

const server = http.createServer(app);

const wss = new WebSocket.Server({
  server,
  path: "/ws"
});

wss.on("connection", (socket) => {
  socket.send(JSON.stringify({
    message: "WebSocket connected successfully"
  }));

  socket.on("error", (error) => {
    console.error("WebSocket error:", error);
  });
});

// Create the first admin account from environment variables.
// No public admin registration endpoint is provided.
const createInitialAdmin = async () => {
  const username = process.env.ADMIN_USERNAME;
  const password = process.env.ADMIN_PASSWORD;

  if (!username || !password) {
    throw new Error("ADMIN_USERNAME and ADMIN_PASSWORD are required");
  }

  const existingAdmin = await Admin.findOne({ username });

  if (!existingAdmin) {
    const hashedPassword = await bcrypt.hash(password, 12);

    await Admin.create({
      username,
      password: hashedPassword
    });

    console.log("Initial admin account created");
  }
};

const startServer = async () => {
  try {
    await connectDB();
    await createInitialAdmin();

    server.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}`);
      console.log(`Wallpaper API: http://localhost:${PORT}/api/wallpapers`);
      console.log(`Admin API: http://localhost:${PORT}/api/admin`);
      console.log(`Quotation API: http://localhost:${PORT}/api/wallpaper-quotations`);
      console.log(`WebSocket: ws://localhost:${PORT}/ws`);
    });
  } catch (error) {
    console.error("Server startup failed:", error);
    process.exit(1);
  }
};

startServer();
