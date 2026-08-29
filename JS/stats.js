// Cálculo e renderização do painel de estatísticas

function computeStats() {
    const total = games.length;
    const totalHours = games.reduce((s, g) => s + (Number(g.hours) || 0), 0);
    const jogando = games.filter(g => g.status === 'jogando').length;
    const zerado = games.filter(g => g.status === 'zerado').length;
    const abandonado = games.filter(g => g.status === 'abandonado').length;
    const favs = games.filter(g => g.favorite).length;
    return { total, totalHours, jogando, zerado, abandonado, favs };
}

function renderStats() {
    const s = computeStats();
    const el = document.getElementById('statsRow');
    el.innerHTML = `
    <div class="stat-card"><div class="num">${s.total}</div><div class="lbl">Jogos na biblioteca</div></div>
    <div class="stat-card"><div class="num">${Math.round(s.totalHours * 10) / 10}</div><div class="lbl">Horas totais</div></div>
    <div class="stat-card"><div class="num">${s.jogando}</div><div class="lbl">Jogando agora</div></div>
    <div class="stat-card"><div class="num">${s.zerado}</div><div class="lbl">Zerados</div></div>
    <div class="stat-card"><div class="num">${s.abandonado}</div><div class="lbl">Abandonados</div></div>
    <div class="stat-card"><div class="num">${s.favs}</div><div class="lbl">Favoritos</div></div>
  `;
}