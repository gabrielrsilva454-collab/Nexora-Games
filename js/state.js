// Estado global do app e constantes compartilhadas entre os outros arquivos JS

const STORAGE_KEY = 'nexora-games-library';

const STATUS_LABEL = {
    jogando: 'Jogando',
    zerado: 'Zerado',
    abandonado: 'Abandonado',
    fila: 'Fila'
};

let games = [];
let editingId = null;
let filters = { search: '', status: 'todos', sort: 'recent', favOnly: false };

function uid() {
    return 'g_' + Date.now() + '_' + Math.random().toString(36).slice(2, 8);
}

function escapeHtml(str) {
    const d = document.createElement('div');
    d.innerText = str || '';
    return d.innerHTML;
}