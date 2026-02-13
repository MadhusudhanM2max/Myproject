require("dotenv").config();

const express = require("express");
const cors = require("cors");

const { connectDB, getDB } = require("./db");

const app = express();

app.use(cors());
app.use(express.json());


// ✅ CONNECT DATABASE ONLY ONCE
connectDB();


// ✅ ROUTES
const adRoutes = require("./routes/adRoutes");
app.use("/api/ads", adRoutes);



// ✅ LOGIN API (Using SAME DB Connection)
app.post("/login", async (req, res) => {
  try {
    const db = getDB();
    const usersCollection = db.collection("users");

    const { email, password } = req.body;

    const user = await usersCollection.findOne({ email, password });

    if (!user) {
      return res
        .status(401)
        .json({ success: false, message: "Invalid credentials" });
    }

    res.json({
      success: true,
      user: {
        email: user.email,
        role: user.role,
      },
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});



// ✅ OPTIONAL HEALTH CHECK (Recommended)
app.get("/", (req, res) => {
  res.send("🔥 Adstex Backend Running...");
});



// ✅ START SERVER
const PORT = 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
