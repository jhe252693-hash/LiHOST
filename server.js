const express = require("express");
const multer = require("multer");
const path = require("path");

const app = express();
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static("public"));
app.use("/files", express.static("uploads"));

// In-memory users (username/password)
let users = [{ username: "admin", password: "admin" }];

// Admin fixed credentials (as requested)
const ADMIN_USER = "DAMAR";
const ADMIN_PASS = "111MARWAN111";

const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname)
});
const upload = multer({ storage });

app.post("/register", (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) return res.send("Missing fields");
  users.push({ username, password });
  res.redirect("/login.html");
});

app.post("/login", (req, res) => {
  const { username, password } = req.body;
  const u = users.find(x => x.username === username && x.password === password);
  if (!u) return res.send("Invalid login");
  res.redirect("/dashboard.html");
});

app.post("/admin-login", (req, res) => {
  const { username, password } = req.body;
  if (username === ADMIN_USER && password === ADMIN_PASS) {
    res.redirect("/admin.html");
  } else {
    res.send("Admin access denied");
  }
});

app.post("/upload", upload.single("file"), (req, res) => {
  res.send(`<h2>Uploaded</h2><a href="/files/${req.file.filename}">Download</a>`);
});

app.listen(3000, () => console.log("LiHost running on http://localhost:3000"));