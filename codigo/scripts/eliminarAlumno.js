const { Alumno, sequelize } = require("../models"); 
 
async function eliminarAlumno(id) { 
  try { 
    await sequelize.authenticate(); 
    await Alumno.destroy({ where: { id } }); 
    console.log(`Alumno con ID ${id} eliminado`); 
  } catch (err) { 
    console.error("Error:", err); 
  } finally { 
    await sequelize.close(); 
  } 
} 
 
// Cambia aquí el ID del alumno a eliminar 
eliminarAlumno(2);