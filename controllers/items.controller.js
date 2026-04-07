const https = require("https");
const fs = require("fs");
const axios = require("axios");

const FILE = "data.json";

const readData = () => JSON.parse(fs.readFileSync(FILE));
const saveData = (data) => fs.writeFileSync(FILE, JSON.stringify(data, null, 2));

// GET
exports.getItems = (req, res) => res.json(readData());

exports.getItemById = (req, res) => {
    const item = readData().find(i => i.id == req.params.id);
    if (!item) return res.status(404).json({ error: "No encontrado" });
    res.json(item);
};

// CREATE
exports.createItem = (req, res) => {
    const { nombre, descripcion, ciclo, edad } = req.body;

    if (!nombre || !descripcion || !ciclo || !edad) {
        return res.status(400).send("Datos inválidos");
    }

    const data = readData();

    data.push({
        id: Date.now(),
        nombre,
        descripcion,
        ciclo,
        edad
    });

    saveData(data);
    res.redirect("/");
};

// UPDATE
exports.updateItem = (req, res) => {
    const { nombre, descripcion, ciclo, edad } = req.body;
    const data = readData();

    const index = data.findIndex(i => i.id == req.params.id);
    if (index === -1) return res.send("No encontrado");

    data[index] = { ...data[index], nombre, descripcion, ciclo, edad };

    saveData(data);
    res.redirect("/");
};

// DELETE
exports.deleteItem = (req, res) => {
    let data = readData();
    data = data.filter(i => i.id != req.params.id);

    saveData(data);
    res.redirect("/");
};

// API externa
exports.getUsuarios = async (req, res) => {
    try {
        const response = await axios.get(
            "https://jsonplaceholder.typicode.com/users",
            {
                httpsAgent: new https.Agent({
                    rejectUnauthorized: false // 👈 CLAVE
                })
            }
        );

        res.json(response.data);

    } catch (error) {
        console.log(error.message);
        res.status(500).json({
            error: "Error al consumir API",
            detalle: error.message
        });
    }
};
