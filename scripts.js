const API_URL = "http://localhost:3000/api";
let carrosselIndex = 0;
let carrosselTimer = null;
let carrosselPausado = false;
let carrosselNoticias = [];

// ── Init ───────────────────────────────────────────────────────
async function init() {
    await carregarDropdownInstituicoes();
    await iniciarCarrossel();
}

// ── Menu três pontos ───────────────────────────────────────────
function toggleMenuTresPontos() {
    const p = document.getElementById('painel-tres-pontos');
    p.style.display = p.style.display === 'none' ? 'block' : 'none';
}
function fecharMenuTresPontos() {
    const p = document.getElementById('painel-tres-pontos');
    if (p) p.style.display = 'none';
}
document.addEventListener('click', (e) => {
    const m = document.getElementById('menu-tres-pontos');
    if (m && !m.contains(e.target)) fecharMenuTresPontos();
});

// ── Carrossel de notícias ──────────────────────────────────────
// Cores de fundo para cada slide (já que não temos imagens de notícias)
const bgColors = [
    'linear-gradient(135deg,#6D1F26 0%,#3a0a10 100%)',
    'linear-gradient(135deg,#071D41 0%,#0d3a6b 100%)',
    'linear-gradient(135deg,#1a4731 0%,#0f2a1d 100%)',
    'linear-gradient(135deg,#4a1942 0%,#2a0d26 100%)',
];

async function iniciarCarrossel() {
    const slidesDiv = document.getElementById('carrossel-slides');
    const dotsDiv   = document.getElementById('carrossel-dots');
    if (!slidesDiv) return;

    try {
        const res = await fetch(`${API_URL}/noticias`);
        carrosselNoticias = await res.json();
    } catch(e) {
        carrosselNoticias = [];
    }

    if (!carrosselNoticias.length) {
        // Slide padrão com logo RIPES
        slidesDiv.innerHTML = `
            <div class="carrossel-slide ativo">
                <div class="bg-img" style="background:linear-gradient(135deg,#6D1F26,#3a0a10);"></div>
                <div style="position:relative;z-index:2;width:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;height:100%;text-align:center;">
                    <img src="Marca-RIPES-1024x341.jpg" style="height:80px;filter:brightness(0) invert(1);margin-bottom:16px;">
                    <p style="color:rgba(255,255,255,.7);font-size:14px;">Rede de Instituições Públicas de Educação Superior da CPLP</p>
                </div>
            </div>`;
        return;
    }

    // Monta slides
    slidesDiv.innerHTML = carrosselNoticias.map((n, i) => {
        const d = new Date(n.data_postagem).toLocaleDateString('pt-BR',{day:'2-digit',month:'long',year:'numeric'});
        const bg = bgColors[i % bgColors.length];
        return `
            <div class="carrossel-slide ${i===0?'ativo':''}" id="cslide-${i}">
                <div class="bg-img" style="background:${bg};"></div>
                <div class="conteudo">
                    <span style="font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;opacity:.6;display:block;margin-bottom:8px;">
                        <i class="fas fa-newspaper" style="margin-right:4px;"></i> Notícia
                    </span>
                    <h2>${n.titulo}</h2>
                    <div style="font-size:12px;opacity:.7;margin-top:10px;line-height:1.6;max-height:80px;overflow:hidden;">
                        ${n.html_content.replace(/<[^>]+>/g,'')}
                    </div>
                    <p class="data"><i class="fas fa-calendar-alt" style="margin-right:4px;"></i>${d}</p>
                    <button onclick="mostrarComunicacao(null)" style="margin-top:14px;padding:8px 20px;background:rgba(255,255,255,.15);border:1px solid rgba(255,255,255,.4);color:#fff;border-radius:20px;font-size:12px;font-weight:600;cursor:pointer;transition:.2s;" onmouseover="this.style.background='rgba(255,255,255,.3)'" onmouseout="this.style.background='rgba(255,255,255,.15)'">
                        Ler mais →
                    </button>
                </div>
            </div>`;
    }).join('');

    // Monta dots
    dotsDiv.innerHTML = carrosselNoticias.map((_,i) =>
        `<button class="carrossel-dot ${i===0?'ativo':''}" onclick="irParaSlide(${i})"></button>`
    ).join('');

    iniciarTimer();
}

function irParaSlide(idx) {
    document.querySelectorAll('.carrossel-slide').forEach(s => s.classList.remove('ativo'));
    document.querySelectorAll('.carrossel-dot').forEach(d => d.classList.remove('ativo'));
    const slide = document.getElementById(`cslide-${idx}`);
    const dots  = document.querySelectorAll('.carrossel-dot');
    if (slide) slide.classList.add('ativo');
    if (dots[idx]) dots[idx].classList.add('ativo');
    carrosselIndex = idx;
}

function moverCarrossel(dir) {
    const total = carrosselNoticias.length || 1;
    irParaSlide((carrosselIndex + dir + total) % total);
    reiniciarTimer();
}

function iniciarTimer() {
    clearInterval(carrosselTimer);
    if (!carrosselPausado) {
        carrosselTimer = setInterval(() => {
            const total = carrosselNoticias.length || 1;
            irParaSlide((carrosselIndex + 1) % total);
        }, 5000);
    }
}

function reiniciarTimer() {
    clearInterval(carrosselTimer);
    iniciarTimer();
}

function togglePause() {
    carrosselPausado = !carrosselPausado;
    const btn = document.getElementById('btn-pause');
    if (carrosselPausado) {
        clearInterval(carrosselTimer);
        if (btn) btn.innerHTML = '<i class="fas fa-play"></i>';
    } else {
        iniciarTimer();
        if (btn) btn.innerHTML = '<i class="fas fa-pause"></i>';
    }
}

// ── Voltar ao início ───────────────────────────────────────────
function voltarInicio() {
    document.getElementById('main-display').innerHTML = '';
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    reiniciarTimer();
}

// ── Dropdown instituições ──────────────────────────────────────
async function carregarDropdownInstituicoes() {
    const dropdown = document.getElementById('lista-instituicoes-dropdown');
    if (!dropdown) return;
    try {
        const res  = await fetch(`${API_URL}/instituicoes`);
        const data = await res.json();
        dropdown.innerHTML = data.map(inst => `
            <a href="${inst.website||'#'}" target="${inst.website?'_blank':'_self'}" class="nav-dropdown-item">
                <span class="sigla">${inst.sigla}</span>
                <span class="nome">${inst.nome_oficial.length>30?inst.nome_oficial.substring(0,30)+'…':inst.nome_oficial}</span>
                <span class="pais">${inst.pais}</span>
            </a>`).join('');
    } catch(e) {
        dropdown.innerHTML = '<p style="color:#e00;font-size:12px;grid-column:1/-1;">Erro ao carregar. Servidor rodando?</p>';
    }
}

// ── Navegação ──────────────────────────────────────────────────
async function navegar(sessao, btn) {
    const display = document.getElementById('main-display');
    if (btn) {
        document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
    }
    display.innerHTML = `<div style="text-align:center;padding:60px;"><i class="fas fa-spinner fa-spin" style="font-size:28px;color:#6D1F26;"></i></div>`;
    try {
        const res = await fetch(`${API_URL}/conteudo/${sessao}`);
        if (!res.ok) { display.innerHTML = `<div class="conteudo-inner"><p style="color:#aaa;">Conteúdo não encontrado.</p></div>`; return; }
        const data = await res.json();
        display.innerHTML = `<div class="conteudo-inner"><h1 class="page-title">${data.titulo}</h1><div style="color:#444;line-height:1.8;text-align:justify;">${data.html_content}</div></div>`;
    } catch(e) {
        display.innerHTML = `<div class="conteudo-inner" style="color:#e00;">Erro ao conectar ao servidor.</div>`;
    }
}

// ── Comunicação ────────────────────────────────────────────────
async function mostrarComunicacao(btn) {
    const display = document.getElementById('main-display');
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
    display.innerHTML = `<div style="text-align:center;padding:60px;"><i class="fas fa-spinner fa-spin" style="font-size:28px;color:#6D1F26;"></i></div>`;
    try {
        const res  = await fetch(`${API_URL}/noticias`);
        const data = await res.json();
        let html = `<div class="conteudo-inner"><h1 class="page-title">Notícias e Comunicação</h1>`;
        if (!data.length) {
            html += `<p style="color:#aaa;">Nenhuma notícia publicada.</p>`;
        } else {
            data.forEach(n => {
                const d = new Date(n.data_postagem).toLocaleDateString('pt-BR',{day:'2-digit',month:'long',year:'numeric'});
                html += `<div style="margin-bottom:28px;padding:24px;background:#f9f9f9;border-left:4px solid #6D1F26;border-radius:0 8px 8px 0;">
                    <h2 style="font-size:18px;font-weight:700;color:#6D1F26;">${n.titulo}</h2>
                    <p style="font-size:11px;color:#aaa;margin:4px 0 10px;">${d}</p>
                    <div style="color:#555;line-height:1.7;">${n.html_content}</div>
                </div>`;
            });
        }
        display.innerHTML = html + `</div>`;
    } catch(e) {
        display.innerHTML = `<div class="conteudo-inner" style="color:#e00;">Erro ao carregar notícias.</div>`;
    }
}

// ── Pesquisa ───────────────────────────────────────────────────
async function executarPesquisa(termo) {
    if (!termo || !termo.trim()) return;
    const display = document.getElementById('main-display');
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    display.innerHTML = `<div style="text-align:center;padding:60px;"><i class="fas fa-spinner fa-spin" style="font-size:28px;color:#6D1F26;"></i></div>`;
    try {
        const res  = await fetch(`${API_URL}/pesquisa?q=${encodeURIComponent(termo)}`);
        const data = await res.json();
        let html = `<div class="conteudo-inner"><h1 class="page-title">Resultados: "${termo}"</h1><div style="display:grid;gap:12px;">`;
        if (!data.length) html += `<p style="color:#aaa;padding:20px 0;">Nenhum resultado encontrado.</p>`;
        else data.forEach(r => {
            const oc = r.tipo==='Conteúdo'?`navegar('${r.id}',null)`:r.tipo==='Notícia'?`mostrarComunicacao(null)`:``;
            html += `<div onclick="${oc}" style="padding:14px 18px;border:1px solid #eee;border-radius:8px;cursor:pointer;background:#fff;transition:.2s;" onmouseover="this.style.borderColor='#6D1F26'" onmouseout="this.style.borderColor='#eee'">
                <span style="font-size:9px;font-weight:700;color:#aaa;text-transform:uppercase;letter-spacing:.1em;">${r.tipo}</span>
                <p style="font-weight:700;color:#6D1F26;margin-top:2px;">${r.nome}</p>
            </div>`;
        });
        display.innerHTML = html + `</div></div>`;
    } catch(e) {
        display.innerHTML = `<div class="conteudo-inner" style="color:#e00;">Erro na busca.</div>`;
    }
}

// ── Acessibilidade ─────────────────────────────────────────────
function toggleContrast() { document.body.classList.toggle('high-contrast'); }

window.onload = init;
