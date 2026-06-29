const express = require("express");
const fs = require("fs");
const path = require("path");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, "comments.json");
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "admin123";

// CORS - allow requests from GitHub Pages
app.use(cors({ origin: true }));
app.use(express.json());

// Load comments from file
function loadComments() {
  try {
    return JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
  } catch {
    return [];
  }
}

// Save comments to file
function saveComments(comments) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(comments, null, 2), "utf8");
}

// GET /api/comments - get all comments
app.get("/api/comments", (req, res) => {
  const comments = loadComments();
  res.json(comments);
});

// POST /api/comments - add a comment
app.post("/api/comments", (req, res) => {
  const { name, content, contact } = req.body;
  if (!name || !name.trim()) return res.status(400).json({ error: "请输入昵称" });
  if (!content || !content.trim()) return res.status(400).json({ error: "请输入评论内容" });

  const comments = loadComments();
  const now = new Date();
  const timeStr =
    now.getFullYear() +
    "-" +
    String(now.getMonth() + 1).padStart(2, "0") +
    "-" +
    String(now.getDate()).padStart(2, "0") +
    " " +
    String(now.getHours()).padStart(2, "0") +
    ":" +
    String(now.getMinutes()).padStart(2, "0");

  const newComment = {
    id: Date.now(),
    name: name.trim(),
    content: content.trim(),
    contact: (contact || "").trim(),
    time: timeStr,
  };

  comments.unshift(newComment);
  saveComments(comments);
  res.status(201).json(newComment);
});

// DELETE /api/comments/:id - delete a comment (admin only)
app.delete("/api/comments/:id", (req, res) => {
  const password = req.headers["x-admin-password"];
  if (password !== ADMIN_PASSWORD) {
    return res.status(403).json({ error: "密码错误" });
  }

  const id = parseInt(req.params.id);
  let comments = loadComments();
  const before = comments.length;
  comments = comments.filter((c) => c.id !== id);

  if (comments.length === before) {
    return res.status(404).json({ error: "评论不存在" });
  }

  saveComments(comments);
  res.json({ success: true });
});

// Serve the frontend (for local testing)
app.use(express.static(path.join(__dirname, "..")));

app.listen(PORT, "0.0.0.0", () => {
  console.log("========================================");
  console.log("  摸鱼少年的笔记分享站 - 评论区后端");
  console.log("  运行在: http://localhost:" + PORT);
  console.log("  API:    http://localhost:" + PORT + "/api/comments");
  console.log("========================================");
});
