const express = require("express");
const router = express.Router();
const fs = require("fs");

const controller = require("../controllers/items.controller");

// CRUD
router.get("/items", controller.getItems);
router.get("/items/:id", controller.getItemById);
router.post("/items", controller.createItem);
router.put("/items/:id", controller.updateItem);
router.delete("/items/:id", controller.deleteItem);

// API externa
router.get("/usuarios", controller.getUsuarios);

// EDITAR (VISTA)
router.get("/edit/:id", (req, res) => {
    const data = JSON.parse(fs.readFileSync("data.json"));
    const item = data.find(i => i.id == req.params.id);

    if (!item) return res.send("No encontrado");

    res.render("edit", { item });
});

module.exports = router;