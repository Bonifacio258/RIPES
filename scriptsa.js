// scripts.js — Frontend do Portal RIPES
const API_URL = "http://localhost:3000/api";

// ── Inicialização ──────────────────────────────────────────────
async function init() {
    await carregarDropdownInstituicoes();
}

// ── Dropdown Rede de Instituições ─────────────────────────────
async function carregarDropdownInstituicoes() {
    const dropdown = document.getElementById('lista-instituicoes-dropdown');
    if (!dropdown) return;

    try {
        const res  = await fetch(`${API_URL}/instituicoes`);
        const data = await res.json();

        if (!data.length) {
            dropdown.innerHTML = '<p class="text-gray-400 text-sm col-span-3">Nenhuma instituição cadastrada.</p>';
            return;
        }

        dropdown.innerHTML = data.map(inst => `
            <a href="${inst.website || '#'}"
               target="${inst.website ? '_blank' : '_self'}"
               class="inst-card flex flex-col p-3 rounded-lg border border-gray-100 hover:border-[#6D1F26] hover:bg-red-50 transition cursor-pointer no-underline">
                <span class="sigla text-xs font-black text-[#6D1F26] uppercase">${inst.sigla}</span>
                <span class="nome text-xs text-gray-600 mt-1 leading-tight">
                    ${inst.nome_oficial.length > 30 ? inst.nome_oficial.substring(0, 30) + '…' : inst.nome_oficial}
                </span>
                <span class="text-[10px] text-gray-400 mt-1">${inst.pais}</span>
            </a>
        `).join('');
    } catch (err) {
        console.error("Erro ao carregar instituições:", err);
        dropdown.innerHTML = '<p class="text-red-400 text-sm col-span-3">Erro ao carregar. Servidor rodando?</p>';
    }
}

// ── Navegação entre seções ─────────────────────────────────────
async function navegar(sessao, btn) {
    const display = document.getElementById('main-display');

    // Marca o botão ativo
    if (btn) {
        document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
    }

    // Spinner de carregamento
    display.innerHTML = `
        <div class="text-center py-20">
            <i class="fas fa-spinner fa-spin text-3xl text-[#6D1F26]"></i>
            <p class="text-gray-400 text-sm mt-3">Carregando…</p>
        </div>`;

    try {
        const res = await fetch(`${API_URL}/conteudo/${sessao}`);

        if (!res.ok) {
            display.innerHTML = `
                <div class="text-center py-20 text-gray-400">
                    <i class="fas fa-file-circle-question text-4xl mb-4"></i>
                    <p>Conteúdo "<strong>${sessao}</strong>" não encontrado no banco de dados.</p>
                    <p class="text-xs mt-2">Verifique se a tabela <code>conteudos</code> tem a chave <code>${sessao}</code>.</p>
                </div>`;
            return;
        }

        const data = await res.json();
        display.innerHTML = `
            <div class="fade-in">
                <h1 class="text-3xl font-black text-[#6D1F26] mb-6 border-l-8 border-[#6D1F26] pl-4 uppercase italic">
                    ${data.titulo}
                </h1>
                <div class="text-justify leading-relaxed text-gray-700">
                    ${data.html_content}
                </div>
            </div>`;
    } catch (err) {
        display.innerHTML = `
            <div class="text-center py-20 text-red-400">
                <i class="fas fa-plug-circle-xmark text-4xl mb-4"></i>
                <p>Não foi possível conectar ao servidor.</p>
                <p class="text-xs mt-2">Verifique se o Node.js está rodando: <code>node server.js</code></p>
            </div>`;
    }
}

// ── Comunicação / Notícias ─────────────────────────────────────
async function mostrarComunicacao(btn) {
    const display = document.getElementById('main-display');
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');

    display.innerHTML = `
        <div class="text-center py-20">
            <i class="fas fa-spinner fa-spin text-3xl text-[#6D1F26]"></i>
        </div>`;

    try {
        const res  = await fetch(`${API_URL}/noticias`);
        const data = await res.json();

        let html = `<h1 class="text-3xl font-black text-[#6D1F26] mb-8 border-l-8 border-[#6D1F26] pl-4 uppercase italic">
            Notícias e Comunicação
        </h1>`;

        if (!data.length) {
            html += `<p class="text-gray-400">Nenhuma notícia publicada no momento.</p>`;
        } else {
            data.forEach(n => {
                const data_fmt = new Date(n.data_postagem).toLocaleDateString('pt-BR', {
                    year: 'numeric', month: 'long', day: 'numeric'
                });
                html += `
                    <div class="mb-8 p-6 bg-gray-50 rounded-xl border-l-4 border-[#6D1F26]">
                        <h2 class="text-xl font-bold text-[#6D1F26]">${n.titulo}</h2>
                        <p class="text-xs text-gray-400 mb-3">${data_fmt}</p>
                        <div class="text-gray-600 leading-relaxed">${n.html_content}</div>
                    </div>`;
            });
        }
        display.innerHTML = html;
    } catch (e) {
        display.innerHTML = `<p class="text-red-400">Erro ao carregar notícias. Servidor rodando?</p>`;
    }
}

// ── Pesquisa ───────────────────────────────────────────────────
async function executarPesquisa(termo) {
    if (!termo || !termo.trim()) return;
    const display = document.getElementById('main-display');

    // Remove active de todos os botões
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));

    display.innerHTML = `
        <div class="text-center py-20">
            <i class="fas fa-search fa-spin text-3xl text-[#6D1F26]"></i>
            <p class="text-gray-400 text-sm mt-3">Buscando por "<strong>${termo}</strong>"…</p>
        </div>`;

    try {
        const res  = await fetch(`${API_URL}/pesquisa?q=${encodeURIComponent(termo)}`);
        const data = await res.json();

        let html = `
            <h1 class="text-2xl font-bold text-[#6D1F26] mb-6 border-b-2 border-[#6D1F26] pb-2 uppercase">
                Resultados para: "${termo}"
            </h1>
            <div class="grid gap-4">`;

        if (!data.length) {
            html += `<p class="text-gray-400 py-10 text-center">Nenhum resultado encontrado.</p>`;
        } else {
            data.forEach(r => {
                const onclick = r.tipo === 'Conteúdo'
                    ? `navegar('${r.id}', null)`
                    : r.tipo === 'Notícia'
                        ? `mostrarComunicacao(null)`
                        : ``;
                html += `
                    <div class="p-4 border rounded-lg hover:border-[#6D1F26] bg-white cursor-pointer transition"
                         onclick="${onclick}">
                        <span class="text-[9px] font-bold text-gray-400 uppercase tracking-widest">${r.tipo}</span>
                        <h3 class="font-bold text-[#6D1F26]">${r.nome}</h3>
                    </div>`;
            });
        }

        display.innerHTML = html + `</div>`;
    } catch (err) {
        display.innerHTML = `<p class="text-red-400 p-8">Erro na busca. Servidor rodando?</p>`;
    }
}

// ── Acessibilidade: Alto Contraste ─────────────────────────────
function toggleContrast() {
    document.body.classList.toggle('high-contrast');
}

// ── Enter na barra de pesquisa ─────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
    const input = document.getElementById('input-busca');
    if (input) {
        input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') executarPesquisa(input.value);
        });
    }
});

// ── Inicia ─────────────────────────────────────────────────────
window.onload = init;
