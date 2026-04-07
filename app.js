const express = require("express");
const app = express();
const path = require("path");
const methodOverride = require("method-override");
const fs = require("fs");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static("public"));

const itemsRoutes = require("./routes/items.routes");

// 🔥 IMPORTANTE (SIN /api)
app.use("/", itemsRoutes);

// Página principal
app.get("/", (req, res) => {
  const data = JSON.parse(fs.readFileSync("data.json"));
  res.render("index", { items: data });
});

app.listen(3000, () => {
  console.log("Servidor en http://localhost:3000");
});