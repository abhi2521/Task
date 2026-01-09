const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();
const userRoutes = require("./routes/userRoutes");
const app = express();
app.use(cors());
app.use(express.json());
app.use("/api/users", userRoutes);
mongoose
  .connect("mongodb://localhost:27017")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
