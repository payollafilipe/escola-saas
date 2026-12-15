/* /tema-escola.js — Motor de paletas pré-definidas para todo o site */
(function () {
  const PALETAS = [
    { id: "azul",      nome: "Azul Institucional", cor: "#1456b8", acento: "#0ea5e9" },
    { id: "esmeralda", nome: "Verde Esmeralda",    cor: "#047857", acento: "#14b8a6" },
    { id: "indigo",    nome: "Índigo Acadêmico",   cor: "#4338ca", acento: "#8b5cf6" },
    { id: "bordo",     nome: "Bordô Clássico",     cor: "#9f1239", acento: "#f43f5e" },
    { id: "terracota", nome: "Terracota",          cor: "#c2410c", acento: "#f59e0b" },
    { id: "grafite",   nome: "Grafite Minimal",    cor: "#334155", acento: "#64748b" }
  ];

  const CSS = `
    :root {
      --hero-1:#06142e; --hero-2:#0d326b; --hero-3:#134e9c; --hero-accent:#38bdf8; --hero-soft:#bae6fd;
    }

    /* VERDE ESMERALDA */
    :root[data-palette="esmeralda"] {
      --b900:#052e22; --b800:#064e3b; --b700:#047857; --b600:#059669; --b500:#10b981; --b400:#34d399;
      --b100:#d1fae5; --b50:#ecfdf5; --cyan:#14b8a6;
      --blue-primary:#047857; --blue-light:#ecfdf5; --blue-border:#a7f3d0;
      --bg-mesh-1:rgba(16,185,129,.11); --bg-mesh-2:rgba(20,184,166,.09);
      --hero-1:#04241b; --hero-2:#064e3b; --hero-3:#047857; --hero-accent:#34d399; --hero-soft:#a7f3d0;
    }
    :root[data-palette="esmeralda"][data-theme="dark"] {
      --blue-primary:#34d399; --blue-light:rgba(6,78,59,.34); --blue-border:rgba(52,211,153,.30);
      --b50:rgba(6,78,59,.28); --b100:rgba(4,120,87,.30);
      --bg-mesh-1:rgba(52,211,153,.12); --bg-mesh-2:rgba(20,184,166,.10);
    }
    @media (prefers-color-scheme: dark) {
      :root[data-palette="esmeralda"]:not([data-theme="light"]) {
        --blue-primary:#34d399; --blue-light:rgba(6,78,59,.34); --blue-border:rgba(52,211,153,.30);
        --b50:rgba(6,78,59,.28); --b100:rgba(4,120,87,.30);
        --bg-mesh-1:rgba(52,211,153,.12); --bg-mesh-2:rgba(20,184,166,.10);
      }
    }

    /* ÍNDIGO ACADÊMICO */
    :root[data-palette="indigo"] {
      --b900:#1e1b4b; --b800:#312e81; --b700:#4338ca; --b600:#4f46e5; --b500:#6366f1; --b400:#818cf8;
      --b100:#e0e7ff; --b50:#eef2ff; --cyan:#8b5cf6;
      --blue-primary:#4338ca; --blue-light:#eef2ff; --blue-border:#c7d2fe;
      --bg-mesh-1:rgba(99,102,241,.11); --bg-mesh-2:rgba(139,92,246,.09);
      --hero-1:#17133a; --hero-2:#312e81; --hero-3:#4338ca; --hero-accent:#a78bfa; --hero-soft:#ddd6fe;
    }
    :root[data-palette="indigo"][data-theme="dark"] {
      --blue-primary:#818cf8; --blue-light:rgba(49,46,129,.34); --blue-border:rgba(129,140,248,.32);
      --b50:rgba(49,46,129,.28); --b100:rgba(67,56,202,.30);
      --bg-mesh-1:rgba(129,140,248,.13); --bg-mesh-2:rgba(167,139,250,.11);
    }
    @media (prefers-color-scheme: dark) {
      :root[data-palette="indigo"]:not([data-theme="light"]) {
        --blue-primary:#818cf8; --blue-light:rgba(49,46,129,.34); --blue-border:rgba(129,140,248,.32);
        --b50:rgba(49,46,129,.28); --b100:rgba(67,56,202,.30);
        --bg-mesh-1:rgba(129,140,248,.13); --bg-mesh-2:rgba(167,139,250,.11);
      }
    }

    /* BORDÔ CLÁSSICO */
    :root[data-palette="bordo"] {
      --b900:#3b0a1a; --b800:#6b122b; --b700:#9f1239; --b600:#be123c; --b500:#e11d48; --b400:#fb7185;
      --b100:#ffe4e6; --b50:#fff1f2; --cyan:#f43f5e;
      --blue-primary:#9f1239; --blue-light:#fff1f2; --blue-border:#fecdd3;
      --bg-mesh-1:rgba(225,29,72,.10); --bg-mesh-2:rgba(244,63,94,.08);
      --hero-1:#2d0714; --hero-2:#6b122b; --hero-3:#9f1239; --hero-accent:#fb7185; --hero-soft:#fecdd3;
    }
    :root[data-palette="bordo"][data-theme="dark"] {
      --blue-primary:#fb7185; --blue-light:rgba(136,19,55,.34); --blue-border:rgba(251,113,133,.32);
      --b50:rgba(136,19,55,.28); --b100:rgba(159,18,57,.30);
      --bg-mesh-1:rgba(251,113,133,.12); --bg-mesh-2:rgba(244,63,94,.10);
    }
    @media (prefers-color-scheme: dark) {
      :root[data-palette="bordo"]:not([data-theme="light"]) {
        --blue-primary:#fb7185; --blue-light:rgba(136,19,55,.34); --blue-border:rgba(251,113,133,.32);
        --b50:rgba(136,19,55,.28); --b100:rgba(159,18,57,.30);
        --bg-mesh-1:rgba(251,113,133,.12); --bg-mesh-2:rgba(244,63,94,.10);
      }
    }

    /* TERRACOTA */
    :root[data-palette="terracota"] {
      --b900:#431407; --b800:#7c2d12; --b700:#9a3412; --b600:#c2410c; --b500:#ea580c; --b400:#fb923c;
      --b100:#ffedd5; --b50:#fff7ed; --cyan:#f59e0b;
      --blue-primary:#c2410c; --blue-light:#fff7ed; --blue-border:#fed7aa;
      --bg-mesh-1:rgba(234,88,12,.10); --bg-mesh-2:rgba(245,158,11,.09);
      --hero-1:#361006; --hero-2:#7c2d12; --hero-3:#b45309; --hero-accent:#fbbf24; --hero-soft:#fde68a;
    }
    :root[data-palette="terracota"][data-theme="dark"] {
      --blue-primary:#fb923c; --blue-light:rgba(124,45,18,.36); --blue-border:rgba(251,146,60,.32);
      --b50:rgba(124,45,18,.28); --b100:rgba(154,52,18,.30);
      --bg-mesh-1:rgba(251,146,60,.12); --bg-mesh-2:rgba(245,158,11,.10);
    }
    @media (prefers-color-scheme: dark) {
      :root[data-palette="terracota"]:not([data-theme="light"]) {
        --blue-primary:#fb923c; --blue-light:rgba(124,45,18,.36); --blue-border:rgba(251,146,60,.32);
        --b50:rgba(124,45,18,.28); --b100:rgba(154,52,18,.30);
        --bg-mesh-1:rgba(251,146,60,.12); --bg-mesh-2:rgba(245,158,11,.10);
      }
    }

    /* GRAFITE MINIMAL */
    :root[data-palette="grafite"] {
      --b900:#0f172a; --b800:#1e293b; --b700:#334155; --b600:#475569; --b500:#64748b; --b400:#94a3b8;
      --b100:#e2e8f0; --b50:#f1f5f9; --cyan:#0ea5e9;
      --blue-primary:#334155; --blue-light:#f1f5f9; --blue-border:#cbd5e1;
      --bg-mesh-1:rgba(71,85,105,.10); --bg-mesh-2:rgba(100,116,139,.08);
      --hero-1:#090e1a; --hero-2:#1e293b; --hero-3:#334155; --hero-accent:#94a3b8; --hero-soft:#e2e8f0;
    }
    :root[data-palette="grafite"][data-theme="dark"] {
      --blue-primary:#cbd5e1; --blue-light:rgba(51,65,85,.38); --blue-border:rgba(148,163,184,.30);
      --b50:rgba(51,65,85,.30); --b100:rgba(71,85,105,.32);
      --bg-mesh-1:rgba(148,163,184,.11); --bg-mesh-2:rgba(100,116,139,.10);
    }
    @media (prefers-color-scheme: dark) {
      :root[data-palette="grafite"]:not([data-theme="light"]) {
        --blue-primary:#cbd5e1; --blue-light:rgba(51,65,85,.38); --blue-border:rgba(148,163,184,.30);
        --b50:rgba(51,65,85,.30); --b100:rgba(71,85,105,.32);
        --bg-mesh-1:rgba(148,163,184,.11); --bg-mesh-2:rgba(100,116,139,.10);
      }
    }
  `;

  const st = document.createElement("style");
  st.id = "tema-escola-paletas";
  st.textContent = CSS;
  document.head.appendChild(st);

  function aplicarPaletaEscola(slug, salvarCache = true) {
    const valida = PALETAS.some(p => p.id === slug) ? slug : "azul";
    if (valida === "azul") document.documentElement.removeAttribute("data-palette");
    else document.documentElement.setAttribute("data-palette", valida);
    if (salvarCache) {
      try { localStorage.setItem("escola_paleta", valida); } catch (_) {}
    }
    return valida;
  }

  // Aplica imediatamente a última paleta salva para evitar "flash" de cor ao abrir a página
  try {
    const cache = localStorage.getItem("escola_paleta");
    if (cache) aplicarPaletaEscola(cache, false);
  } catch (_) {}

  window.PALETAS_ESCOLA = PALETAS;
  window.aplicarPaletaEscola = aplicarPaletaEscola;
})();
