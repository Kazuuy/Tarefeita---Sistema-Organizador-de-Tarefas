let tarefas = JSON.parse(localStorage.getItem('tarefas')) || [];
let filtroAtual = 'all';

function salvarDados() {
    localStorage.setItem('tarefas', JSON.stringify(tarefas));
    renderizarTarefas();
}

function renderizarTarefas() {
    const lista = document.getElementById('listaTarefas');
    const pesquisa = document.getElementById('campoPesquisa').value.toLowerCase();

    lista.innerHTML = '';

    let tarefasFiltradas = tarefas.filter(t =>
        t.nome.toLowerCase().includes(pesquisa)
    );

    if (filtroAtual === 'pending')
        tarefasFiltradas = tarefasFiltradas.filter(t => !t.concluida);

    if (filtroAtual === 'completed')
        tarefasFiltradas = tarefasFiltradas.filter(t => t.concluida);

    tarefasFiltradas.forEach(tarefa => {
        const card = document.createElement('div');
        card.className = 'cartao-tarefa';

        card.innerHTML = `
        <div>
            <h3 class="${tarefa.concluida ? 'tarefa-concluida' : ''}">${tarefa.nome}</h3>
            <p>${tarefa.prioridade} | ${tarefa.data || 'Sem data'}</p>
        </div>
        <div class="area-acoes">
            <button class="botao-concluir" onclick="alternarStatus(${tarefa.id})">✓</button>
            <button class="botao-editar" onclick="editarTarefa(${tarefa.id})">✎</button>
            <button class="botao-excluir" onclick="excluirTarefa(${tarefa.id})">🗑</button>
        </div>`;

        lista.appendChild(card);
    });

    document.getElementById('totalTarefas').textContent = tarefas.length;
    document.getElementById('tarefasPendentes').textContent = tarefas.filter(t => !t.concluida).length;
    document.getElementById('tarefasConcluidas').textContent = tarefas.filter(t => t.concluida).length;
}

document.getElementById('botaoAdicionar').addEventListener('click', () => {
    const nome = document.getElementById('nomeTarefa').value;

    if (!nome.trim()) return;

    tarefas.push({
        id: Date.now(),
        nome: nome,
        prioridade: document.getElementById('prioridadeTarefa').value,
        data: document.getElementById('dataTarefa').value,
        concluida: false
    });

    document.getElementById('nomeTarefa').value = '';
    salvarDados();
});

function alternarStatus(id) {
    tarefas = tarefas.map(t =>
        t.id === id ? { ...t, concluida: !t.concluida } : t
    );
    salvarDados();
}

function excluirTarefa(id) {
    tarefas = tarefas.filter(t => t.id !== id);
    salvarDados();
}

function editarTarefa(id) {
    const tarefa = tarefas.find(t => t.id === id);
    const novoNome = prompt('Editar tarefa:', tarefa.nome);

    if (novoNome) {
        tarefa.nome = novoNome;
        salvarDados();
    }
}

document.getElementById('campoPesquisa').addEventListener('input', renderizarTarefas);

document.querySelectorAll('.botao-menu').forEach(botao => {
    botao.addEventListener('click', () => {
        document.querySelectorAll('.botao-menu').forEach(b => b.classList.remove('ativo'));
        botao.classList.add('ativo');
        filtroAtual = botao.dataset.filtro;
        renderizarTarefas();
    });
});

renderizarTarefas();
