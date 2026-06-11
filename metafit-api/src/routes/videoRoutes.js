const express = require('express');
const router = express.Router();
const videoController = require('../controllers/videoController');
const { autenticarAdmin } = require('../middlewares/auth');

router.get('/', videoController.getAll);
router.get('/:id', videoController.getById);
router.post('/', autenticarAdmin, videoController.criar);
router.put('/:id', autenticarAdmin, videoController.atualizar);
router.delete('/:id', autenticarAdmin, videoController.deletar);

module.exports = router;