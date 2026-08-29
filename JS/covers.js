// Busca de capas de jogos na RAWG API, usada dentro do modal de adicionar/editar

let selectedCoverUrl = '';

async function searchCovers(){
  const query = document.getElementById('f-title').value.trim();
  const resultsBox = document.getElementById('coverResults');

  if(!query){
    resultsBox.innerHTML = `<div class="cover-msg">Digite o título do jogo antes de buscar.</div>`;
    return;
  }
  if(!RAWG_API_KEY || RAWG_API_KEY === 'COLE_SUA_CHAVE_AQUI'){
    resultsBox.innerHTML = `<div class="cover-msg">Configure sua chave da API no arquivo config.js para buscar capas.</div>`;
    return;
  }

  resultsBox.innerHTML = `<div class="cover-msg">Buscando...</div>`;

  try{
    const url = `https://api.rawg.io/api/games?key=${RAWG_API_KEY}&search=${encodeURIComponent(query)}&page_size=6`;
    const res = await fetch(url);
    const data = await res.json();
    const list = data.results || [];

    if(list.length === 0){
      resultsBox.innerHTML = `<div class="cover-msg">Nenhum resultado encontrado.</div>`;
      return;
    }

    resultsBox.innerHTML = list.map(g => `
      <div class="cover-option" data-cover="${g.background_image || ''}" data-name="${escapeHtml(g.name)}">
        ${g.background_image
          ? `<img src="${g.background_image}" alt="${escapeHtml(g.name)}">`
          : `<div class="cover-placeholder">Sem imagem</div>`}
        <span>${escapeHtml(g.name)}</span>
      </div>
    `).join('');

    resultsBox.querySelectorAll('.cover-option').forEach(opt=>{
      opt.addEventListener('click', ()=>{
        selectCover(opt.dataset.cover);
        resultsBox.querySelectorAll('.cover-option').forEach(o=>o.classList.remove('selected'));
        opt.classList.add('selected');
      });
    });
  }catch(e){
    resultsBox.innerHTML = `<div class="cover-msg">Erro ao buscar capas. Verifique sua conexão ou a chave da API.</div>`;
  }
}

function selectCover(url){
  selectedCoverUrl = url || '';
  const preview = document.getElementById('coverPreview');
  if(selectedCoverUrl){
    preview.innerHTML = `<img src="${selectedCoverUrl}" alt="Capa selecionada">`;
    preview.style.display = 'block';
  }else{
    preview.innerHTML = '';
    preview.style.display = 'none';
  }
}

function resetCoverSearch(){
  selectedCoverUrl = '';
  document.getElementById('coverResults').innerHTML = '';
  document.getElementById('coverPreview').innerHTML = '';
  document.getElementById('coverPreview').style.display = 'none';
}