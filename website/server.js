/**
 * DispatchAI Website Server
 * --------------------------------------------------
 * Serves:
 * - index.html (home)
 * - dashboard.html
 * - privacy.html
 * - tos.html
 * - ALL static files in /public
 *
 * No templates. No EJS. Simple & reliable.
 */

require("dotenv").config();
const express = require("express");
const path = require("path");

const app = express();

// Serve everything inside /public (css, js, images, etc)
app.use(express.static(path.join(__dirname, "public")));

// Home
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "index.html"));
});

// Dashboard
app.get("/dashboard", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "dashboard.html"));
});

// Legal pages
app.get("/privacy.html", (req, res) => {
  res.sendFile(path.join(__dirname, "privacy.html"));
});

app.get("/tos.html", (req, res) => {
  res.sendFile(path.join(__dirname, "tos.html"));
});

// Fallback
app.use((req, res) => {
  res.status(404).send("404 — Page not found");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🌐 Website running at http://localhost:${PORT}`);
});
app.get("/invite", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "invite.html"));
});


