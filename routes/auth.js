const express = require("express");
const bcrypt = require("bcrypt");
const User = require("../models/User");
const router = express.Router();

// Login
router.get("/", (req, res) => {
  res.sendFile("login.html", { root: "views" });
});

// Procesar login
router.post("/login", async (req, res) => {
  const { username, password } = req.body;

  const user = await User.findOne({ username });
  if (!user) return res.send("Usuario no existe");

  const ok = await bcrypt.compare(password, user.password);
  if (!ok) return res.send("Contraseña incorrecta");

  req.session.user = user;

  if (user.role === "admin") {
    res.redirect("/admin/panel");
  } else {
    res.redirect("/user");
  }
});

// Panel usuario común
router.get("/user", (req, res) => {
  if (!req.session.user || req.session.user.role !== "user") {
    return res.redirect("/");
  }
  res.sendFile("user.html", { root: "views" });
});

// Logout
router.get("/logout", (req, res) => {
  req.session.destroy(() => {
    res.redirect("/");
  });
});

module.exports = router;
