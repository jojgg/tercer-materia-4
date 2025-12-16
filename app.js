const express = require("express");
const mongoose = require("mongoose");
const session = require("express-session");
//npm install bcrypt mongoose mongodb express express-session instalar esta dependencia

const app = express();

mongoose.connect("mongodb+srv://mili:may@cluster0.9sgvvmf.mongodb.net/")
  .then(() => console.log("MongoDB conectado"))
  .catch(err => console.log(err));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(session({
  secret: "secreto123",
  resave: false,
  saveUninitialized: false
}));

app.use(express.static("public"));

app.use("/", require("./routes/auth"));
app.use("/admin", require("./routes/admin"));

app.listen(3000, () => {
  console.log("Servidor en http://localhost:3000");
});
