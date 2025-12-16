const express = require("express");
const bcrypt = require("bcrypt");
const User = require("../models/User");
const router = express.Router();

// Panel admin
router.get("/panel", (req, res) => {
  if (!req.session.user || req.session.user.role !== "admin") {
    return res.redirect("/");
  }
  res.sendFile("admin.html", { root: "views" });
});

// Crear usuario común
router.post("/crear-usuario", async (req, res) => {
  const { username, password } = req.body;

  const hash = await bcrypt.hash(password, 10);

  await User.create({
    username,
    password: hash,
    role: "user"
  });

  res.send("Usuario creado correctamente <a href='/admin/panel'>Volver</a>");
});

module.exports = router;
