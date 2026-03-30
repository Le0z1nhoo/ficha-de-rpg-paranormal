// Classe para gerenciar personagens
class PersonagemManager {
    constructor() {
        this.chave = 'fichas-rpg-personagens';
        this.personagensAtivos = null;
        this.carregarPersonagens();
    }

    carregarPersonagens() {
        const dados = localStorage.getItem(this.chave);
        this.personagensAtivos = dados ? JSON.parse(dados) : [];
    }

    salvarPersonagens() {
        localStorage.setItem(this.chave, JSON.stringify(this.personagensAtivos));
    }

    criarPersonagem(dados) {
        const personagem = {
            id: Date.now().toString(),
            ...dados,
            dataCriacao: new Date().toISOString()
        };
        this.personagensAtivos.push(personagem);
        this.salvarPersonagens();
        return personagem;
    }

    obterPersonagem(id) {
        return this.personagensAtivos.find(p => p.id === id);
    }

    atualizarPersonagem(id, dados) {
        const index = this.personagensAtivos.findIndex(p => p.id === id);
        if (index !== -1) {
            this.personagensAtivos[index] = { ...this.personagensAtivos[index], ...dados };
            this.salvarPersonagens();
            return this.personagensAtivos[index];
        }
        return null;
    }

    deletarPersonagem(id) {
        this.personagensAtivos = this.personagensAtivos.filter(p => p.id !== id);
        this.salvarPersonagens();
    }

    obterTodos() {
        return this.personagensAtivos;
    }
}

const manager = new PersonagemManager();
let personagemEmEdicao = null;

// Inicializar app
function inicializarApp() {
    const urlParams = new URLSearchParams(window.location.hash.substring(1));
    const view = urlParams.get('view');
    const id = urlParams.get('id');

    if (view === 'ficha' && id) {
        renderizarFicha(id);
    } else {
        renderizarHub();
    }
}

// RENDERIZAR HUB
function renderizarHub() {
    const personagens = manager.obterTodos();
    const app = document.getElementById('app');

    app.innerHTML = `
        <div class="header">
            <h1>NOITE SEM FIM</h1>
            <p class="header-subtitle">Gerenciador de Fichas de RPG</p>
        </div>

        <div class="hub-container">
            <div class="hub-header">
                <h2>Seus Personagens</h2>
                <button class="btn btn-primary" onclick="abrirModalCriar()">
                    ➕ Criar Novo Personagem
                </button>
            </div>

            ${personagens.length === 0 ? `
                <div class="empty-state">
                    <div class="empty-state-icon">📋</div>
                    <h3>Nenhum personagem criado</h3>
                    <p>Clique em "Criar Novo Personagem" para começar sua jornada!</p>
                </div>
            ` : `
                <div class="cards-grid">
                    ${personagens.map(p => `
                        <div class="character-card">
                            <img src="${p.foto || 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22300%22 height=%22250%22%3E%3Crect fill=%22%231a1a1a%22 width=%22300%22 height=%22250%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 dominant-baseline=%22middle%22 text-anchor=%22middle%22 font-family=%22Arial%22 font-size=%2224%22 fill=%22%23666%22%3ESem foto%3C/text%3E%3C/svg%3E'}" class="card-foto" alt="${p.nome}">
                            <div class="card-content">
                                <div class="card-nome">${p.nome}</div>
                                <div class="card-profissao">${p.profissao}</div>
                                <div class="status-badges">
                                    <div class="status-badge badge-vida">
                                        ❤️ ${p.vida}/${p.vidaMaxima}
                                    </div>
                                    <div class="status-badge badge-sanidade">
                                        🧠 ${p.sanidade}/${p.sanidadeMaxima}
                                    </div>
                                </div>
                                <div class="card-actions">
                                    <button class="btn btn-primary btn-small" onclick="irParaFicha('${p.id}')">
                                        Abrir
                                    </button>
                                    <button class="btn btn-secondary btn-small" onclick="abrirModalEditar('${p.id}')">
                                        Editar
                                    </button>
                                    <button class="btn btn-danger btn-small" onclick="confirmarDelecao('${p.id}')">
                                        Excluir
                                    </button>
                                </div>
                            </div>
                        </div>
                    `).join('')}
                </div>
            `}
        </div>
    `;
}

// ABRIR MODAL DE CRIAÇÃO
function abrirModalCriar() {
    personagemEmEdicao = null;
    document.getElementById('modal-titulo').textContent = 'Criar Novo Personagem';
    document.getElementById('formulario-personagem').reset();
    document.getElementById('foto-preview').innerHTML = '';
    document.getElementById('modal-personagem').classList.remove('hidden');
}

// ABRIR MODAL DE EDIÇÃO
function abrirModalEditar(id) {
    const personagem = manager.obterPersonagem(id);
    if (!personagem) return;

    personagemEmEdicao = personagem;
    document.getElementById('modal-titulo').textContent = 'Editar Personagem';

    // Preencher formulário
    document.getElementById('nome').value = personagem.nome;
    document.getElementById('profissao').value = personagem.profissao;
    document.getElementById('idade').value = personagem.idade;
    document.getElementById('altura').value = personagem.altura;
    document.getElementById('vida-maxima').value = personagem.vidaMaxima;
    document.getElementById('sanidade-maxima').value = personagem.sanidadeMaxima;
    document.getElementById('for').value = personagem.atributos.FOR;
    document.getElementById('agi').value = personagem.atributos.AGI;
    document.getElementById('con').value = personagem.atributos.CON;
    document.getElementById('int').value = personagem.atributos.INT;
    document.getElementById('car').value = personagem.atributos.CAR;
    document.getElementById('per').value = personagem.atributos.PER;
    document.getElementById('tec').value = personagem.atributos.TEC;
    document.getElementById('origem').value = personagem.historia.origem || '';
    document.getElementById('objetivo').value = personagem.historia.objetivo || '';
    document.getElementById('eventos').value = personagem.historia.eventos || '';
    document.getElementById('terror').value = personagem.historia.terror || '';

    // Mostrar foto existente
    const preview = document.getElementById('foto-preview');
    if (personagem.foto) {
        preview.innerHTML = `<img src="${personagem.foto}" alt="Foto">`;
    }

    document.getElementById('modal-personagem').classList.remove('hidden');
}

// FECHAR MODAL
function fecharModal() {
    document.getElementById('modal-personagem').classList.add('hidden');
    personagemEmEdicao = null;
}

// SALVAR PERSONAGEM
function salvarPersonagem(event) {
    event.preventDefault();

    const foto = document.getElementById('foto').files[0];
    let fotoData = personagemEmEdicao?.foto || null;

    if (foto) {
        const reader = new FileReader();
        reader.onload = (e) => {
            fotoData = e.target.result;
            finalizarSalvamento(fotoData);
        };
        reader.readAsDataURL(foto);
    } else {
        finalizarSalvamento(fotoData);
    }
}

function finalizarSalvamento(fotoData) {
    const dados = {
        nome: document.getElementById('nome').value,
        profissao: document.getElementById('profissao').value,
        idade: parseInt(document.getElementById('idade').value),
        altura: parseInt(document.getElementById('altura').value),
        foto: fotoData,
        vidaMaxima: parseInt(document.getElementById('vida-maxima').value),
        vida: personagemEmEdicao?.vida || parseInt(document.getElementById('vida-maxima').value),
        sanidadeMaxima: parseInt(document.getElementById('sanidade-maxima').value),
        sanidade: personagemEmEdicao?.sanidade || parseInt(document.getElementById('sanidade-maxima').value),
        atributos: {
            FOR: parseInt(document.getElementById('for').value),
            AGI: parseInt(document.getElementById('agi').value),
            CON: parseInt(document.getElementById('con').value),
            INT: parseInt(document.getElementById('int').value),
            CAR: parseInt(document.getElementById('car').value),
            PER: parseInt(document.getElementById('per').value),
            TEC: parseInt(document.getElementById('tec').value),
        },
        historia: {
            origem: document.getElementById('origem').value,
            objetivo: document.getElementById('objetivo').value,
            eventos: document.getElementById('eventos').value,
            terror: document.getElementById('terror').value,
        },
        notas: personagemEmEdicao?.notas || '',
        inventario: personagemEmEdicao?.inventario || [],
    };

    if (personagemEmEdicao) {
        manager.atualizarPersonagem(personagemEmEdicao.id, dados);
    } else {
        manager.criarPersonagem(dados);
    }

    fecharModal();
    renderizarHub();
}

// DELETAR PERSONAGEM
function confirmarDelecao(id) {
    if (confirm('Tem certeza que deseja deletar este personagem?')) {
        manager.deletarPersonagem(id);
        renderizarHub();
    }
}

// IR PARA FICHA
function irParaFicha(id) {
    window.location.hash = `#view=ficha&id=${id}`;
    renderizarFicha(id);
}

// RENDERIZAR FICHA
function renderizarFicha(id) {
    const personagem = manager.obterPersonagem(id);
    if (!personagem) {
        renderizarHub();
        return;
    }

    const app = document.getElementById('app');

    app.innerHTML = `
        <div class="header">
            <h1>NOITE SEM FIM</h1>
            <p class="header-subtitle">Ficha de Personagem</p>
        </div>

        <div class="ficha-container">
            <div class="ficha-toolbar">
                <button class="btn btn-secondary" onclick="voltarHub()">← Voltar</button>
                <button class="btn btn-secondary" onclick="abrirModalEditar('${id}')">✏️ Editar</button>
                <button class="btn btn-danger" onclick="confirmarDelecao('${id}')">🗑️ Deletar</button>
            </div>

            <div class="ficha-header">
                <div class="ficha-header-info">
                    <h2>${personagem.nome}</h2>
                    <div class="ficha-profissao">${personagem.profissao}</div>
                    <div class="ficha-detalhes">
                        <div class="detalhe-box">
                            <div class="detalhe-label">Idade</div>
                            <div class="detalhe-valor">${personagem.idade} anos</div>
                        </div>
                        <div class="detalhe-box">
                            <div class="detalhe-label">Altura</div>
                            <div class="detalhe-valor">${personagem.altura} cm</div>
                        </div>
                    </div>
                </div>
                ${personagem.foto ? `<img src="${personagem.foto}" class="ficha-foto" alt="${personagem.nome}">` : ''}
            </div>

            ${renderizarStatusSection(personagem)}
            ${renderizarAtributosSection(personagem)}
            ${renderizarHistoriaSection(personagem)}
            ${renderizarInventarioSection(personagem)}
            ${renderizarNotasSection(personagem)}
        </div>
    `;
}

// RENDERIZAR SEÇÃO DE STATUS
function renderizarStatusSection(personagem) {
    return `
        <div class="status-section">
            <h3>Status</h3>

            <div class="status-bar">
                <div class="status-header">
                    <span class="status-label">❤️ Vida</span>
                    <span class="status-valor status-valor-vida">${personagem.vida}/${personagem.vidaMaxima}</span>
                </div>
                <div class="barra-container">
                    <div class="barra-fundo">
                        <div class="barra-preenchida" style="width: ${(personagem.vida / personagem.vidaMaxima) * 100}%; background: linear-gradient(90deg, rgb(231, 76, 60) 0%, rgb(192, 57, 43) 100%);"></div>
                    </div>
                    <div class="status-buttons">
                        <button class="btn btn-danger btn-small" onclick="alterarVida('${personagem.id}', -1)">−</button>
                        <button class="btn btn-primary btn-small" onclick="alterarVida('${personagem.id}', 1)">+</button>
                    </div>
                </div>
            </div>

            <div class="status-bar">
                <div class="status-header">
                    <span class="status-label">🧠 Sanidade</span>
                    <span class="status-valor status-valor-sanidade">${personagem.sanidade}/${personagem.sanidadeMaxima}</span>
                </div>
                <div class="barra-container">
                    <div class="barra-fundo">
                        <div class="barra-preenchida sanidade" style="width: ${(personagem.sanidade / personagem.sanidadeMaxima) * 100}%; background: linear-gradient(90deg, rgb(155, 89, 182) 0%, rgb(125, 60, 152) 100%);"></div>
                    </div>
                    <div class="status-buttons">
                        <button class="btn btn-danger btn-small" onclick="alterarSanidade('${personagem.id}', -1)">−</button>
                        <button class="btn btn-primary btn-small" onclick="alterarSanidade('${personagem.id}', 1)">+</button>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// ALTERNAR VIDA
function alterarVida(id, valor) {
    const personagem = manager.obterPersonagem(id);
    if (personagem) {
        const novaVida = Math.max(0, Math.min(personagem.vidaMaxima, personagem.vida + valor));
        manager.atualizarPersonagem(id, { vida: novaVida });
        renderizarFicha(id);
    }
}

// ALTERNAR SANIDADE
function alterarSanidade(id, valor) {
    const personagem = manager.obterPersonagem(id);
    if (personagem) {
        const novaSanidade = Math.max(0, Math.min(personagem.sanidadeMaxima, personagem.sanidade + valor));
        manager.atualizarPersonagem(id, { sanidade: novaSanidade });
        renderizarFicha(id);
    }
}

// RENDERIZAR SEÇÃO DE ATRIBUTOS
function renderizarAtributosSection(personagem) {
    const atributos = [
        { nome: 'FOR', label: 'Força' },
        { nome: 'AGI', label: 'Agilidade' },
        { nome: 'CON', label: 'Constituição' },
        { nome: 'INT', label: 'Inteligência' },
        { nome: 'CAR', label: 'Carisma' },
        { nome: 'PER', label: 'Percepção' },
        { nome: 'TEC', label: 'Tecnologia' },
    ];

    return `
        <div class="atributos-section">
            <h3>Atributos Principais</h3>
            <div class="atributos-grid">
                ${atributos.map(attr => `
                    <div class="atributo-box">
                        <div class="atributo-nome">${attr.nome}</div>
                        <div class="atributo-nome" style="font-size: 0.75em; color: var(--cor-texto-secundaria);">${attr.label}</div>
                        <div class="atributo-valor">${personagem.atributos[attr.nome]}</div>
                        <div class="atributo-botoes">
                            <button class="btn btn-danger btn-small" onclick="alterarAtributo('${personagem.id}', '${attr.nome}', -1)">−</button>
                            <button class="btn btn-primary btn-small" onclick="alterarAtributo('${personagem.id}', '${attr.nome}', 1)">+</button>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
}

// ALTERAR ATRIBUTO
function alterarAtributo(id, atributo, valor) {
    const personagem = manager.obterPersonagem(id);
    if (personagem) {
        const novoValor = Math.max(1, Math.min(20, personagem.atributos[atributo] + valor));
        personagem.atributos[atributo] = novoValor;
        manager.atualizarPersonagem(id, { atributos: personagem.atributos });
        renderizarFicha(id);
    }
}

// RENDERIZAR SEÇÃO DE HISTÓRIA
function renderizarHistoriaSection(personagem) {
    return `
        <div class="historia-section">
            <h3>História</h3>
            <div class="historia-grid">
                <div class="historia-box">
                    <div class="historia-label">Origem</div>
                    <textarea class="historia-texto" placeholder="De onde vem seu personagem?" onchange="salvarHistoria('${personagem.id}', 'origem', this.value)">${personagem.historia.origem || ''}</textarea>
                </div>
                <div class="historia-box">
                    <div class="historia-label">Objetivo Atual</div>
                    <textarea class="historia-texto" placeholder="Qual é seu objetivo?" onchange="salvarHistoria('${personagem.id}', 'objetivo', this.value)">${personagem.historia.objetivo || ''}</textarea>
                </div>
                <div class="historia-box">
                    <div class="historia-label">Eventos Marcantes</div>
                    <textarea class="historia-texto" placeholder="Que eventos marcaram sua vida?" onchange="salvarHistoria('${personagem.id}', 'eventos', this.value)">${personagem.historia.eventos || ''}</textarea>
                </div>
                <div class="historia-box">
                    <div class="historia-label">Relação com o Terror</div>
                    <textarea class="historia-texto" placeholder="Como você se relaciona com o paranormal?" onchange="salvarHistoria('${personagem.id}', 'terror', this.value)">${personagem.historia.terror || ''}</textarea>
                </div>
            </div>
        </div>
    `;
}

// SALVAR HISTÓRIA
function salvarHistoria(id, campo, valor) {
    const personagem = manager.obterPersonagem(id);
    if (personagem) {
        personagem.historia[campo] = valor;
        manager.atualizarPersonagem(id, { historia: personagem.historia });
    }
}

// RENDERIZAR SEÇÃO DE INVENTÁRIO
function renderizarInventarioSection(personagem) {
    return `
        <div class="inventario-section">
            <h3>Inventário</h3>
            <div class="inventario-header">
                <button class="btn btn-primary btn-small" onclick="abrirModalItem('${personagem.id}')">➕ Adicionar Item</button>
            </div>
            <div class="inventario-items">
                ${personagem.inventario.length === 0 ? '<p style="color: var(--cor-texto-secundaria); text-align: center; padding: 20px;">Nenhum item no inventário</p>' : ''}
                ${personagem.inventario.map((item, index) => `
                    <div class="item-card">
                        <div class="item-info">
                            <div class="item-nome">${item.nome}</div>
                            <div class="item-descricao">${item.descricao}</div>
                            <div class="item-tipo">${item.tipo}</div>
                        </div>
                        <div class="item-quantidade">
                            <div style="font-weight: 600; color: var(--cor-acento);">Qtd: ${item.quantidade}</div>
                            <div style="display: flex; gap: 5px;">
                                <button class="btn btn-danger btn-small" onclick="alterarQuantidadeItem('${personagem.id}', ${index}, -1)">−</button>
                                <button class="btn btn-primary btn-small" onclick="alterarQuantidadeItem('${personagem.id}', ${index}, 1)">+</button>
                            </div>
                        </div>
                        <div class="item-actions">
                            <button class="btn btn-secondary btn-small" onclick="editarItem('${personagem.id}', ${index})">✏️</button>
                            <button class="btn btn-danger btn-small" onclick="removerItem('${personagem.id}', ${index})">🗑️</button>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
}

// RENDERIZAR SEÇÃO DE NOTAS
function renderizarNotasSection(personagem) {
    return `
        <div class="notas-section">
            <h3>Anotações</h3>
            <textarea class="notas-texto" placeholder="Registre suas anotações aqui..." onchange="salvarNotas('${personagem.id}', this.value)">${personagem.notas || ''}</textarea>
        </div>
    `;
}

// SALVAR NOTAS
function salvarNotas(id, valor) {
    const personagem = manager.obterPersonagem(id);
    if (personagem) {
        manager.atualizarPersonagem(id, { notas: valor });
    }
}

// GERENCIAR ITENS
function abrirModalItem(id) {
    const nome = prompt('Nome do item:');
    if (nome === null) return;

    const descricao = prompt('Descrição:');
    if (descricao === null) return;

    const quantidade = parseInt(prompt('Quantidade:', '1'));
    if (isNaN(quantidade) || quantidade < 1) return;

    const tipos = ['Arma', 'Ferramenta', 'Documento', 'Item paranormal', 'Consumível', 'Equipamento'];
    let tipo = prompt(`Tipo (${tipos.join(', ')}):`, tipos[0]);
    if (!tipos.includes(tipo)) tipo = tipos[0];

    const personagem = manager.obterPersonagem(id);
    if (personagem) {
        personagem.inventario.push({ nome, descricao, quantidade, tipo });
        manager.atualizarPersonagem(id, { inventario: personagem.inventario });
        renderizarFicha(id);
    }
}

function alterarQuantidadeItem(id, index, valor) {
    const personagem = manager.obterPersonagem(id);
    if (personagem) {
        const novaQtd = personagem.inventario[index].quantidade + valor;
        if (novaQtd > 0) {
            personagem.inventario[index].quantidade = novaQtd;
            manager.atualizarPersonagem(id, { inventario: personagem.inventario });
            renderizarFicha(id);
        }
    }
}

function removerItem(id, index) {
    if (confirm('Remover este item?')) {
        const personagem = manager.obterPersonagem(id);
        if (personagem) {
            personagem.inventario.splice(index, 1);
            manager.atualizarPersonagem(id, { inventario: personagem.inventario });
            renderizarFicha(id);
        }
    }
}

function editarItem(id, index) {
    const personagem = manager.obterPersonagem(id);
    if (personagem) {
        const item = personagem.inventario[index];
        const novoNome = prompt('Novo nome:', item.nome);
        if (novoNome === null) return;

        const novaDesc = prompt('Nova descrição:', item.descricao);
        if (novaDesc === null) return;

        item.nome = novoNome;
        item.descricao = novaDesc;
        manager.atualizarPersonagem(id, { inventario: personagem.inventario });
        renderizarFicha(id);
    }
}

// VOLTAR PARA HUB
function voltarHub() {
    window.location.hash = '#';
    renderizarHub();
}

// GERENCIAR FOTO NO FORMULÁRIO
document.addEventListener('change', (e) => {
    if (e.target.id === 'foto' && e.target.files.length > 0) {
        const reader = new FileReader();
        reader.onload = (evt) => {
            document.getElementById('foto-preview').innerHTML = `<img src="${evt.target.result}" alt="Preview">`;
        };
        reader.readAsDataURL(e.target.files[0]);
    }
});

// MONITORAR HASH CHANGES
window.addEventListener('hashchange', () => {
    const urlParams = new URLSearchParams(window.location.hash.substring(1));
    const view = urlParams.get('view');
    const id = urlParams.get('id');

    if (view === 'ficha' && id) {
        renderizarFicha(id);
    } else {
        renderizarHub();
    }
});

// Inicializar
window.addEventListener('DOMContentLoaded', inicializarApp);

// Salvar edições de história em tempo real
document.addEventListener('input', (e) => {
    if (e.target.classList.contains('historia-texto')) {
        // Auto-save em 1 segundo
        clearTimeout(e.target.saveTimeout);
        e.target.saveTimeout = setTimeout(() => {
            e.target.dispatchEvent(new Event('change'));
        }, 1000);
    }
    if (e.target.classList.contains('notas-texto')) {
        // Auto-save em 1 segundo
        clearTimeout(e.target.saveTimeout);
        e.target.saveTimeout = setTimeout(() => {
            e.target.dispatchEvent(new Event('change'));
        }, 1000);
    }
});
