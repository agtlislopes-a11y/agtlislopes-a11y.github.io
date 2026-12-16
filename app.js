// ============================================================================
// Dados editáveis do Portfólio — Luiz Augusto Lopes de Melo Junior
// Atualize links de contato ou adicione novos projetos diretamente aqui.
// ============================================================================

const CONTACTS = [
  {
    label: "Enviar e-mail",
    href: "mailto:agtlislopes@gmail.com?subject=Contato%20via%20Portf%C3%B3lio%20Dev",
    variant: "primary",
    external: false,
  },
  {
    label: "GitHub",
    href: "https://github.com/agtlislopes-a11y",
    variant: "secondary",
    external: true,
  },
];

const PROJECTS = [
  {
    id: "cibipe",
    title: "CIBIPE — Sistema de Gestão Eclesiástica",
    tagline: "Plataforma Multi-Tenant de Governança, Secretaria e Tesouraria",
    category: "web",
    categoryLabel: "Sistema Web",
    status: "Em evolução contínua",
    featured: true,
    summary:
      "Sistema integrado multi-tenant desenvolvido para administrar a Convenção, igrejas filiadas, congregações e campos missionários com rigoroso isolamento de dados e segurança.",
    highlights: [
      "Matriz de 9 perfis canônicos com vínculo ativo único por sessão (sem união indevida de permissões).",
      "Sigilo financeiro absoluto por localização e cálculo automático do Plano Cooperativo (5% estadual + 5% nacional).",
      "Módulos de membros/genealogia, eleições de diretoria, minutas em PDF, programação/escalas e portal público conforme LGPD.",
    ],
    challenge:
      "Substituir controles dispersos em planilhas e documentos por uma plataforma única que respeitasse a autonomia financeira e pastoral de cada igreja, mantendo governança convencional e conformidade com a LGPD.",
    architecture:
      "API REST em Python/FastAPI + SQLAlchemy com migrações idempotentes, cookies HttpOnly, CSRF, MFA TOTP e suíte isolada de regressão; frontend responsivo em React/Vite com 4 temas visuais (Claro, Escuro, Pastel Claro e Pastel Escuro) e pacote de deploy Docker/Nginx/Caddy com backups cifrados via Restic.",
    deliverables: [
      "Autenticação multi-localização sem escalada de privilégio entre vínculos",
      "Agenda pastoral e planilha de programação isoladas no escopo local",
      "Gestão de atas/PDFs com cota de armazenamento e validação de upload",
      "Portal público minimizado com controle de exibição institucional por unidade",
    ],
    stack: ["Python", "FastAPI", "SQLAlchemy", "React", "Vite", "SQLite/PostgreSQL", "Docker", "Caddy/Nginx"],
  },
  {
    id: "cais-ojc",
    title: "CAIS — Controle e Apoio Integrado às Sessões (OJC TRF5)",
    tagline: "Apoio em Tempo Real às Sessões de Órgãos Julgadores Colegiados",
    category: "judiciario",
    categoryLabel: "Judiciário & Automação",
    status: "Piloto v1.1 validado",
    featured: true,
    summary:
      "Aplicação auxiliar de secretaria para preparação, condução e transmissão de sessões de julgamento do Pleno, Órgão Especial, Seções e Turmas do TRF5, sem acoplamento ao PJe.",
    highlights: [
      "Cockpit ao vivo para OBS Studio / Zoom via SSE com máscara de SEGREDO DE JUSTIÇA aplicada no servidor.",
      "Reserva de salas estilo Bookings com bloqueio de sobreposição garantido por transação e gatilhos SQL.",
      "Acompanhamento de votos, sucessão de cadeira sem perda de autoria histórica, 2FA TOTP e 5 relatórios PDF (ReportLab).",
    ],
    challenge:
      "Dar agilidade e segurança operacional às secretarias durante sessões presenciais e telepresenciais — controlando composição, convocações, pedidos de vista, timers de sustentação oral e telas de transmissão sem jamais expor dados sigilosos.",
    architecture:
      "Backend Python + SQLite com gatilhos de integridade, stream Server-Sent Events (SSE) de baixa latência para telas OBS, 6 temas visuais contemporâneos TRF5, geração de 5 documentos PDF P&B padronizados (incluindo mapa de assentos A3) e arquitetura preparada para evolução FastAPI/PostgreSQL.",
    deliverables: [
      "Retrato imutável da composição e chamada circular com precedência de convocações",
      "Remessa e retomada de julgamentos entre órgãos colegiados",
      "Módulo interno de chamados (melhorias e bugs) com isolamento por usuário",
      "Especificação completa de implantação, segurança e testes automatizados",
    ],
    stack: ["Python", "SQLite", "SSE Tempo Real", "ReportLab", "2FA TOTP", "OBS Studio", "HTML/CSS/JS"],
  },
  {
    id: "fas",
    title: "FAS — Fundo de Amparo à Saúde (CIBIPE)",
    tagline: "Automação de Cálculo Progressivo e Controle Regimental de Auxílio-Saúde",
    category: "web",
    categoryLabel: "Sistema Web",
    status: "Modelagem & Módulo Regimental",
    featured: false,
    summary:
      "Solução voltada à gestão e ao cálculo padronizado das concessões do Fundo de Amparo à Saúde (Norma Regimental nº 02/2019), atendendo obreiros da Convenção e seus familiares.",
    highlights: [
      "Motor de cálculo progressivo por faixas (estilo tabela progressiva) sobre Valores de Referência (VR).",
      "Verificação de elegibilidade: mínimo de 9 contribuições nos últimos 12 meses e teto anual de 6 VRs por família.",
      "Controle de prazos de solicitação (60 dias), prestação de contas de antecipações (30 dias) e reajuste anual pelo IPCA.",
    ],
    challenge:
      "Eliminar divergências manuais na aplicação da tabela progressiva de participação do FAS (faixas de 100% a 80%) e garantir rastreabilidade das liberações, saldos mínimos do fundo e comunicações ao Conselho Deliberativo.",
    architecture:
      "Regras de negócio modeladas diretamente a partir da Norma Regimental nº 02/2019, com aritmética determinística para faixas progressivas, controle de saldo mínimo de segurança (1 VR), exceções regimentais documentadas e integração conceitual ao ecossistema CIBIPE.",
    deliverables: [
      "Simulador e memória de cálculo progressiva por faixa de Valor de Referência",
      "Validação automática de adimplência e limite anual acumulado (6 VRs)",
      "Acompanhamento de reembolsos, antecipações e devoluções de saldo",
      "Histórico transparente para prestação de contas à Diretoria e Conselho",
    ],
    stack: ["Python", "Regras Regimentais", "Cálculo Progressivo", "Modelagem Financeira", "Web / PDF"],
  },
  {
    id: "mala-e-conta",
    title: "Mala e Conta — Conta de Viagem",
    tagline: "App Privado Mobile-First, PWA Offline e APK Android para Despesas",
    category: "mobile",
    categoryLabel: "Mobile / PWA",
    status: "v1.0.0 + APK Android",
    featured: false,
    summary:
      "Aplicativo privado para registrar, dividir, acertar e compartilhar relatórios de despesas de viagens em família/grupo, com funcionamento offline e precisão de centavos.",
    highlights: [
      "Aritmética 100% em centavos inteiros (zero erro de ponto flutuante) e 5 modos flexíveis de divisão.",
      "Acesso exclusivo via Google OAuth 2.0 (PKCE S256 + JWKS), cookies HttpOnly, CSRF e AuditLog.",
      "PWA instalável + APK Android com fila offline em IndexedDB, sincronização idempotente e relatórios PDF/CSV/JSON.",
    ],
    challenge:
      "Permitir lançamentos rápidos durante viagens mesmo sem sinal de internet, conciliando múltiplos pagadores, diferentes pesos (adultos/crianças/grupos) e fechamento exato até o último centavo.",
    architecture:
      "Full-Stack em Next.js + TypeScript + Prisma + PostgreSQL, empacotamento Android APK, sincronização com detecção de conflito (HTTP 409), suíte unitária em Vitest e testes E2E mobile em Playwright, pronto para VPS Linux com Docker e Caddy.",
    deliverables: [
      "5 modos de rateio (partes iguais, participantes, pesos, valores/% e grupos)",
      "Algoritmo de acerto com número mínimo de transferências",
      "Backup/restauração JSON validada com pré-visualização sem links públicos",
      "Build de produção validado com Typecheck, Vitest e Playwright",
    ],
    stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "PWA / IndexedDB", "Android APK", "Vitest", "Playwright"],
  },
  {
    id: "automacoes-pje-ia",
    title: "Automações PJe, Fluxos & Engenharia Multi-IA",
    tagline: "Automação de Rotinas Judiciais, Dashboards BI e Skills Compartilhados",
    category: "judiciario",
    categoryLabel: "Judiciário & Automação",
    status: "Em uso produtivo",
    featured: false,
    summary:
      "Ecossistema de scripts Python, engenharia de fluxos PJe (jBPM/EL) e agentes especializados para eliminar tarefas repetitivas e elevar a confiabilidade operacional.",
    highlights: [
      "Automação em Python para cadastro em lote de servidores externos (1º e 2º graus) e configuração de competências via Excel.",
      "Extração estruturada de dados processuais, etiquetagem penal, geração de dashboards OpenXML e sincronização de Relatório BI.",
      "Arquitetura de skills reutilizáveis multi-IA (TDD, Code Review, Dev CIBIPE, Dev TRF5 e rotinas de secretaria).",
    ],
    challenge:
      "Reduzir drasticamente horas gastas em cadastros manuais, conferências repetitivas de prazos e consolidação de planilhas gerenciais, mantendo rastreabilidade e intervenção humana nas decisões críticas.",
    architecture:
      "Scripts modulares em Python integrados a automação de navegador (CDP), manipulação de planilhas OpenXML/Google Sheets, análise de código Java/Seam para Expressões de Linguagem (EL) em fluxos XML/BPMN e base de conhecimento padronizada em Markdown para múltiplos agentes de IA.",
    deliverables: [
      "Redução drástica de tempo em cadastros e configurações de competências no PJe",
      "Relatórios gerenciais e dashboards automatizados por órgão julgador",
      "Biblioteca pessoal de skills padronizados para TDD e Code Review",
      "Documentação técnica viva compartilhada entre múltiplos modelos de IA",
    ],
    stack: ["Python", "Automação Web/CDP", "Excel / OpenXML", "jBPM / EL (PJe)", "Google Sheets API", "Engenharia de IA"],
  },
];

// ============================================================================
// Renderização & Interatividade
// ============================================================================

const projectsGrid = document.getElementById("projects-grid");
const filterButtons = document.querySelectorAll(".filter-btn");
const contactActions = document.getElementById("contact-actions");
const modal = document.getElementById("project-modal");
const modalBadge = document.getElementById("modal-badge");
const modalTitle = document.getElementById("modal-title");
const modalBody = document.getElementById("modal-body");
const modalCloseBtn = document.getElementById("modal-close");
const themeToggle = document.getElementById("theme-toggle");
const themeIcon = document.getElementById("theme-icon");
const mobileMenuBtn = document.getElementById("mobile-menu-btn");
const mainNav = document.getElementById("main-nav");

let lastFocusedElement = null;

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

function renderContacts() {
  contactActions.innerHTML = CONTACTS.map((item) => {
    const cls = item.variant === "primary" ? "btn btn-primary" : "btn btn-secondary";
    const attrs = item.external ? 'target="_blank" rel="noopener noreferrer"' : "";
    return `<a class="${cls}" href="${escapeHtml(item.href)}" ${attrs}>${escapeHtml(item.label)}</a>`;
  }).join("");
}

function renderProjects(filter = "todos") {
  const filtered =
    filter === "todos" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  projectsGrid.innerHTML = filtered
    .map(
      (project) => `
      <article class="project-card ${project.featured ? "featured" : ""}">
        <div class="project-top">
          <span class="project-badge">${escapeHtml(project.categoryLabel)}</span>
          <span class="project-status">${escapeHtml(project.status)}</span>
        </div>

        <h3>${escapeHtml(project.title)}</h3>
        <p class="project-tagline">${escapeHtml(project.tagline)}</p>
        <p class="project-summary">${escapeHtml(project.summary)}</p>

        <ul class="project-highlights">
          ${project.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
        </ul>

        <div class="project-footer">
          <ul class="tag-list" aria-label="Tecnologias utilizadas">
            ${project.stack.map((tech) => `<li>${escapeHtml(tech)}</li>`).join("")}
          </ul>

          <button
            type="button"
            class="detail-btn"
            data-project-id="${escapeHtml(project.id)}"
          >
            Ver arquitetura e detalhes <span aria-hidden="true">→</span>
          </button>
        </div>
      </article>
    `
    )
    .join("");
}

function openProjectModal(projectId) {
  const project = PROJECTS.find((p) => p.id === projectId);
  if (!project) return;

  lastFocusedElement = document.activeElement;
  modalBadge.textContent = `${project.categoryLabel} · ${project.status}`;
  modalTitle.textContent = project.title;

  modalBody.innerHTML = `
    <div class="modal-section">
      <h4>Desafio</h4>
      <p>${escapeHtml(project.challenge)}</p>
    </div>

    <div class="modal-section">
      <h4>Arquitetura &amp; Decisões Técnicas</h4>
      <p>${escapeHtml(project.architecture)}</p>
    </div>

    <div class="modal-section">
      <h4>Entregas &amp; Diferenciais</h4>
      <ul>
        ${project.deliverables.map((d) => `<li>${escapeHtml(d)}</li>`).join("")}
      </ul>
    </div>

    <div class="modal-section">
      <h4>Stack</h4>
      <ul class="tag-list">
        ${project.stack.map((tech) => `<li>${escapeHtml(tech)}</li>`).join("")}
      </ul>
    </div>
  `;

  modal.hidden = false;
  document.body.style.overflow = "hidden";
  modalCloseBtn.focus();
}

function closeProjectModal() {
  if (modal.hidden) return;
  modal.hidden = true;
  document.body.style.overflow = "";
  if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
    lastFocusedElement.focus();
  }
}

// Filtros de projeto
filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");
    renderProjects(btn.dataset.filter);
  });
});

// Delegação de clique para abrir detalhes
projectsGrid.addEventListener("click", (event) => {
  const btn = event.target.closest("[data-project-id]");
  if (btn) {
    openProjectModal(btn.dataset.projectId);
  }
});

modalCloseBtn.addEventListener("click", closeProjectModal);
modal.addEventListener("click", (event) => {
  if (event.target === modal) closeProjectModal();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeProjectModal();
});

// Tema Claro / Escuro
function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  themeIcon.textContent = theme === "dark" ? "☀️" : "🌙";
  localStorage.setItem("portfolio-theme", theme);
}

const savedTheme = localStorage.getItem("portfolio-theme");
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
applyTheme(savedTheme || (prefersDark ? "dark" : "light"));

themeToggle.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme");
  applyTheme(current === "dark" ? "light" : "dark");
});

// Menu mobile
mobileMenuBtn.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
});

mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    mobileMenuBtn.setAttribute("aria-expanded", "false");
  });
});

// Inicialização
document.getElementById("current-year").textContent = new Date().getFullYear();
renderContacts();
renderProjects("todos");
