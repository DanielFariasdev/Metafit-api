const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Suplemento = sequelize.define('Suplemento', {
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
  rating: {
    type: DataTypes.INTEGER, // 1 a 5
    allowNull: false,
  },
  conteudo: {
    type: DataTypes.TEXT, // conteúdo do guia em HTML
    allowNull: false,
  },
}, {
  tableName: 'suplementos',
  timestamps: true,
});

module.exports = Suplemento;