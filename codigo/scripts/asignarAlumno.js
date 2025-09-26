const { Alumno, sequelize } = require("../models"); 
async function asignarAlumno(alumnoId, carreraId) { 
try { 
await sequelize.authenticate(); 
await Alumno.update({ id_carrera: carreraId }, { where: { 
id: alumnoId } }); 
console.log(`Alumno ${alumnoId} asignado a carrera 
${carreraId}`); 
  } catch (err) { 
    console.error("Error:", err); 
  } finally { 
    await sequelize.close(); 
  } 
} 
 
// Cambia aquí los IDs 
asignarAlumno(3, 1); 