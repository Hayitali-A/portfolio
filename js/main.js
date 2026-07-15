// ---------- THEME (dark / light) ----------

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  const btn = document.getElementById("themeToggle");
  if (btn) btn.textContent = theme === "light" ? "🌙" : "☀️";
}

function initTheme() {
  const saved = localStorage.getItem("theme") || "dark";
  applyTheme(saved);
  const btn = document.getElementById("themeToggle");
  if (btn) {
    btn.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
      const next = current === "light" ? "dark" : "light";
      localStorage.setItem("theme", next);
      applyTheme(next);
    });
  }
}

// ---------- NAV: active link ----------

function markActiveNav() {
  const path = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a").forEach((a) => {
    if (a.getAttribute("href") === path) a.classList.add("active");
  });
}

// ---------- HERO TERMINAL TYPING EFFECT ----------

function typeTerminal(elId, lines, speed = 28, lineDelay = 450) {
  const el = document.getElementById(elId);
  if (!el) return;
  el.innerHTML = "";
  let lineIndex = 0;

  function typeLine() {
    if (lineIndex >= lines.length) return;
    const { prompt, text, output } = lines[lineIndex];
    const row = document.createElement("div");
    row.className = "line";
    const promptSpan = prompt ? `<span class="prompt">${prompt}</span> ` : "";
    row.innerHTML = promptSpan;
    el.appendChild(row);

    let charIndex = 0;
    const typing = setInterval(() => {
      row.innerHTML = promptSpan + text.slice(0, charIndex) + '<span class="term-cursor"></span>';
      charIndex++;
      if (charIndex > text.length) {
        clearInterval(typing);
        row.innerHTML = promptSpan + text;
        if (output) {
          const outRow = document.createElement("div");
          outRow.className = "line out";
          outRow.textContent = output;
          el.appendChild(outRow);
        }
        lineIndex++;
        setTimeout(typeLine, lineDelay);
      }
    }, speed);
  }
  typeLine();
}

// ---------- PROJECTS: load from Firestore, fallback to defaults ----------

const FALLBACK_PROJECTS = [
  {
    icon: "🌐",
    title: "Portfolio Website",
    description:
      "Shu sayt — HTML, CSS va JavaScript bilan qo'lda qurilgan, Firebase orqali ishlaydigan admin panelga ega shaxsiy portfolio.",
    link: "",
    status: "live",
    tags: ["HTML", "CSS", "JavaScript", "Firebase"],
  },
  {
    icon: "🎨",
    title: "CSS Layout Playground",
    description:
      "Flexbox, position va background xususiyatlarini mashq qilish uchun yaratilgan kichik loyihalar to'plami.",
    link: "",
    status: "in progress",
    tags: ["HTML", "CSS"],
  },
  {
    icon: "🔐",
    title: "HTB Write-ups",
    description:
      "HackTheBox mashinalari va CTF laboratoriyalarini yechish jarayonini hujjatlashtirish (SSRF, privesc, Active Directory).",
    link: "",
    status: "in progress",
    tags: ["Cybersecurity", "Linux", "Networking"],
  },
];

function projectCard(p) {
  const statusClass = p.status === "live" ? "status-live" : "status-progress";
  const statusLabel = p.status === "live" ? "live" : "in progress";
  const tags = (p.tags || [])
    .map((t) => `<span class="tag">${t}</span>`)
    .join("");
  const linkHtml = p.link
    ? `<a class="card-link" href="${p.link}" target="_blank" rel="noopener">repository: ${p.link} →</a>`
    : "";

  return `
    <div class="card">
      <div class="card-head">
        <div class="card-title">${p.icon || "📁"} ${p.title}</div>
        <span class="${statusClass}">${statusLabel}</span>
      </div>
      <p>${p.description}</p>
      <div class="tag-row">${tags}</div>
      ${linkHtml ? `<div style="margin-top:14px">${linkHtml}</div>` : ""}
    </div>
  `;
}

async function loadProjects(containerId) {
  const el = document.getElementById(containerId);
  if (!el) return;

  // Firebase ulanmagan yoki hali sozlanmagan bo'lsa — fallback ma'lumotlarni ko'rsatamiz
  if (typeof db === "undefined") {
    el.innerHTML = FALLBACK_PROJECTS.map(projectCard).join("");
    return;
  }

  try {
    const snapshot = await db.collection("projects").orderBy("sortOrder", "asc").get();
    if (snapshot.empty) {
      el.innerHTML = FALLBACK_PROJECTS.map(projectCard).join("");
      return;
    }
    el.innerHTML = snapshot.docs.map((doc) => projectCard(doc.data())).join("");
  } catch (err) {
    console.error("Loyihalarni yuklashda xatolik:", err);
    el.innerHTML = FALLBACK_PROJECTS.map(projectCard).join("");
  }
}

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  markActiveNav();
});
