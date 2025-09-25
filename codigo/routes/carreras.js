const express = require("express");
const router = express.Router();
const { Carrera } = require("../models");

// Listar carreras
router.get("/", async (req, res) => {
  try {
    const carreras = await Carrera.findAll();
    res.json(carreras);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Agregar carrera
router.post("/", async (req, res) => {
  try {
    const { nombre } = req.body;
    await Carrera.create({ nombre });
    res.json({ msg: "Carrera agregada" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Actualizar carrera
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre } = req.body;
    await Carrera.update({ nombre }, { where: { id } });
    res.json({ msg: "Carrera actualizada" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Eliminar carrera
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    await Carrera.destroy({ where: { id } });
    res.json({ msg: "Carrera eliminada" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
