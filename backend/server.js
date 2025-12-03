require("dotenv").config();
const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const mongoose = require("mongoose");
const cors = require("cors");

// Routes
const authRoutes = require("./routes/user");
const brandRoutes = require("./routes/brandRoutes");
const personaRoutes = require("./routes/persona");
const copyRoutes = require("./routes/copyRoutes"); // save copy API
const onboardingRoutes = require("./routes/onboarding");
const dashboardRoutes = require("./routes/dashboard");
const messagingPillarRoutes = require("./routes/messagingPillarRoutes");
const brandProfileRoutes = require("./routes/brandProfileRoutes");
const copyRequestRoutes = require("./routes/copyRequestRoutes");
const aiRoutes = require("./routes/aiRoutes"); // NEW: AI generator router
const historyRoutes = require("./routes/historyRoutes");
//const commentSocket = require("./sockets/commentSocket");
const feedbackRoutes = require("./routes/feedbackRoutes");

const app = express();
const server = http.createServer(app);

const allowedOrigins = ["http://localhost:5173", "http://localhost:5174"];
const corsOptions = {
  origin: function (origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error("Not allowed by CORS"));
    }
  },
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: [
    "Content-Type",
    "Authorization",
    "Accept",
    "Origin",
    "X-Requested-With",
  ],
};

app.use(cors(corsOptions));
app.use(express.json());

// ===== API Routes =====
// Keep base '/api' consistent
app.use("/api/auth", authRoutes);
app.use("/api/brand-voices", brandRoutes);
app.use("/api/personas", personaRoutes);
app.use("/api/copy", copyRoutes); // used to save copy manually (protected)
app.use("/api/onboarding", onboardingRoutes);
app.use("/api/brand-profile", brandProfileRoutes);
app.use("/api/copy-requests", copyRequestRoutes);
app.use("/api/ai", aiRoutes); // AI endpoints including POST /api/ai/generate
app.use("/api/history", historyRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/feedback", feedbackRoutes);
app.use("/api/refined", require("./routes/refineRoutes"));
// Health check
app.get("/api/test", (req, res) => {
  res.json({ message: "✅ API is running fine!" });
});

app.get("/", (req, res) => {
  res.send("Backend working!");
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error("❌ Server Error:", err.message);
  res.status(500).json({ message: "Server error", error: err.message });
});

// Attach sockets
//commentSocket && commentSocket(server ? server : null);

// Connect MongoDB & Start Server
const PORT = process.env.PORT || 5000;
mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => {
    server.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err.message);
    process.exit(1);
  });
