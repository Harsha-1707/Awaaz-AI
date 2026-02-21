const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const app = express();
app.use(express.json());
app.use(cors());

// MongoDB Connection
mongoose
  .connect(process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/IIITLU")
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch((err) => {
    console.error("❌ Couldn't connect to MongoDB. Is it running on 127.0.0.1:27017?");
    console.error("Details:", err.message);
  });

// Import Routes
const complaintRoutes = require("./Routes/complaint");
const aiRoutes = require("./Routes/ai");
const classificationRoutes = require("./Routes/classification");
const authRoutes = require("./Routes/auth");

// Use Routes with a base path
app.use("/api/complaints", complaintRoutes);
app.use("/api/ai", aiRoutes);
app.use("/api/classify", classificationRoutes);
app.use("/api/auth", authRoutes);

app.get("/", (req, res) => res.json({ status: "ok", message: "AwaazAI Backend is running" }));

const port = process.env.PORT || 8000;
app.listen(port, () => console.log(`🚀 Server running on port ${port}`));
