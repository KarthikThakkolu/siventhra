const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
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

/* =========================================
   CORS CONFIGURATION
========================================= */

// Your deployed frontend
const allowedOrigins = [
  "https://siventhradecors.netlify.app",
  "http://localhost:3000",
  "http://localhost:5173"
];

// Also allow additional origins from Render environment variables
const environmentOrigins = (
  process.env.FRONTEND_URL || ""
)
  .split(",")
  .map((url) => url.trim().replace(/\/+$/, ""))
  .filter(Boolean);

const frontendOrigins = [
  ...new Set([
    ...allowedOrigins,
    ...environmentOrigins
  ])
];

const corsOptions = {
  origin: (origin, callback) => {
    // Allow requests without browser Origin headers
    if (!origin) {
      return callback(null, true);
    }

    const normalizedOrigin = origin.replace(/\/+$/, "");

    if (frontendOrigins.includes(normalizedOrigin)) {
      return callback(null, true);
    }

    console.error("Blocked CORS origin:", origin);

    return callback(
      new Error("Origin not allowed by CORS")
    );
  },

  methods: [
    "GET",
    "POST",
    "PUT",
    "PATCH",
    "DELETE",
    "OPTIONS"
  ],

  allowedHeaders: [
    "Content-Type",
    "Authorization"
  ],

  credentials: false,
  optionsSuccessStatus: 204
};

/* =========================================
   MIDDLEWARE
========================================= */

// CORS must be before all API routes
app.use(cors(corsOptions));

app.use(
  helmet({
    crossOriginResourcePolicy: {
      policy: "cross-origin"
    }
  })
);

app.use(
  express.json({
    limit: "2mb"
  })
);

app.use(
  express.urlencoded({
    extended: true
  })
);

/* =========================================
   STATIC UPLOADS
========================================= */

const uploadsDirectory = path.join(
  __dirname,
  "uploads"
);

app.use(
  "/uploads",
  express.static(uploadsDirectory, {
    dotfiles: "deny",
    index: false,
    setHeaders: (res, filePath) => {
      if (filePath.toLowerCase().endsWith(".pdf")) {
        res.setHeader(
          "Content-Type",
          "application/pdf"
        );

        res.setHeader(
          "Content-Disposition",
          "inline"
        );

        res.setHeader(
          "Access-Control-Allow-Origin",
          "*"
        );

        res.setHeader(
          "Cross-Origin-Resource-Policy",
          "cross-origin"
        );
      }
    }
  })
);

/* =========================================
   HEALTH CHECK
========================================= */

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Siventhra backend is running"
  });
});

/* =========================================
   API ROUTES
========================================= */

// FEEDBACK API
app.use("/api/feedback", feedbackRoutes);

// ADMIN API
app.use("/api/admin", adminRoutes);

// WALLPAPER API
app.use("/api/wallpapers", wallpaperRoutes);

// WALLPAPER QUOTATION API
app.use("/api/wallpaper-quotations", quotationRoutes);

/* =========================================
   404 HANDLER
========================================= */

app.use((req, res) => {
  console.error(
    "API endpoint not found:",
    req.method,
    req.originalUrl
  );

  res.status(404).json({
    success: false,
    message: "API endpoint not found",
    method: req.method,
    path: req.originalUrl
  });
});

/* =========================================
   GLOBAL ERROR HANDLER
========================================= */

app.use((error, req, res, next) => {
  console.error("Backend error:", error);

  if (res.headersSent) {
    return next(error);
  }

  res.status(error.status || 500).json({
    success: false,
    message: error.message || "Something went wrong"
  });
});

/* =========================================
   HTTP SERVER AND WEBSOCKET
========================================= */

const server = http.createServer(app);

const wss = new WebSocket.Server({
  server,
  path: "/ws"
});

wss.on("connection", (socket) => {
  console.log("WebSocket client connected");

  socket.send(
    JSON.stringify({
      message: "WebSocket connected successfully"
    })
  );

  socket.on("error", (error) => {
    console.error("WebSocket error:", error);
  });

  socket.on("close", () => {
    console.log("WebSocket client disconnected");
  });
});

/* =========================================
   CREATE INITIAL ADMIN
========================================= */

const createInitialAdmin = async () => {
  const username = process.env.ADMIN_USERNAME;
  const password = process.env.ADMIN_PASSWORD;

  if (!username || !password) {
    throw new Error(
      "ADMIN_USERNAME and ADMIN_PASSWORD are required"
    );
  }

  const existingAdmin = await Admin.findOne({
    username
  });

  if (!existingAdmin) {
    const hashedPassword = await bcrypt.hash(
      password,
      12
    );

    await Admin.create({
      username,
      password: hashedPassword
    });

    console.log("Initial admin account created");
  } else {
    console.log("Admin account already exists");
  }
};

/* =========================================
   START SERVER
========================================= */

const startServer = async () => {
  try {
    await connectDB();

    await createInitialAdmin();

    server.listen(PORT, "0.0.0.0", () => {
      console.log(
        `Siventhra backend running on port ${PORT}`
      );

      console.log(
        "Allowed frontend origins:",
        frontendOrigins
      );

      console.log(
        "Feedback API: /api/feedback"
      );

      console.log(
        "Admin API: /api/admin"
      );

      console.log(
        "Wallpaper API: /api/wallpapers"
      );

      console.log(
        "Quotation API: /api/wallpaper-quotations"
      );

      console.log(
        "Uploads: /uploads"
      );

      console.log(
        "WebSocket: /ws"
      );
    });

  } catch (error) {
    console.error(
      "Server startup failed:",
      error
    );

    process.exit(1);
  }
};

startServer();