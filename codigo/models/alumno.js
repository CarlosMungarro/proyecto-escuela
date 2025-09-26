"use strict"; 
const { Model } = require("sequelize"); 
module.exports = (sequelize, DataTypes) => { 
  class Alumno extends Model { 
    static associate(models) { 
      this.belongsTo(models.Carrera, { foreignKey: "id_carrera", as: 
"carrera" }); 
    } 
  } 
  Alumno.init({ 
    nombre: DataTypes.STRING, 
    id_carrera: DataTypes.INTEGER 
  }, { 
    sequelize, 
    modelName: "Alumno", 
    tableName: "alumno", 
    timestamps: false 
  }); 
  return Alumno; 
};