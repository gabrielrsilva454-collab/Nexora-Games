// Leitura e gravação da biblioteca de jogos no armazenamento persistente

async function loadGames() {
    try {
        const res = await window.storage.get(STORAGE_KEY, false);
        games = res && res.value ? JSON.parse(res.value) : [];
    } catch (e) {
        games = [];
    }
    render();
}

async function saveGames() {
    try {
        await window.storage.set(STORAGE_KEY, JSON.stringify(games), false);
    } catch (e) {
        console.error('Falha ao salvar', e);
    }
}