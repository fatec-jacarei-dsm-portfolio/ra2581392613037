// ==========================================================================
// Tela de carregamento — roda imediatamente; a cortina sobe quando tudo carregou
// ==========================================================================
(function initLoader() {
    const root = document.documentElement;
    const loader = document.getElementById('loader');
    const lockedEls = document.querySelectorAll('.sidebar, .main-wrapper, footer');

    if (!loader) {
        root.classList.remove('is-loading');
        root.classList.add('is-ready');
        return;
    }

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let seen = false;
    try { seen = sessionStorage.getItem('vgLoaded') === '1'; } catch (e) { /* ignora */ }
    const minTime = reduce ? 800 : 2850;

    lockedEls.forEach(el => el.setAttribute('inert', ''));

    // mini tabuleiro 8x8: as casas escuras surgem do centro para fora
    const board = document.getElementById('loaderBoard');
    if (board) {
        for (let r = 0; r < 8; r++) {
            for (let c = 0; c < 8; c++) {
                const cell = document.createElement('i');
                if ((r + c) % 2 === 1) cell.className = 'dk';
                const dist = Math.abs(r - 3.5) + Math.abs(c - 3.5);
                cell.style.setProperty('--d', `${Math.round(dist * 55)}ms`);
                board.appendChild(cell);
            }
        }
    }

    const count = document.getElementById('loaderCount');
    const fill = document.getElementById('loaderFill');
    const head = document.getElementById('loaderHead');
    const files = [...document.querySelectorAll('.loader-files span')];
    const barWidth = () => (head && head.parentElement ? head.parentElement.offsetWidth : 0);
    let shown = 0; // progresso exibido, suavizado
    let ready = false;
    const markReady = () => { ready = true; };

    const fontsReady = (document.fonts && document.fonts.ready) ? document.fonts.ready : Promise.resolve();
    const pageLoaded = document.readyState === 'complete'
        ? Promise.resolve()
        : new Promise(res => window.addEventListener('load', res, { once: true }));
    Promise.all([fontsReady, pageLoaded]).then(markReady);
    setTimeout(markReady, 6000); // segurança: nunca prende o visitante

    const finish = () => {
        window.scrollTo(0, 0);
        lockedEls.forEach(el => el.removeAttribute('inert'));
        root.classList.remove('is-loading');
        root.classList.add('is-ready');
        loader.classList.add('is-done');
        try { sessionStorage.setItem('vgLoaded', '1'); } catch (e) { /* ignora */ }
        setTimeout(() => loader.remove(), 1300);
    };

    const t0 = performance.now();
    const tick = (now) => {
        const t = Math.min((now - t0) / minTime, 1);
        // ease-in-out suave: arranca devagar, flui no meio e assenta no fim
        const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
        const target = ready ? eased : Math.min(eased, 0.92);
        // aproxima o valor exibido do alvo para nunca dar saltos (mesmo quando termina de carregar)
        shown += (target - shown) * 0.25;
        const p = (ready && t >= 1 && target - shown < 0.002) ? 1 : Math.min(shown, 0.999);
        if (count) count.textContent = String(Math.round(p * 100)).padStart(3, '0');
        if (fill) fill.style.clipPath = `inset(0 ${((1 - p) * 100).toFixed(2)}% 0 0 round 999px)`;
        if (head) head.style.transform = `translateX(${(p * barWidth()).toFixed(1)}px)`;
        files.forEach((f, i) => f.classList.toggle('on', p >= (i + 0.5) / 8));
        if (p >= 1 && ready) finish();
        else requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
})();

// ==========================================================================
// Tech Stack — ícones oficiais do Devicon (https://github.com/devicons/devicon)
// Arquivos SVG salvos localmente em assets/icons/tech/ (sem dependência externa)
// ==========================================================================
const techStack = [
    { name: "HTML5", icon: "assets/icons/tech/html5.svg" },
    { name: "CSS3", icon: "assets/icons/tech/css3.svg" },
    { name: "JavaScript", icon: "assets/icons/tech/javascript.svg" },
    { name: "React", icon: "assets/icons/tech/react.svg" },
    { name: "TypeScript", icon: "assets/icons/tech/typescript.svg" },
    { name: "Python", icon: "assets/icons/tech/python.svg" },
    { name: "PostgreSQL", icon: "assets/icons/tech/postgresql.svg" },
    { name: "Docker", icon: "assets/icons/tech/docker.svg" },
    { name: "Git", icon: "assets/icons/tech/git.svg" },
    { name: "GitHub", icon: "assets/icons/tech/github.svg" },
    { name: "Terminal / Bash", icon: "assets/icons/tech/bash.svg" },
    { name: "VS Code", icon: "assets/icons/tech/vscode.svg" }
];

// ==========================================================================
// Projetos — organizados por categoria: academico | profissional | pessoal
// Preencha cada campo com as informações reais do seu projeto.
// Projetos Integradores (ABP) devem indicar o semestre. Ex: "1DSM – 1º Sem. 2026"
// ==========================================================================
const projectsList = [
    {
        title: "TeamStacked — PortalScrum",
        category: "academico",
        semester: "1DSM – 1º Sem. 2026",
        desc: "Plataforma interativa voltada à prática de questões de certificação e simulados sobre a metodologia ágil Scrum, desenvolvida como Projeto Integrador (ABP).",
        contribution: "Prototipei as telas no Figma, organizei as tarefas da equipe e desenvolvi partes do front-end e do back-end. Na camada de segurança, implementei o fluxo de proteção de dados: as informações do usuário saem do front-end, são processadas e criptografadas no back-end e gravadas já protegidas no banco, com senhas protegidas por hash bcrypt, visando conformidade com a LGPD.",
        tags: ["HTML5", "CSS", "JavaScript", "Node.js", "PostgreSQL"],
        label: "PROJETO 01",
        image: "assets/img/projects/demo-project-abp-1.png",
        githubUrl: "https://github.com/TeamStacked/PortalScrum",
        demoUrl: "https://portal-scrum.vercel.app"
    },
    {
        title: "EcoByteMetrics (GreenER)",
        category: "academico",
        semester: "2DSM – 2º Sem. 2026",
        desc: "Plataforma web que monitora o consumo de energia e as emissões de CO₂e de softwares, convertendo o uso de CPU, memória e rede em kWh e emissões com base em fatores regionais de carbono. Desenvolvida em equipe com Scrum como Projeto Integrador (ABP).",
        contribution: "Atuei como Scrum Master: organizei as tarefas e os sprints, as planilhas de acompanhamento e a documentação geral do projeto. Também contribuí com ideias de UI/UX no front-end e com apoio pontual no back-end.",
        tags: ["React", "TypeScript", "Node.js", "PostgreSQL", "Docker", "JWT"],
        label: "PROJETO 03",
        image: "assets/img/projects/ecobytemetrics.webp",
        githubUrl: "https://github.com/pentascripts-organization/EcoByteMetrics",
        demoUrl: ""
    },
    {
        title: "Gerenciador de Tarefas (Kanban)",
        category: "pessoal",
        semester: "Projeto Pessoal — 2026",
        desc: "Aplicação simples estilo Trello, com colunas interativas, persistência no LocalStorage e cálculo de progresso.",
        contribution: "Projeto desenvolvido de forma independente, contemplando toda a lógica de front-end, interatividade e persistência de dados no navegador.",
        tags: ["JavaScript", "DOM API", "LocalStorage", "CSS3 Grid"],
        label: "PROJETO 02",
        image: "assets/img/projects/demo-project-kanban.png",
        githubUrl: "https://github.com/ViniciusGuin/Kanban-1",
        demoUrl: "https://viniciusguin.github.io/Kanban-1/"
    }
];


// ==========================================================================
// Conquistas no xadrez — place: posição final (número) ou null para destaque sem colocação
// Para adicionar uma conquista, inclua um novo objeto na lista (ordem por ano é automática).
// ==========================================================================
const chessAchievements = [
    { event: "JEESP", detail: "Sub 15 · Equipe", year: 2022, place: 1 },
    { event: "Lorena — Circuito Vale P.", detail: "Sub 16", year: 2023, place: 2 },
    { event: "Campeonato de São José dos Campos", detail: "Trio", year: 2023, place: 2 },
    { event: "JEESP", detail: "Sub 18 · Equipe", year: 2023, place: 4 },
    { event: "JEESP", detail: "Sub 18 · Equipe", year: 2024, place: 3 },
    { event: "FENAI", detail: "Invicto — 3,5/4 pontos", year: 2025, place: null },
    { event: "SerraMar Shopping — 1ª Edição", detail: "", year: 2025, place: 2 },
    { event: "Regionais — 67ª edição", detail: "Sub 21 · Equipe", year: 2025, place: 4 },
    { event: "JEESP", detail: "Sub 18 · Equipe", year: 2025, place: 2 },
    { event: "Regionais — 68ª edição", detail: "Sub 21 · Equipe", year: 2026, place: 3 },
    { event: "Jacareí — Circuito Vale+", detail: "Sub 19", year: 2026, place: 2 }
];

const categoryLabels = {
    academico: "Acadêmico",
    profissional: "Profissional",
    pessoal: "Pessoal"
};

let currentFilter = "todos";

document.addEventListener('DOMContentLoaded', () => {
    initMotion();
    renderSkills();
    renderProjects();
    initProjectFilters();
    initScrollSpy();
    initChessModal();

    const prevBtn = document.getElementById('journeyPrevBtn');
    const nextBtn = document.getElementById('journeyNextBtn');
    if (prevBtn) prevBtn.addEventListener('click', () => scrollJourney(-1));
    if (nextBtn) nextBtn.addEventListener('click', () => scrollJourney(1));

    const themeToggleBtn = document.getElementById('themeToggleBtn');
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            const toggle = () => document.documentElement.classList.toggle('light');
            if (document.startViewTransition && !prefersReducedMotion()) {
                document.startViewTransition(toggle);
            } else {
                toggle();
            }
        });
    }
});

function renderSkills() {
    const grid = document.getElementById('skillsGrid');
    if (!grid) return;

    grid.innerHTML = '';
    techStack.forEach(tech => {
        const box = document.createElement('div');
        box.className = 'skill-box';
        box.innerHTML = `
            <div class="skill-icon-badge">
                <img src="${tech.icon}" alt="${tech.name}" width="28" height="28" loading="lazy">
            </div>
            <span>${tech.name}</span>
        `;
        grid.appendChild(box);
    });
}

function renderProjects(isFilterChange = false) {
    const container = document.getElementById('projectsContainer');
    const emptyMsg = document.getElementById('projectsEmpty');
    if (!container) return;

    container.innerHTML = '';

    const codeIconSvg = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>`;
    const externalIconSvg = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>`;

    const visibleProjects = currentFilter === 'todos'
        ? projectsList
        : projectsList.filter(p => p.category === currentFilter);

    if (visibleProjects.length === 0) {
        if (emptyMsg) emptyMsg.style.display = 'block';
        return;
    }
    if (emptyMsg) emptyMsg.style.display = 'none';

    visibleProjects.forEach((p, i) => {
        const card = document.createElement('div');
        card.className = 'project-card';

        const demoLink = p.demoUrl
            ? `<a href="${p.demoUrl}" target="_blank" rel="noopener noreferrer" class="project-link">${externalIconSvg} Abrir Projeto</a>`
            : '';

        card.innerHTML = `
            <div class="project-preview">
                ${p.image
                    ? `<img src="${p.image}" alt="Prévia do projeto ${p.title}" class="project-preview-img" loading="lazy">`
                    : p.label}
                <span class="project-category-badge cat-${p.category}">${categoryLabels[p.category] || p.category}</span>
            </div>
            <div class="project-body">
                <h3 class="project-title">${p.title}</h3>
                <p class="project-desc">${p.desc}</p>

                ${p.contribution ? `<div class="project-contribution">
                    <strong>Contribuição pessoal:</strong> ${p.contribution}
                </div>` : ''}

                <div class="project-tags">
                    ${p.tags.map(t => `<span class="tag">${t}</span>`).join('')}
                </div>

                <div class="project-semester">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                    ${p.semester}
                </div>

                <div class="project-links">
                    <a href="${p.githubUrl}" target="_blank" rel="noopener noreferrer" class="project-link">${codeIconSvg} Código</a>
                    ${demoLink}
                </div>
            </div>
        `;
        container.appendChild(card);

        if (isFilterChange) {
            // troca de filtro é ação frequente: fade curto, sem deslocamento grande
            card.style.setProperty('--i', i);
            card.classList.add('just-filtered');
        } else {
            registerReveal(card, Math.min(i, 5));
        }
    });
}

function initProjectFilters() {
    const filters = document.getElementById('projectFilters');
    if (!filters) return;

    filters.addEventListener('click', (e) => {
        const btn = e.target.closest('.filter-btn');
        if (!btn) return;

        filters.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        currentFilter = btn.getAttribute('data-filter');
        renderProjects(true);
    });
}

function scrollJourney(direction) {
    const container = document.getElementById('journeyScrollContainer');
    if (!container) return;
    const scrollAmount = 280;
    container.scrollBy({
        left: direction * scrollAmount,
        behavior: 'smooth'
    });
}

function initScrollSpy() {
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.sidebar-item');

    function onScroll() {
        let currentSectionId = 'hero';
        const scrollPosition = window.scrollY + 200;

        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            if (scrollPosition >= top && scrollPosition < top + height) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navItems.forEach((item) => {
            item.classList.remove('active');
            const link = item.querySelector('a');
            if (link) link.removeAttribute('aria-current');
            if (item.getAttribute('data-section') === currentSectionId) {
                item.classList.add('active');
                if (link) link.setAttribute('aria-current', 'true');
                updateBallPosition(item);
            }
        });
    }

    window.addEventListener('scroll', onScroll);
    window.addEventListener('resize', onScroll);
    onScroll();
}

function updateBallPosition(targetItem) {
    const ball = document.getElementById('ballIndicator');
    if (!targetItem || !ball) return;

    const isMobile = window.innerWidth <= 768;
    if (isMobile) {
        const itemRect = targetItem.getBoundingClientRect();
        const parentRect = targetItem.parentElement.getBoundingClientRect();
        const centerLeft = (itemRect.left - parentRect.left) + (itemRect.width / 2);

        ball.style.top = '50%';
        ball.style.left = `${centerLeft}px`;
    } else {
        const offsetTop = targetItem.offsetTop;
        ball.style.left = '50%';
        ball.style.top = `${offsetTop}px`;
    }
}

function initChessModal() {
    const modal = document.getElementById('chessModal');
    const openBtn = document.getElementById('chessAchievementsBtn');
    const closeBtn = document.getElementById('chessModalClose');
    const list = document.getElementById('chessList');
    const summary = document.getElementById('chessSummary');
    if (!modal || !openBtn || !list) return;

    const sorted = [...chessAchievements].sort((a, b) => b.year - a.year);
    const placed = sorted.filter(a => a.place);
    const podiums = placed.filter(a => a.place <= 3).length;
    const firsts = placed.filter(a => a.place === 1).length;

    summary.innerHTML = `
        <div class="ach-stat"><strong>${sorted.length}</strong><span>conquistas</span></div>
        <div class="ach-stat"><strong>${podiums}</strong><span>pódios</span></div>
        <div class="ach-stat"><strong>${firsts}</strong><span>títulos</span></div>
    `;

    let currentYear = null;
    let order = 0;
    list.innerHTML = '';
    sorted.forEach(a => {
        if (a.year !== currentYear) {
            currentYear = a.year;
            const y = document.createElement('div');
            y.className = 'ach-year';
            y.textContent = a.year;
            y.style.setProperty('--i', order++);
            list.appendChild(y);
        }
        const item = document.createElement('div');
        item.className = 'ach-item';
        item.style.setProperty('--i', order++);
        const medal = a.place && a.place <= 3 ? `place-${a.place}` : 'place-other';
        const badge = a.place ? `${a.place}º` : '★';
        item.innerHTML = `
            <span class="ach-badge ${medal}" aria-label="${a.place ? a.place + 'º lugar' : 'Destaque'}">${badge}</span>
            <div class="ach-text">
                <span class="ach-event"></span>
                <span class="ach-detail"></span>
            </div>
        `;
        item.querySelector('.ach-event').textContent = a.event;
        item.querySelector('.ach-detail').textContent = a.detail;
        list.appendChild(item);
    });

    openBtn.addEventListener('click', () => {
        modal.showModal();
        document.body.style.overflow = 'hidden';
    });
    const close = () => modal.close();
    closeBtn.addEventListener('click', close);
    modal.addEventListener('click', (e) => { if (e.target === modal) close(); });
    modal.addEventListener('close', () => {
        document.body.style.overflow = '';
        openBtn.focus();
    });
}

// ==========================================================================
// Movimento — tudo respeita prefers-reduced-motion e só usa transform/opacity
// ==========================================================================
function prefersReducedMotion() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

let revealObserver = null;

function registerReveal(el, index = 0) {
    if (!el || !revealObserver) return;
    el.style.setProperty('--i', index);
    el.classList.add('reveal');
    revealObserver.observe(el);
}

function initMotion() {
    const reduce = prefersReducedMotion();
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    // --- revelação ao rolar (uma vez só; depois remove as classes para não conflitar com o hover) ---
    if ('IntersectionObserver' in window) {
        revealObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                const el = entry.target;
                revealObserver.unobserve(el);
                el.classList.add('is-in');
                const delay = (parseInt(el.style.getPropertyValue('--i'), 10) || 0) * 60;
                setTimeout(() => {
                    el.classList.remove('reveal', 'is-in');
                    el.style.removeProperty('--i');
                }, 700 + delay + 120);
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });

        const groups = [
            '.section-title-wrapper',
            '.about-side',
            '.about-bio',
            '.about-extra-grid .card',
            '.project-filters',
            '.contact-card-btn',
            '.contact-note'
        ];
        groups.forEach((sel) => {
            document.querySelectorAll(sel).forEach((el) => {
                const siblings = [...el.parentElement.children].filter(c => c.matches(sel));
                registerReveal(el, Math.min(siblings.indexOf(el), 5));
            });
        });

        // cards da jornada: o container dispara, os cards entram escalonados
        const journey = document.getElementById('journeyScrollContainer');
        if (journey) {
            const cards = [...journey.children];
            cards.forEach((c, i) => { c.style.setProperty('--i', i); c.classList.add('reveal'); });
            const journeyObserver = new IntersectionObserver((entries, obs) => {
                if (!entries.some(e => e.isIntersecting)) return;
                obs.disconnect();
                cards.forEach((c, i) => {
                    c.classList.add('is-in');
                    setTimeout(() => { c.classList.remove('reveal', 'is-in'); c.style.removeProperty('--i'); }, 700 + i * 60 + 120);
                });
            }, { threshold: 0.2 });
            journeyObserver.observe(journey);
        }
    }

    // --- contador dos ratings de xadrez ---
    const ratingsBox = document.querySelector('.ratings-box');
    if (ratingsBox && !reduce && 'IntersectionObserver' in window) {
        const values = ratingsBox.querySelectorAll('.rating-value');
        const targets = [...values].map(v => parseInt(v.textContent, 10));
        values.forEach(v => { v.textContent = '0'; });
        const ratingObserver = new IntersectionObserver((entries, obs) => {
            if (!entries.some(e => e.isIntersecting)) return;
            obs.disconnect();
            const start = performance.now();
            const duration = 1100;
            const tick = (now) => {
                const t = Math.min((now - start) / duration, 1);
                const eased = 1 - Math.pow(1 - t, 4);
                values.forEach((v, i) => { v.textContent = Math.round(targets[i] * eased); });
                if (t < 1) requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
        }, { threshold: 0.6 });
        ratingObserver.observe(ratingsBox);
    }

    // --- barra de progresso de rolagem ---
    const bar = document.getElementById('scrollProgress');
    if (bar) {
        let ticking = false;
        const update = () => {
            const max = document.documentElement.scrollHeight - window.innerHeight;
            const p = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
            bar.style.transform = `scaleX(${p})`;
            ticking = false;
        };
        window.addEventListener('scroll', () => {
            if (!ticking) { ticking = true; requestAnimationFrame(update); }
        }, { passive: true });
        update();
    }

    // --- foco de luz e brilho nos cards: só mouse, só sem movimento reduzido ---
    if (finePointer && !reduce) {
        const spot = document.getElementById('spotlight');
        let px = 0, py = 0, raf = null;
        const paint = () => {
            if (spot) spot.style.transform = `translate3d(${px}px, ${py}px, 0)`;
            raf = null;
        };
        window.addEventListener('pointermove', (e) => {
            px = e.clientX; py = e.clientY;
            if (spot) spot.classList.add('is-on');
            if (!raf) raf = requestAnimationFrame(paint);


            const target = e.target.closest && e.target.closest('.project-card, .card');
            if (target) {
                const r = target.getBoundingClientRect();
                target.style.setProperty('--mx', `${e.clientX - r.left}px`);
                target.style.setProperty('--my', `${e.clientY - r.top}px`);
            }
        }, { passive: true });
        document.addEventListener('pointerleave', () => spot && spot.classList.remove('is-on'));
    }
}
