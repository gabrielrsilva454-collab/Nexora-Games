// Abertura, fechamento e ações do modal de adicionar/editar jogo

function openModal(id) {
    editingId = id || null;
    const overlay = document.getElementById('overlay');
    document.getElementById('err-title').classList.remove('show');

    resetCoverSearch();
    document.getElementById('coverResults').innerHTML = '';

    if (id) {
        const g = games.find(x => x.id === id);
        document.getElementById('modalTitle').textContent = 'Editar jogo';
        document.getElementById('f-title').value = g.title;
        document.getElementById('f-platform').value = g.platform || '';
        document.getElementById('f-status').value = g.status;
        document.getElementById('f-hours').value = g.hours || 0;
        document.getElementById('f-note').value = g.note || '';
        document.getElementById('f-fav').checked = !!g.favorite;
        document.getElementById('deleteBtn').style.display = 'inline-block';
        if (g.cover) { selectCover(g.cover); }
    } else {
        document.getElementById('modalTitle').textContent = 'Adicionar jogo';
        document.getElementById('f-title').value = '';
        document.getElementById('f-platform').value = '';
        document.getElementById('f-status').value = 'fila';
        document.getElementById('f-hours').value = '';
        document.getElementById('f-note').value = '';
        document.getElementById('f-fav').checked = false;
        document.getElementById('deleteBtn').style.display = 'none';
    }
    overlay.classList.add('show');
}

function closeModal() {
    document.getElementById('overlay').classList.remove('show');
    editingId = null;
}

async function handleSave() {
    const title = document.getElementById('f-title').value.trim();
    if (!title) {
        document.getElementById('err-title').classList.add('show');
        return;
    }
    document.getElementById('err-title').classList.remove('show');

    const data = {
        title,
        platform: document.getElementById('f-platform').value.trim(),
        status: document.getElementById('f-status').value,
        hours: Number(document.getElementById('f-hours').value) || 0,
        note: document.getElementById('f-note').value.trim(),
        favorite: document.getElementById('f-fav').checked,
        cover: selectedCoverUrl,
    };

    if (editingId) {
        const g = games.find(x => x.id === editingId);
        Object.assign(g, data);
    } else {
        games.push({ id: uid(), createdAt: Date.now(), ...data });
    }

    await saveGames();
    closeModal();
    render();
}

async function handleDelete() {
    if (!editingId) return;
    games = games.filter(g => g.id !== editingId);
    await saveGames();
    closeModal();
    render();
}