const { Alumno, Carrera, sequelize } = require("../models"); 
 
async function crearAlumnos() { 
  try { 
    await sequelize.authenticate(); 
    await sequelize.sync(); 
 
    const carrera1 = await Carrera.findOne({ where: { nombre: 
"Ingeniería en Software" } }); 
    const carrera2 = await Carrera.findOne({ where: { nombre: 
"Medicina" } }); 
 
    const alumno1 = await Alumno.create({ nombre: "Carlos", 
id_carrera: carrera1.id }); 
    const alumno2 = await Alumno.create({ nombre: "Ana", 
id_carrera: carrera2.id }); 
    const alumno3 = await Alumno.create({ nombre: "Eduardo", 
id_carrera: null }); 
 
    console.log("Alumnos creados:", alumno1.nombre, 
alumno2.nombre, alumno3.nombre); 
  } catch (err) { 
    console.error("Error:", err); 
  } finally { 
    await sequelize.close(); 
  } 
} 
 
crearAlumnos();