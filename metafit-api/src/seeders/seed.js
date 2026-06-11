require('dotenv').config();
const { sequelize, Treino, Video, Suplemento } = require('../models');

const seed = async () => {
  try {
    // Sincroniza e recria as tabelas
    await sequelize.sync({ force: true });
    console.log('Tabelas criadas!');

    // ── TREINOS ──
    await Treino.bulkCreate([
      {
        nome: 'Treino Full Body',
        descricao: 'Treino completo para o corpo todo sem equipamento, 3x por semana.',
        icone: '💪',
        categoria: 'casa',
        nivel: 'iniciante',
      },
      {
        nome: 'HIIT 20 min',
        descricao: 'Alta intensidade para queima de gordura e condicionamento cardiovascular.',
        icone: '🔥',
        categoria: 'casa',
        nivel: 'avancado',
      },
      {
        nome: 'Mobilidade e Core',
        descricao: 'Fortalecimento do core e mobilidade articular para prevenir lesões.',
        icone: '🧘',
        categoria: 'casa',
        nivel: 'iniciante',
      },
      {
        nome: 'ABC — Hipertrofia',
        descricao: 'Divisão clássica A/B/C para ganho de massa muscular. Ideal para iniciantes.',
        icone: '🏋️',
        categoria: 'academia',
        nivel: 'iniciante',
      },
      {
        nome: 'Push Pull Legs',
        descricao: 'Protocolo avançado 6x por semana para maximizar hipertrofia e força.',
        icone: '⚡',
        categoria: 'academia',
        nivel: 'avancado',
      },
      {
        nome: 'Força — 5x5',
        descricao: 'Programa de força baseado nos movimentos compostos fundamentais.',
        icone: '🎯',
        categoria: 'academia',
        nivel: 'avancado',
      },
    ]);
    console.log('Treinos inseridos!');

    // ── VÍDEOS ──
    await Video.bulkCreate([
      {
        titulo: 'Treino ABC Perfeito',
        descricao: 'Laércio Refundini revela como montar a divisão ABC ideal para hipertrofia máxima.',
        autor: 'Laércio Refundini',
        youtube_id: 'K7e3O30AKEs',
        categoria: 'academia',
        emoji: '🏋️',
      },
      {
        titulo: 'Melhor Treino em Casa',
        descricao: 'Laércio Refundini ensina o treino completo para fazer em casa sem equipamentos.',
        autor: 'Laércio Refundini',
        youtube_id: 'RLyWPZ9_wKQ',
        categoria: 'casa',
        emoji: '💪',
      },
      {
        titulo: 'HIIT 20min — 400 Calorias',
        descricao: 'Cardio HIIT intenso do Renan Gonçalves para queimar gordura em casa sem equipamento.',
        autor: 'Renan Gonçalves',
        youtube_id: 'p-9a0eNEACk',
        categoria: 'casa',
        emoji: '🔥',
      },
    ]);
    console.log('Vídeos inseridos!');

    // ── SUPLEMENTOS ──
    await Suplemento.bulkCreate([
      {
        nome: 'Whey Protein',
        descricao: 'O suplemento mais estudado e eficaz para síntese proteica e recuperação muscular.',
        icone: '🥛',
        rating: 5,
        conteudo: `<h5>O que é?</h5><p>A proteína do soro do leite é uma proteína de alto valor biológico, rica em aminoácidos essenciais como os BCAAs.</p><h5>Para que serve?</h5><p>Auxilia na hipertrofia, regeneração das fibras musculares pós-treino e no aporte diário de proteínas.</p><h5>Como tomar?</h5><ul><li><strong>Dose comum:</strong> 20g a 40g por dia.</li><li><strong>Momento:</strong> Pós-treino ou em qualquer refeição.</li></ul>`,
      },
      {
        nome: 'Creatina',
        descricao: 'Aumenta força, volume muscular e performance em treinos de alta intensidade.',
        icone: '⚡',
        rating: 5,
        conteudo: `<h5>O que é?</h5><p>Um composto de aminoácidos produzido pelo corpo e encontrado na carne vermelha, mas em baixas quantidades.</p><h5>Para que serve?</h5><p>Aumenta os estoques de fosfocreatina nos músculos, gerando mais ATP. Tradução: mais força e mais volume muscular.</p><h5>Como tomar?</h5><ul><li><strong>Dose diária:</strong> 3g a 5g todos os dias.</li><li><strong>Efeito acumulativo:</strong> O efeito surge após alguns dias/semanas.</li></ul>`,
      },
      {
        nome: 'Cafeína',
        descricao: 'Melhora foco, disposição e performance durante o treino com segurança.',
        icone: '☕',
        rating: 4,
        conteudo: `<h5>O que é?</h5><p>Um estimulante natural do sistema nervoso central amplamente utilizado como pré-treino.</p><h5>Para que serve?</h5><p>Reduz a percepção de esforço, aumenta o foco e pode auxiliar na queima de gordura.</p><h5>Como tomar?</h5><ul><li><strong>Dose comum:</strong> 100mg a 400mg, 30 a 45 min antes do treino.</li><li><strong>Cuidado:</strong> Evite nas 6 horas anteriores ao sono.</li></ul>`,
      },
      {
        nome: 'Ômega 3',
        descricao: 'Anti-inflamatório natural, melhora recuperação e saúde cardiovascular.',
        icone: '🌿',
        rating: 4,
        conteudo: `<h5>O que é?</h5><p>Um ácido graxo essencial composto por EPA e DHA, extraído de peixes de águas profundas.</p><h5>Para que serve?</h5><p>Poderoso anti-inflamatório. Melhora a saúde das articulações e protege o sistema cardiovascular.</p><h5>Como tomar?</h5><ul><li><strong>Dose comum:</strong> 1g a 3g de óleo de peixe por dia.</li><li><strong>Momento:</strong> Junto com as principais refeições.</li></ul>`,
      },
    ]);
    console.log('Suplementos inseridos!');

    console.log('Seed concluído com sucesso!');
    process.exit(0);
  } catch (error) {
    console.error('Erro no seed:', error);
    process.exit(1);
  }
};

seed();