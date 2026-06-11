const sequelize = require('../config/database');
const Treino = require('./Treino');
const Video = require('./Video');
const Suplemento = require('./Suplemento');
const Usuario = require('./Usuario');

module.exports = { sequelize, Treino, Video, Suplemento, Usuario };