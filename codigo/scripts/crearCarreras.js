const { Carrera, sequelize } = require("../models"); 
 
async function crearCarreras() { 
  try { 
    await sequelize.authenticate(); 
    console.log("Conexión a la BD correcta"); 
 
    await sequelize.sync(); // No fuerza borrar tablas 
    const carrera1 = await Carrera.create({ nombre: "Ingeniería en Software" }); 
    const carrera2 = await Carrera.create({ nombre: "Medicina" 
}); 
 
    console.log("Carreras creadas:", carrera1.nombre, 
carrera2.nombre); 
  } catch (err) { 
    console.error("Error:", err); 
  } finally { 
    await sequelize.close(); 
  } 
} 
 
crearCarreras();