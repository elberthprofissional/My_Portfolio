/* ============================================================
   SEUS PROJETOS — edite só esta lista.
   status: "vendido" | "open source" | "" (vazio)
   logo: caminho do arquivo dentro da pasta assets/
   links: deixe "" (vazio) se não tiver.
   ============================================================ */
const projects = [
  {
    title: "DG Motos BH",
    logo: "assets/dg-motos.webp",
    logoFit: "contain",
    status: "vendido",
    desc: "Site e sistema de uma loja de motos seminovas em Belo Horizonte. A vitrine mostra o estoque e o painel controla fotos, preço, promoção e venda. O painel instala no celular, então o dono cadastra a moto no mesmo dia que ela chega.",
    stack: ["React 19", "TypeScript", "Vite", "Supabase", "Tailwind", "PWA"],
    site: "https://dg-motos-bh.vercel.app",
    repo: "https://github.com/elberthprofissional/Dg_Motos_BH"
  },
  {
    title: "Black Diamond",
    logo: "assets/black-diamond.webp",
    logoFit: "contain",
    status: "vendido",
    desc: "Agenda da Barbearia Black Diamond. O cliente escolhe os serviços, vê os horários livres e confirma no WhatsApp, sem criar conta. O dono enxerga o dia no painel: quem é o próximo, quem já chegou, quanto entrou. Fiz tudo e depois vendi o sistema.",
    stack: ["React 18", "TypeScript", "Vite", "Supabase", "Vercel"],
    site: "",
    repo: ""
  },
  {
    title: "Naja TV",
    logo: "assets/naja-tv.webp",
    logoFit: "cover",
    status: "open source",
    desc: "Launcher de Android TV no estilo Apple TV: uma fileira de apps, tema com papel de parede e nenhum app da operadora ocupando a tela. Nasceu de um fork do CleanYourTV, com as ferramentas de limpeza em Python e ADB.",
    stack: ["Java", "Android", "Python", "ADB", "MIT"],
    site: "",
    repo: "https://github.com/elberthmayan/Naja-Tv"
  }
];

const list = document.getElementById("project-list");

const arrow = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M9 7h8v8"/></svg>`;

function statusTag(status) {
  if (!status) return "";
  const cls = status === "vendido" ? "sold" : "open";
  return `<span class="tag ${cls}">${status}</span>`;
}

function links(p) {
  const out = [];
  if (p.site) out.push(`<a class="plink" href="${p.site}" target="_blank" rel="noopener">Ver site ${arrow}</a>`);
  if (p.repo) {
    const label = p.site ? "Código" : "Ver no GitHub";
    out.push(`<a class="plink${p.site ? " ghost" : ""}" href="${p.repo}" target="_blank" rel="noopener">${label} ${arrow}</a>`);
  }
  if (!out.length) out.push(`<span class="no-links">código privado</span>`);
  return out.join("");
}

list.innerHTML = projects.map((p, i) => `
  <article class="project">
    <div class="logo${p.logoFit === "cover" ? " logo-cover" : ""}">
      <img src="${p.logo}" alt="Logo de ${p.title}" loading="lazy" width="120" height="120" />
    </div>

    <div class="project-body">
      <div class="project-top">
        <span class="num">${String(i + 1).padStart(2, "0")}</span>
        <h3>${p.title}</h3>
        ${statusTag(p.status)}
      </div>
      <p class="project-desc">${p.desc}</p>
      ${p.stack.length ? `<ul class="stack">${p.stack.map((s) => `<li>${s}</li>`).join("")}</ul>` : ""}
    </div>

    <div class="project-links">${links(p)}</div>
  </article>
`).join("");

/* ---------- Contagem dos números do topo ---------- */
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function countUp(el, delay) {
  const target = Number(el.dataset.count);
  if (reduced) {
    el.textContent = target;
    return;
  }

  const duration = 900;
  let start = null;

  const step = (now) => {
    if (start === null) start = now + delay;
    const p = Math.min(Math.max((now - start) / duration, 0), 1);
    const eased = 1 - Math.pow(1 - p, 3); // começa rápido e freia no fim
    el.textContent = Math.round(target * eased);
    if (p < 1) requestAnimationFrame(step);
  };

  el.textContent = "0";
  requestAnimationFrame(step);
}

const numbers = document.querySelectorAll("[data-count]");

const factsObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const i = [...numbers].indexOf(entry.target);
      countUp(entry.target, i * 140);
      factsObserver.unobserve(entry.target);
    });
  },
  { threshold: 0.4 }
);

numbers.forEach((el) => factsObserver.observe(el));

/* ---------- Tema claro / escuro ---------- */
const root = document.documentElement;
const toggle = document.getElementById("theme-toggle");

toggle.addEventListener("click", () => {
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", next);
  try { localStorage.setItem("tema", next); } catch (e) {}
});

document.getElementById("year").textContent = new Date().getFullYear();
