// Vínculo de todos os event listeners e inicialização do app

document.getElementById('openAddBtn').addEventListener('click', () => openModal(null));
document.getElementById('cancelBtn').addEventListener('click', closeModal);
document.getElementById('saveBtn').addEventListener('click', handleSave);
document.getElementById('deleteBtn').addEventListener('click', handleDelete);
document.getElementById('searchCoverBtn').addEventListener('click', searchCovers);
document.getElementById('overlay').addEventListener('click', (e) => { if (e.target.id === 'overlay') closeModal(); });

document.getElementById('searchInput').addEventListener('input', (e) => { filters.search = e.target.value; renderGrid(); });
document.getElementById('statusFilter').addEventListener('change', (e) => { filters.status = e.target.value; renderGrid(); });
document.getElementById('sortSelect').addEventListener('change', (e) => { filters.sort = e.target.value; renderGrid(); });
document.getElementById('favChip').addEventListener('click', (e) => {
    filters.favOnly = !filters.favOnly;
    e.target.classList.toggle('active', filters.favOnly);
    renderGrid();
});

// Carrega os dados salvos e renderiza a tela inicial
loadGames();