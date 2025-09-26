const { Alumno, Carrera, sequelize } = require("../models"); 
 
async function listarAlumnos() { 
  try { 
    await sequelize.authenticate(); 
    const alumnos = await Alumno.findAll({ include: { model: 
Carrera, as: "carrera" } }); 
 
    alumnos.forEach(a => { 
      console.log(`${a.id} - ${a.nombre} (Carrera: ${a.carrera ? 
a.carrera.nombre : "Sin asignar"})`); 
    }); 
  } catch (err) { 
    console.error("Error:", err); 
  } finally { 
    await sequelize.close(); 
  } 
} 
 
listarAlumnos(); 