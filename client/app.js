// client/app.js
const API_BASE = "http://localhost:3000/api";

const $ = (sel) => document.querySelector(sel);
const itemsBody = $("#itemsBody");
const nameInput = $("#name");
const qtyInput = $("#qty");
const addBtn = $("#addBtn");

async function fetchJSON(url, options) {
  const res = await fetch(url, {
    headers: { "Content-Type": "application/json" },
    ...options
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || `HTTP ${res.status}`);
  }
  return res.json();
}

async function loadItems() {
  itemsBody.innerHTML = `<tr><td colspan="4">Cargando...</td></tr>`;
  try {
    const items = await fetchJSON(`${API_BASE}/items`);
    if (!items.length) {
      itemsBody.innerHTML = `<tr><td colspan="4"><em>Sin datos</em></td></tr>`;
      return;
    }
    itemsBody.innerHTML = items.map(rowHTML).join("");
  } catch (e) {
    itemsBody.innerHTML = `<tr><td colspan="4" style="color:red;">Error: ${e.message}</td></tr>`;
  }
}

function rowHTML(item) {
  return `<tr>
    <td>${item.id}</td>
    <td>${escapeHTML(item.name)}</td>
    <td>${item.qty}</td>
    <td>
      <button onclick="onEdit(${item.id})">Editar</button>
      <button onclick="onDelete(${item.id})">Eliminar</button>
    </td>
  </tr>`;
}

function escapeHTML(str) {
  return String(str).replace(/[&<>"']/g, s => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#039;"
  })[s]);
}

addBtn.addEventListener("click", async () => {
  const name = nameInput.value.trim();
  const qty = Number(qtyInput.value || 1);
  if (!name) { alert("Ingresa un nombre"); return; }
  try {
    await fetchJSON(`${API_BASE}/items`, {
      method: "POST",
      body: JSON.stringify({ name, qty })
    });
    nameInput.value = "";
    qtyInput.value = "";
    await loadItems();
  } catch (e) {
    alert("Error: " + e.message);
  }
});

window.onEdit = async (id) => {
  const name = prompt("Nuevo nombre:");
  if (name === null) return;
  const qtyStr = prompt("Nueva cantidad:");
  if (qtyStr === null) return;
  const qty = Number(qtyStr);
  if (!Number.isFinite(qty)) { alert("Cantidad inválida"); return; }
  try {
    await fetchJSON(`${API_BASE}/items/${id}`, {
      method: "PUT",
      body: JSON.stringify({ name, qty })
    });
    await loadItems();
  } catch (e) {
    alert("Error: " + e.message);
  }
};

window.onDelete = async (id) => {
  if (!confirm("¿Seguro de eliminar?")) return;
  try {
    await fetchJSON(`${API_BASE}/items/${id}`, { method: "DELETE" });
    await loadItems();
  } catch (e) {
    alert("Error: " + e.message);
  }
};

loadItems();
