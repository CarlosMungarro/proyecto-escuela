"use strict"; 
const { Model } = require("sequelize"); 
module.exports = (sequelize, DataTypes) => { 
  class Carrera extends Model { 
    static associate(models) { 
      this.hasMany(models.Alumno, { foreignKey: "id_carrera", as: 
"alumnos" }); 
    } 
  } 
  Carrera.init({ 
    nombre: DataTypes.STRING 
  }, { 
    sequelize, 
    modelName: "Carrera", 
    tableName: "carrera", 
    timestamps: false 
  }); 
  return Carrera; 
};