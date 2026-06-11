const { Treino } = require('../models');

const getAll = async (req, res) => {
  try {
    const { cat } = req.query;
    const where = {};

    if (cat && cat !== 'todos') {
      if (cat === 'casa' || cat === 'academia') where.categoria = cat;
      if (cat === 'iniciante' || cat === 'avancado') where.nivel = cat;
    }

    const treinos = await Treino.findAll({ where });
    res.json(treinos);
  } catch (error) {
    res.status(500).json({ erro: 'Erro ao buscar treinos' });
  }
};

const getById = async (req, res) => {
  try {
    const treino = await Treino.findByPk(req.params.id);
    if (!treino) return res.status(404).json({ erro: 'Treino não encontrado' });
    res.json(treino);
  } catch (error) {
    res.status(500).json({ erro: 'Erro ao buscar treino' });
  }
};

const criar = async (req, res) => {
  try {
    const { nome, descricao, icone, categoria, nivel } = req.body;
    const treino = await Treino.create({ nome, descricao, icone, categoria, nivel });
    res.status(201).json(treino);
  } catch (error) {
    res.status(500).json({ erro: 'Erro ao criar treino' });
  }
};

const atualizar = async (req, res) => {
  try {
    const treino = await Treino.findByPk(req.params.id);
    if (!treino) return res.status(404).json({ erro: 'Treino não encontrado' });
    await treino.update(req.body);
    res.json(treino);
  } catch (error) {
    res.status(500).json({ erro: 'Erro ao atualizar treino' });
  }
};

const deletar = async (req, res) => {
  try {
    const treino = await Treino.findByPk(req.params.id);
    if (!treino) return res.status(404).json({ erro: 'Treino não encontrado' });
    await treino.destroy();
    res.json({ mensagem: 'Treino deletado com sucesso!' });
  } catch (error) {
    res.status(500).json({ erro: 'Erro ao deletar treino' });
  }
};

module.exports = { getAll, getById, criar, atualizar, deletar };