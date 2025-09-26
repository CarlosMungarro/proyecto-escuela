const { Carrera, Alumno, sequelize } = require("../models"); 
 
async function listarCarrerasConAlumnos() { 
  try { 
    await sequelize.authenticate(); 
    const carreras = await Carrera.findAll({ 
      include: { model: Alumno, as: "alumnos" } 
    }); 
 
    carreras.forEach(c => { 
      console.log(`Carrera: ${c.nombre} (ID: ${c.id})`); 
      if (c.alumnos.length === 0) { 
        console.log("  No tiene alumnos asignados"); 
      } else { 
        c.alumnos.forEach(a => { 
          console.log(`  - ${a.id} - ${a.nombre}`); 
        }); 
      } 
    }); 
  } catch (err) { 
    console.error("Error:", err); 
} finally { 
await sequelize.close(); 
} 
} 
listarCarrerasConAlumnos();