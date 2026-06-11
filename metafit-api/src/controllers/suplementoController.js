const { Suplemento } = require('../models');

const getAll = async (req, res) => {
  try {
    const suplementos = await Suplemento.findAll();
    res.json(suplementos);
  } catch (error) {
    res.status(500).json({ erro: 'Erro ao buscar suplementos' });
  }
};

const getById = async (req, res) => {
  try {
    const suplemento = await Suplemento.findByPk(req.params.id);
    if (!suplemento) return res.status(404).json({ erro: 'Suplemento não encontrado' });
    res.json(suplemento);
  } catch (error) {
    res.status(500).json({ erro: 'Erro ao buscar suplemento' });
  }
};

const criar = async (req, res) => {
  try {
    const { nome, descricao, icone, rating, conteudo } = req.body;
    const suplemento = await Suplemento.create({ nome, descricao, icone, rating, conteudo });
    res.status(201).json(suplemento);
  } catch (error) {
    res.status(500).json({ erro: 'Erro ao criar suplemento' });
  }
};

const atualizar = async (req, res) => {
  try {
    const suplemento = await Suplemento.findByPk(req.params.id);
    if (!suplemento) return res.status(404).json({ erro: 'Suplemento não encontrado' });
    await suplemento.update(req.body);
    res.json(suplemento);
  } catch (error) {
    res.status(500).json({ erro: 'Erro ao atualizar suplemento' });
  }
};

const deletar = async (req, res) => {
  try {
    const suplemento = await Suplemento.findByPk(req.params.id);
    if (!suplemento) return res.status(404).json({ erro: 'Suplemento não encontrado' });
    await suplemento.destroy();
    res.json({ mensagem: 'Suplemento deletado com sucesso!' });
  } catch (error) {
    res.status(500).json({ erro: 'Erro ao deletar suplemento' });
  }
};

module.exports = { getAll, getById, criar, atualizar, deletar };