const express = require("express");
const path = require("path");
const app = express();

const PORT = process.env.PORT || 10000;

// Serve static files (images, css, etc.)
app.use(express.static(__dirname));

// Route index
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

// Route admin
app.get("/admin", (req, res) => {
  res.sendFile(path.join(__dirname, "admin.html"));
});

app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});
