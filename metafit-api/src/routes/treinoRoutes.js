const express = require('express');
const router = express.Router();
const treinoController = require('../controllers/treinoController');
const { autenticarAdmin } = require('../middlewares/auth');

router.get('/', treinoController.getAll);
router.get('/:id', treinoController.getById);
router.post('/', autenticarAdmin, treinoController.criar);
router.put('/:id', autenticarAdmin, treinoController.atualizar);
router.delete('/:id', autenticarAdmin, treinoController.deletar);

module.exports = router;