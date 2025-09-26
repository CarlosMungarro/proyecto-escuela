const { Alumno, sequelize } = require("../models"); 
 
async function actualizarAlumno(id, nuevoNombre) { 
  try { 
await sequelize.authenticate(); 
await Alumno.update({ nombre: nuevoNombre }, { where: { id } 
}); 
console.log(`Alumno con ID ${id} actualizado a 
${nuevoNombre}`); 
} catch (err) { 
console.error("Error:", err); 
} finally { 
await sequelize.close(); 
} 
} 
// Cambia aquí el ID y el nuevo nombre 
actualizarAlumno(1, "Carlos M.");