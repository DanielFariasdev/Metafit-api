const express = require('express');
const router = express.Router();

const treinoRoutes = require('./treinoRoutes');
const videoRoutes = require('./videoRoutes');
const suplementoRoutes = require('./suplementoRoutes');
const authRoutes = require('./authRoutes');

router.use('/treinos', treinoRoutes);
router.use('/videos', videoRoutes);
router.use('/suplementos', suplementoRoutes);
router.use('/auth', authRoutes);

module.exports = router;