require("dotenv").config();
const express = require("express");
const cors = require("cors");
const path = require("path");
const cookieParser = require("cookie-parser");

const app = express();
const port = process.env.PORT || 5000;

// import modules
const connectDB = require("./config/db");
const userRoutes = require("./routes/user.route");
const postRoutes = require("./routes/posts.route");
const uploadRoutes = require("./routes/upload.route");
const aiRoutes = require("./routes/ai.route");

const useLocalFrontend = process.env.USE_LOCAL_FRONTEND === "true";
const localFrontendUrl = process.env.LOCAL_FRONTEND_URL || "http://localhost:5173";
const prodFrontendUrl = process.env.PROD_FRONTEND_URL || "https://writeora-2w2z.onrender.com";

const configuredOrigins = [
  useLocalFrontend ? localFrontendUrl : prodFrontendUrl,
  process.env.CORS_ORIGINS
]
  .filter(Boolean)
  .flatMap((value) => value.split(","))
  .map((origin) => origin.trim().replace(/\/+$/, ""))
  .filter(Boolean);

const allowedOrigins = new Set([
  "http://localhost:5173",
  "http://127.0.0.1:5173",
  "https://writeora.ai",
  "https://writeora-v1.vercel.app",
  "https://writeora.vercel.app",
  ...configuredOrigins,
]);

const corsOptions = {
  credentials: true,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: [
    "Origin",
    "X-Requested-With",
    "Content-Type",
    "Accept",
    "Authorization",
  ],
  origin: (origin, callback) => {
    // Requests from curl/Postman may not include an Origin header.
    if (!origin) return callback(null, true);

    if (allowedOrigins.has(origin)) return callback(null, true);

    // Allow Vercel preview deployments
    if (origin.endsWith('.vercel.app')) return callback(null, true);

    // Allow LAN/local dev origins without hardcoding each machine IP.
    if (process.env.NODE_ENV !== "production") {
      return callback(null, true);
    }

    return callback(new Error(`CORS blocked for origin: ${origin}`));
  },
};

// Middlewares
app.use(express.json({ limit: "15mb" })); // Increased limit for drafts
app.use(express.urlencoded({ limit: "15mb", extended: true }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, "public")));
app.use(cors(corsOptions));
app.options("/*splat", cors(corsOptions));

// Health Check for Render/Railway
app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok", timestamp: new Date().toISOString() });
});

// DB Connection
connectDB();

// Test Route
app.get("/", (req, res) => {
  res.send("Welcome to server");
});

// API Routes
app.use("/api/user", userRoutes);
app.use("/api/posts", postRoutes);
app.use("/api/upload", uploadRoutes);
app.use("/api/ai", aiRoutes);
app.use("/api/learn", require("./routes/learn.route"));
app.use("/api/admin", require("./routes/admin.route"));

// Start Server
app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
