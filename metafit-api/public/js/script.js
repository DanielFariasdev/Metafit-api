// ── 1. BUSCAR TREINOS DA API ──
async function carregarTreinos(categoria = 'todos') {
  const url = categoria === 'todos'
    ? '/api/treinos'
    : `/api/treinos?cat=${categoria}`;

  const res = await fetch(url);
  const treinos = await res.json();

  const grid = document.getElementById('treinos-grid');
  grid.innerHTML = '';

  treinos.forEach(treino => {
    grid.innerHTML += `
      <div class="treino-card">
        <div class="treino-icon">${treino.icone}</div>
        <div class="treino-info">
          <h4>${treino.nome}</h4>
          <p>${treino.descricao}</p>
          <div class="treino-meta">
            <span class="badge badge-green">${treino.categoria === 'casa' ? 'Casa' : 'Academia'}</span>
            <span class="badge badge-blue">${treino.nivel === 'iniciante' ? 'Iniciante' : 'Avancado'}</span>
          </div>
        </div>
      </div>
    `;
  });
}

// ── 2. BUSCAR VIDEOS DA API ──
async function carregarVideos() {
  const res = await fetch('/api/videos');
  const videos = await res.json();

  const grid = document.querySelector('.videos-grid');
  grid.innerHTML = '';

  videos.forEach(video => {
    grid.innerHTML += `
      <div class="video-card" onclick="window.open('https://www.youtube.com/watch?v=${video.youtube_id}', '_blank')">
        <div class="video-thumb" style="position:relative;">
          <img src="https://img.youtube.com/vi/${video.youtube_id}/hqdefault.jpg"
               style="width:100%;height:100%;object-fit:cover;position:absolute;top:0;left:0;"/>
        </div>
        <div class="video-body">
          <h4>${video.titulo}</h4>
          <p>${video.descricao}</p>
          <div class="video-meta">
            <span>▶ ${video.autor}</span>
            <span class="badge badge-green">${video.categoria === 'casa' ? 'Casa' : 'Academia'}</span>
          </div>
        </div>
      </div>
    `;
  });
}

// ── 3. BUSCAR SUPLEMENTOS DA API ──
async function carregarSuplementos() {
  const res = await fetch('/api/suplementos');
  const suplementos = await res.json();

  const grid = document.querySelector('.suplementos-grid');
  grid.innerHTML = '';

  suplementos.forEach(sup => {
    const estrelas = '★'.repeat(sup.rating) + '☆'.repeat(5 - sup.rating);
    grid.innerHTML += `
      <div class="suplemento-card">
        <div class="suplemento-icon">${sup.icone}</div>
        <h4>${sup.nome}</h4>
        <p>${sup.descricao}</p>
        <div class="suplemento-rating">${estrelas}</div>
        <a class="btn-suplemento" onclick="abrirSuplemento(${sup.id})">Ver guia</a>
      </div>
    `;
  });
}

// ── 4. FILTRO DE TREINOS ──
function filtrarTreinos(categoria, evento) {
  const botoes = document.querySelectorAll('.treino-tab');
  botoes.forEach(btn => btn.classList.remove('active'));
  evento.target.classList.add('active');
  carregarTreinos(categoria);
}

// ── 5. MODAL DE SUPLEMENTOS ──
async function abrirSuplemento(id) {
  const res = await fetch(`/api/suplementos/${id}`);
  const sup = await res.json();

  document.getElementById('sup-titulo').innerText = sup.nome;
  document.getElementById('sup-conteudo').innerHTML = sup.conteudo;
  document.getElementById('suplemento-overlay').classList.add('active');
}

function fecharSuplemento(evento, forced = false) {
  if (forced || evento.target.id === 'suplemento-overlay') {
    document.getElementById('suplemento-overlay').classList.remove('active');
  }
}

// ── 6. SCROLL REVEAL ──
function checarScroll() {
  const elementos = document.querySelectorAll('.reveal');
  elementos.forEach(el => {
    const posicao = el.getBoundingClientRect().top;
    const alturaJanela = window.innerHeight * 0.85;
    if (posicao < alturaJanela) {
      el.classList.add('visible');
    }
  });
}

window.addEventListener('scroll', checarScroll);

// ── 7. INICIALIZAR ──
window.addEventListener('load', () => {
  carregarTreinos();
  carregarVideos();
  carregarSuplementos();
  checarScroll();
}); 