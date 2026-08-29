// Filtragem, ordenação e renderização da grade de jogos (cards)

function getFiltered() {
    let list = [...games];
    if (filters.search.trim()) {
        const q = filters.search.trim().toLowerCase();
        list = list.filter(g => g.title.toLowerCase().includes(q) || (g.platform || '').toLowerCase().includes(q));
    }
    if (filters.status !== 'todos') {
        list = list.filter(g => g.status === filters.status);
    }
    if (filters.favOnly) {
        list = list.filter(g => g.favorite);
    }
    if (filters.sort === 'title') {
        list.sort((a, b) => a.title.localeCompare(b.title));
    } else if (filters.sort === 'hours') {
        list.sort((a, b) => (Number(b.hours) || 0) - (Number(a.hours) || 0));
    } else {
        list.sort((a, b) => b.createdAt - a.createdAt);
    }
    return list;
}

function renderGrid() {
    const container = document.getElementById('gridContainer');
    const list = getFiltered();

    if (games.length === 0) {
        container.innerHTML = `<div class="empty"><h3>Sua biblioteca está vazia</h3><p>Adicione seu primeiro jogo para começar a acompanhar seu progresso.</p></div>`;
        return;
    }
    if (list.length === 0) {
        container.innerHTML = `<div class="empty"><h3>Nada por aqui</h3><p>Nenhum jogo corresponde aos filtros atuais.</p></div>`;
        return;
    }

    container.innerHTML = `<div class="grid">${list.map(g => `
    <div class="card">
      <div class="spine ${g.status}"></div>
      ${g.cover ? `<div class="card-cover"><img src="${g.cover}" alt="${escapeHtml(g.title)}" loading="lazy"></div>` : ''}
      <div class="card-top">
        <div>
          <div class="card-title">${escapeHtml(g.title)}</div>
          ${g.platform ? `<div class="card-platform">${escapeHtml(g.platform)}</div>` : ''}
        </div>
        <button class="star-btn ${g.favorite ? 'fav' : ''}" data-fav="${g.id}" aria-label="Favoritar">${g.favorite ? '★' : '☆'}</button>
      </div>
      <span class="badge ${g.status}">${STATUS_LABEL[g.status]}</span>
      <div class="card-hours">${Number(g.hours) || 0}<span> horas jogadas</span></div>
      ${g.note ? `<div class="card-note">${escapeHtml(g.note)}</div>` : ''}
      <div class="card-actions">
        <button class="btn btn-ghost" data-edit="${g.id}" style="flex:1;">Editar</button>
      </div>
    </div>
  `).join('')}</div>`;

    container.querySelectorAll('[data-fav]').forEach(btn => {
        btn.addEventListener('click', async () => {
            const g = games.find(x => x.id === btn.dataset.fav);
            if (g) { g.favorite = !g.favorite; await saveGames(); render(); }
        });
    });
    container.querySelectorAll('[data-edit]').forEach(btn => {
        btn.addEventListener('click', () => openModal(btn.dataset.edit));
    });
}

function render() {
    renderStats();
    renderGrid();
}