const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let analytics = {
  visits: 0,
  users: []
};

// Track visit
app.post("/track", (req, res) => {
  analytics.visits++;

  const { username } = req.body;

  if (username && !analytics.users.includes(username)) {
    analytics.users.push(username);
  }

  res.json({ message: "Tracked" });
});

// Get analytics
app.get("/analytics", (req, res) => {
  res.json(analytics);
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});