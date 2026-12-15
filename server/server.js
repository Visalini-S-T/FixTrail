const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

dotenv.config();

const authRoutes = require("./routes/authRoutes");
const errorRoutes = require("./routes/errorRoutes");
const fixRoutes = require("./routes/fixRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/errors", errorRoutes);
app.use("/api/fixes", fixRoutes);
app.use("/api/dashboard", dashboardRoutes);

app.get("/", (req, res) => {
  res.json({
    message: "Welcome to FixTrail API!"
  });
});

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`FixTrail server running on port ${PORT}`);
  });
};

if (require.main === module) {
  startServer();
}

module.exports = app;

