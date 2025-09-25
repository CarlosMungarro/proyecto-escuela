const express = require("express");
const router = express.Router();
const { Alumno, Carrera } = require("../models");

// Listar alumnos con su carrera
router.get("/", async (req, res) => {
  try {
    const alumnos = await Alumno.findAll({
      include: { model: Carrera, as: "carrera" }
    });
    res.json(alumnos);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Agregar alumno
router.post("/", async (req, res) => {
  try {
    const { nombre, id_carrera } = req.body;
    await Alumno.create({ nombre, id_carrera });
    res.json({ msg: "Alumno agregado" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Actualizar alumno
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, id_carrera } = req.body;
    await Alumno.update({ nombre, id_carrera }, { where: { id } });
    res.json({ msg: "Alumno actualizado" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Eliminar alumno
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    await Alumno.destroy({ where: { id } });
    res.json({ msg: "Alumno eliminado" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
