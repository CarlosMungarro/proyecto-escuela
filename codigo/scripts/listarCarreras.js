const { Carrera, sequelize } = require("../models"); 
 
async function listarCarreras() { 
  try { 
    await sequelize.authenticate(); 
    const carreras = await Carrera.findAll(); 
 
    carreras.forEach(c => { 
      console.log(`${c.id} - ${c.nombre}`); 
    }); 
  } catch (err) { 
    console.error("Error:", err); 
  } finally { 
    await sequelize.close(); 
  } 
}

listarCarreras(); 