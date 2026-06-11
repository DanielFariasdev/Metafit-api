const { Video } = require('../models');

const getAll = async (req, res) => {
  try {
    const videos = await Video.findAll();
    res.json(videos);
  } catch (error) {
    res.status(500).json({ erro: 'Erro ao buscar vídeos' });
  }
};

const getById = async (req, res) => {
  try {
    const video = await Video.findByPk(req.params.id);
    if (!video) return res.status(404).json({ erro: 'Vídeo não encontrado' });
    res.json(video);
  } catch (error) {
    res.status(500).json({ erro: 'Erro ao buscar vídeo' });
  }
};

const criar = async (req, res) => {
  try {
    const { titulo, descricao, autor, youtube_id, categoria, emoji } = req.body;
    const video = await Video.create({ titulo, descricao, autor, youtube_id, categoria, emoji });
    res.status(201).json(video);
  } catch (error) {
    res.status(500).json({ erro: 'Erro ao criar vídeo' });
  }
};

const atualizar = async (req, res) => {
  try {
    const video = await Video.findByPk(req.params.id);
    if (!video) return res.status(404).json({ erro: 'Vídeo não encontrado' });
    await video.update(req.body);
    res.json(video);
  } catch (error) {
    res.status(500).json({ erro: 'Erro ao atualizar vídeo' });
  }
};

const deletar = async (req, res) => {
  try {
    const video = await Video.findByPk(req.params.id);
    if (!video) return res.status(404).json({ erro: 'Vídeo não encontrado' });
    await video.destroy();
    res.json({ mensagem: 'Vídeo deletado com sucesso!' });
  } catch (error) {
    res.status(500).json({ erro: 'Erro ao deletar vídeo' });
  }
};

module.exports = { getAll, getById, criar, atualizar, deletar };