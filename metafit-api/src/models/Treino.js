const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Treino = sequelize.define('Treino', {
  nome: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  descricao: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
  icone: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  categoria: {
    type: DataTypes.STRING, // 'casa' ou 'academia'
    allowNull: false,
  },
  nivel: {
    type: DataTypes.STRING, // 'iniciante' ou 'avancado'
    allowNull: false,
  },
}, {
  tableName: 'treinos',
  timestamps: true,
});

module.exports = Treino;