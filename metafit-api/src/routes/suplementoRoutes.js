const express = require('express');
const router = express.Router();
const suplementoController = require('../controllers/suplementoController');
const { autenticarAdmin } = require('../middlewares/auth');

router.get('/', suplementoController.getAll);
router.get('/:id', suplementoController.getById);
router.post('/', autenticarAdmin, suplementoController.criar);
router.put('/:id', autenticarAdmin, suplementoController.atualizar);
router.delete('/:id', autenticarAdmin, suplementoController.deletar);

module.exports = router;