const loginView = document.getElementById("loginView");
const panelView = document.getElementById("panelView");
const loginForm = document.getElementById("loginForm");
const loginMsg = document.getElementById("loginMsg");
const signOutBtn = document.getElementById("signOutBtn");
const projectForm = document.getElementById("projectForm");
const projectList = document.getElementById("projectList");
const formMsg = document.getElementById("formMsg");
const submitBtn = document.getElementById("submitBtn");
const cancelEditBtn = document.getElementById("cancelEditBtn");

let editingId = null;

// ---------- AUTH STATE ----------

auth.onAuthStateChanged((user) => {
  if (user) {
    loginView.style.display = "none";
    panelView.style.display = "block";
    renderProjects();
  } else {
    loginView.style.display = "flex";
    panelView.style.display = "none";
  }
});

loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  loginMsg.textContent = "";
  loginMsg.className = "msg";

  auth
    .signInWithEmailAndPassword(email, password)
    .catch((err) => {
      loginMsg.textContent = "Xatolik: email yoki parol noto'g'ri.";
      loginMsg.classList.add("error");
      console.error(err);
    });
});

signOutBtn.addEventListener("click", () => {
  auth.signOut();
});

// ---------- CRUD ----------

async function renderProjects() {
  projectList.innerHTML = '<p class="empty-state">yuklanmoqda...</p>';
  try {
    const snapshot = await db.collection("projects").orderBy("sortOrder", "asc").get();
    if (snapshot.empty) {
      projectList.innerHTML = '<p class="empty-state">Hali loyiha qo\'shilmagan. Yuqoridagi forma orqali birinchisini qo\'shing.</p>';
      return;
    }
    projectList.innerHTML = snapshot.docs
      .map((doc) => {
        const p = doc.data();
        return `
          <div class="card">
            <div class="card-head">
              <div class="card-title">${p.icon || "📁"} ${p.title}</div>
            </div>
            <p>${p.description}</p>
            <div class="tag-row">${(p.tags || []).map((t) => `<span class="tag">${t}</span>`).join("")}</div>
            <div class="btn-row" style="margin-top:16px;margin-bottom:0">
              <button class="btn" data-edit="${doc.id}">edit</button>
              <button class="btn btn-danger" data-delete="${doc.id}">delete</button>
            </div>
          </div>
        `;
      })
      .join("");

    projectList.querySelectorAll("[data-edit]").forEach((btn) => {
      btn.addEventListener("click", () => startEdit(btn.getAttribute("data-edit")));
    });
    projectList.querySelectorAll("[data-delete]").forEach((btn) => {
      btn.addEventListener("click", () => deleteProject(btn.getAttribute("data-delete")));
    });
  } catch (err) {
    projectList.innerHTML = '<p class="empty-state">Yuklashda xatolik yuz berdi.</p>';
    console.error(err);
  }
}

async function startEdit(id) {
  const doc = await db.collection("projects").doc(id).get();
  if (!doc.exists) return;
  const p = doc.data();
  editingId = id;
  document.getElementById("icon").value = p.icon || "";
  document.getElementById("title").value = p.title || "";
  document.getElementById("description").value = p.description || "";
  document.getElementById("link").value = p.link || "";
  document.getElementById("status").value = p.status || "in progress";
  document.getElementById("tags").value = (p.tags || []).join(", ");
  document.getElementById("sortOrder").value = p.sortOrder || 0;
  submitBtn.textContent = "loyihani yangilash";
  cancelEditBtn.style.display = "inline-flex";
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function resetForm() {
  editingId = null;
  projectForm.reset();
  submitBtn.textContent = "loyiha qo'shish";
  cancelEditBtn.style.display = "none";
}

cancelEditBtn.addEventListener("click", resetForm);

async function deleteProject(id) {
  if (!confirm("Bu loyihani o'chirmoqchimisiz?")) return;
  await db.collection("projects").doc(id).delete();
  renderProjects();
}

projectForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  formMsg.textContent = "";
  formMsg.className = "msg";

  const data = {
    icon: document.getElementById("icon").value.trim() || "📁",
    title: document.getElementById("title").value.trim(),
    description: document.getElementById("description").value.trim(),
    link: document.getElementById("link").value.trim(),
    status: document.getElementById("status").value,
    tags: document
      .getElementById("tags")
      .value.split(",")
      .map((t) => t.trim())
      .filter(Boolean),
    sortOrder: Number(document.getElementById("sortOrder").value) || 0,
  };

  if (!data.title || !data.description) {
    formMsg.textContent = "Sarlavha va tavsif kiritilishi shart.";
    formMsg.classList.add("error");
    return;
  }

  try {
    if (editingId) {
      await db.collection("projects").doc(editingId).update(data);
      formMsg.textContent = "Loyiha yangilandi.";
    } else {
      await db.collection("projects").add(data);
      formMsg.textContent = "Loyiha qo'shildi.";
    }
    formMsg.classList.add("success");
    resetForm();
    renderProjects();
  } catch (err) {
    formMsg.textContent = "Saqlashda xatolik yuz berdi.";
    formMsg.classList.add("error");
    console.error(err);
  }
});
