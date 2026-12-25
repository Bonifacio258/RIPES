const API_URL = "http://localhost:3000/api";
let carrosselTimer = null;
let carrosselIndex = 0;
let carrosselNoticias = [];

// ── Inicialização ──────────────────────────────────────────────
async function init() {
    await carregarDropdownInstituicoes();
    await carregarCarrossel();
}

// ── Menu três pontos ───────────────────────────────────────────
function toggleMenuTresPontos() {
    const painel = document.getElementById('painel-tres-pontos');
    painel.classList.toggle('hidden');
}

function fecharMenuTresPontos() {
    document.getElementById('painel-tres-pontos').classList.add('hidden');
}

// Fecha ao clicar fora
document.addEventListener('click', (e) => {
    const menu = document.getElementById('menu-tres-pontos');
    if (menu && !menu.contains(e.target)) fecharMenuTresPontos();
});

// ── Carrossel de Notícias na tela inicial ──────────────────────
async function carregarCarrossel() {
    const container = document.getElementById('carrossel-noticias');
    const dots      = document.getElementById('carrossel-dots');
    if (!container) return;

    try {
        const res  = await fetch(`${API_URL}/noticias`);
        carrosselNoticias = await res.json();

        if (!carrosselNoticias.length) {
            container.innerHTML = '<p class="text-gray-400 text-sm text-center py-4">Nenhuma notícia publicada.</p>';
            return;
        }

        // Monta slides
        container.innerHTML = carrosselNoticias.map((n, i) => `
            <div class="noticia-slide ${i === 0 ? 'ativo' : ''}" id="slide-${i}">
                <h4 class="font-bold text-[#6D1F26] text-base mb-1">${n.titulo}</h4>
                <p class="text-xs text-gray-400 mb-2">
                    ${new Date(n.data_postagem).toLocaleDateString('pt-BR',{day:'2-digit',month:'long',year:'numeric'})}
                </p>
                <div class="text-sm text-gray-600 leading-relaxed line-clamp-3">${n.html_content}</div>
            </div>
        `).join('');

        // Monta dots
        dots.innerHTML = carrosselNoticias.map((_, i) => `
            <div class="dot ${i === 0 ? 'ativo' : ''}" onclick="irParaSlide(${i})"></div>
        `).join('');

        // Inicia rotação automática a cada 5s
        carrosselIndex = 0;
        clearInterval(carrosselTimer);
        carrosselTimer = setInterval(proximoSlide, 5000);

    } catch (err) {
        container.innerHTML = '<p class="text-gray-400 text-sm text-center py-4">Servidor offline.</p>';
    }
}

function irParaSlide(idx) {
    // Remove ativo de todos
    document.querySelectorAll('.noticia-slide').forEach(s => s.classList.remove('ativo'));
    document.querySelectorAll('.dot').forEach(d => d.classList.remove('ativo'));
    // Ativa o escolhido
    const slide = document.getElementById(`slide-${idx}`);
    const dots  = document.querySelectorAll('.dot');
    if (slide) slide.classList.add('ativo');
    if (dots[idx]) dots[idx].classList.add('ativo');
    carrosselIndex = idx;
    // Reinicia timer
    clearInterval(carrosselTimer);
    carrosselTimer = setInterval(proximoSlide, 5000);
}

function proximoSlide() {
    const total = carrosselNoticias.length;
    if (!total) return;
    irParaSlide((carrosselIndex + 1) % total);
}

// ── Voltar à tela inicial ──────────────────────────────────────
function voltarInicio() {
    const display = document.getElementById('main-display');
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    display.innerHTML = `
        <div id="tela-inicio">
            <div class="relative flex flex-col items-center justify-center py-20 px-12 text-center"
                 style="background: linear-gradient(135deg, #fff 60%, #fdf0f1 100%);">
                <img src="Marca-RIPES-1024x341.jpg" class="w-full max-w-lg mb-8 drop-shadow-sm">
                <p class="text-gray-500 text-sm max-w-xl leading-relaxed">
                    Rede de Instituições Públicas de Educação Superior da Comunidade dos Países de Língua Portuguesa
                </p>
                <div class="flex gap-3 mt-6">
                    <span class="px-3 py-1 bg-[#6D1F26]/10 text-[#6D1F26] text-xs font-bold rounded-full">10 Instituições</span>
                    <span class="px-3 py-1 bg-[#6D1F26]/10 text-[#6D1F26] text-xs font-bold rounded-full">8 Países</span>
                    <span class="px-3 py-1 bg-[#6D1F26]/10 text-[#6D1F26] text-xs font-bold rounded-full">CPLP</span>
                </div>
            </div>
            <div class="border-t border-gray-100 bg-gray-50 px-12 py-8">
                <div class="flex items-center justify-between mb-4">
                    <h3 class="text-xs font-black text-[#6D1F26] uppercase tracking-widest flex items-center gap-2">
                        <i class="fas fa-newspaper"></i> Últimas Notícias
                    </h3>
                    <button onclick="mostrarComunicacao(null)" class="text-xs text-[#6D1F26] hover:underline font-semibold">
                        Ver todas →
                    </button>
                </div>
                <div id="carrossel-noticias">
                    <div class="text-center py-6 text-gray-400 text-sm">
                        <i class="fas fa-spinner fa-spin mr-2"></i>Carregando notícias…
                    </div>
                </div>
                <div id="carrossel-dots" class="flex gap-2 justify-center mt-4"></div>
            </div>
        </div>`;
    carregarCarrossel();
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
            <a href="${inst.website || '#'}" target="${inst.website ? '_blank' : '_self'}"
               class="flex flex-col p-3 rounded-lg border border-gray-100 hover:border-[#6D1F26] hover:bg-red-50 transition no-underline">
                <span class="text-xs font-black text-[#6D1F26] uppercase">${inst.sigla}</span>
                <span class="text-xs text-gray-600 mt-1 leading-tight">
                    ${inst.nome_oficial.length > 30 ? inst.nome_oficial.substring(0, 30) + '…' : inst.nome_oficial}
                </span>
                <span class="text-[10px] text-gray-400 mt-1">${inst.pais}</span>
            </a>
        `).join('');
    } catch (err) {
        dropdown.innerHTML = '<p class="text-red-400 text-sm col-span-3">Erro ao carregar. Servidor rodando?</p>';
    }
}

// ── Navegação entre seções ─────────────────────────────────────
async function navegar(sessao, btn) {
    const display = document.getElementById('main-display');
    clearInterval(carrosselTimer);

    if (btn) {
        document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
    }

    display.innerHTML = `
        <div class="text-center py-20 p-12">
            <i class="fas fa-spinner fa-spin text-3xl text-[#6D1F26]"></i>
            <p class="text-gray-400 text-sm mt-3">Carregando…</p>
        </div>`;

    try {
        const res = await fetch(`${API_URL}/conteudo/${sessao}`);
        if (!res.ok) {
            display.innerHTML = `
                <div class="text-center py-20 text-gray-400 p-12">
                    <i class="fas fa-file-circle-question text-4xl mb-4"></i>
                    <p>Conteúdo "<strong>${sessao}</strong>" não encontrado no banco de dados.</p>
                </div>`;
            return;
        }
        const data = await res.json();
        display.innerHTML = `
            <div class="fade-in p-12">
                <h1 class="text-3xl font-black text-[#6D1F26] mb-6 border-l-8 border-[#6D1F26] pl-4 uppercase italic">
                    ${data.titulo}
                </h1>
                <div class="text-justify leading-relaxed text-gray-700">${data.html_content}</div>
            </div>`;
    } catch (err) {
        display.innerHTML = `
            <div class="text-center py-20 text-red-400 p-12">
                <i class="fas fa-plug-circle-xmark text-4xl mb-4"></i>
                <p>Não foi possível conectar ao servidor.</p>
            </div>`;
    }
}

// ── Comunicação / Notícias ─────────────────────────────────────
async function mostrarComunicacao(btn) {
    const display = document.getElementById('main-display');
    clearInterval(carrosselTimer);
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');

    display.innerHTML = `<div class="text-center py-20 p-12"><i class="fas fa-spinner fa-spin text-3xl text-[#6D1F26]"></i></div>`;

    try {
        const res  = await fetch(`${API_URL}/noticias`);
        const data = await res.json();

        let html = `<div class="p-12">
            <h1 class="text-3xl font-black text-[#6D1F26] mb-8 border-l-8 border-[#6D1F26] pl-4 uppercase italic">
                Notícias e Comunicação
            </h1>`;

        if (!data.length) {
            html += `<p class="text-gray-400">Nenhuma notícia publicada no momento.</p>`;
        } else {
            data.forEach(n => {
                const d = new Date(n.data_postagem).toLocaleDateString('pt-BR',{day:'2-digit',month:'long',year:'numeric'});
                html += `
                    <div class="mb-8 p-6 bg-gray-50 rounded-xl border-l-4 border-[#6D1F26]">
                        <h2 class="text-xl font-bold text-[#6D1F26]">${n.titulo}</h2>
                        <p class="text-xs text-gray-400 mb-3">${d}</p>
                        <div class="text-gray-600 leading-relaxed">${n.html_content}</div>
                    </div>`;
            });
        }
        display.innerHTML = html + `</div>`;
    } catch (e) {
        display.innerHTML = `<p class="text-red-400 p-12">Erro ao carregar notícias.</p>`;
    }
}

// ── Pesquisa ───────────────────────────────────────────────────
async function executarPesquisa(termo) {
    if (!termo || !termo.trim()) return;
    const display = document.getElementById('main-display');
    clearInterval(carrosselTimer);
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));

    display.innerHTML = `<div class="text-center py-20 p-12"><i class="fas fa-search fa-spin text-3xl text-[#6D1F26]"></i></div>`;

    try {
        const res  = await fetch(`${API_URL}/pesquisa?q=${encodeURIComponent(termo)}`);
        const data = await res.json();

        let html = `<div class="p-12">
            <h1 class="text-2xl font-bold text-[#6D1F26] mb-6 border-b-2 border-[#6D1F26] pb-2 uppercase">
                Resultados para: "${termo}"
            </h1><div class="grid gap-4">`;

        if (!data.length) {
            html += `<p class="text-gray-400 py-10 text-center">Nenhum resultado encontrado.</p>`;
        } else {
            data.forEach(r => {
                const onclick = r.tipo === 'Conteúdo' ? `navegar('${r.id}', null)`
                              : r.tipo === 'Notícia'  ? `mostrarComunicacao(null)` : ``;
                html += `
                    <div class="p-4 border rounded-lg hover:border-[#6D1F26] bg-white cursor-pointer transition" onclick="${onclick}">
                        <span class="text-[9px] font-bold text-gray-400 uppercase tracking-widest">${r.tipo}</span>
                        <h3 class="font-bold text-[#6D1F26]">${r.nome}</h3>
                    </div>`;
            });
        }
        display.innerHTML = html + `</div></div>`;
    } catch (err) {
        display.innerHTML = `<p class="text-red-400 p-12">Erro na busca.</p>`;
    }
}

// ── Acessibilidade ─────────────────────────────────────────────
function toggleContrast() {
    document.body.classList.toggle('high-contrast');
}

// ── Inicia ─────────────────────────────────────────────────────
window.onload = init;
