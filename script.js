// 1. Link ativo na navbar
const paginaAtual = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a').forEach(a => {
    const destino = a.getAttribute('href');
    if (destino === paginaAtual ||
        (paginaAtual.startsWith('tg') && paginaAtual !== 'tarefasgrupo.html' && paginaAtual !== 'tarefasindividuais.html' && destino === 'tarefasgrupo.html')) {
        a.classList.add('active');
        a.setAttribute('aria-current', 'page');
    }
});

// 2. Menu hambúrguer (telemóvel)
const navbar = document.querySelector('.navbar');
const links = document.querySelector('.nav-links');
if (navbar && links) {
    const btn = document.createElement('button');
    btn.className = 'menu-toggle';
    btn.setAttribute('aria-label', 'Abrir menu');
    btn.setAttribute('aria-expanded', 'false');
    btn.innerHTML = '<span></span><span></span><span></span>';
    navbar.insertBefore(btn, links);
    btn.addEventListener('click', () => {
        const aberto = navbar.classList.toggle('menu-aberto');
        btn.setAttribute('aria-expanded', aberto);
    });
}

// 3. Lightbox nas galerias
const seletor = '.grupo-gallery img, .tg2-preview img, .galeria-grid img, .banner-image img, .arte-card img';
const overlay = document.createElement('div');
overlay.className = 'lightbox';
overlay.innerHTML = '<img alt=""><button aria-label="Fechar">&times;</button>';
document.body.appendChild(overlay);
const imgGrande = overlay.querySelector('img');

document.querySelectorAll(seletor).forEach(img => {
    img.style.cursor = 'zoom-in';
    img.addEventListener('click', () => {
        imgGrande.src = img.src;
        imgGrande.alt = img.alt;
        overlay.classList.add('aberto');
    });
});
overlay.addEventListener('click', () => overlay.classList.remove('aberto'));
document.addEventListener('keydown', e => {
    if (e.key === 'Escape') overlay.classList.remove('aberto');
});

// 4. Contactos no footer
const footer = document.querySelector('footer');
if (footer) {
    const c = document.createElement('div');
    c.className = 'footer-links';
    c.innerHTML = '<a href="https://github.com/Carlitxa" target="_blank" rel="noopener">GitHub</a><a href="mailto:pv27653@alunos.estgv.ipv.pt">pv27653@alunos.estgv.ipv.pt</a>';
    footer.prepend(c);
}

// 5. Revelar secções ao fazer scroll
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const obs = new IntersectionObserver(entradas => {
        entradas.forEach(e => {
            if (e.isIntersecting) {
                e.target.classList.add('visivel');
                obs.unobserve(e.target);
            }
        });
    }, { threshold: 0.12 });
    document.querySelectorAll('.destaques, .competencias, .interesses, .galeria, .info-section, .projeto-grupo, .projeto-banner')
        .forEach(el => { el.classList.add('revelar'); obs.observe(el); });
}

// 6. Botão voltar ao topo
const topo = document.createElement('button');
topo.className = 'voltar-topo';
topo.setAttribute('aria-label', 'Voltar ao topo');
topo.textContent = '↑';
document.body.appendChild(topo);
topo.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));
addEventListener('scroll', () => topo.classList.toggle('mostrar', scrollY > 500), { passive: true });
