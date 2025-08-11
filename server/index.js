const express = require("express");
const cors = require("cors");
const { Item, initDB } = require("./db");

const PORT = process.env.PORT || 3000;
const app = express();
app.use(cors());
app.use(express.json());

// Health
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", service: "node-rest-api", time: new Date().toISOString() });
});

// CRUD
app.get("/api/items", async (_req, res) => res.json(await Item.findAll({ order: [["id","ASC"]] })));
app.get("/api/items/:id", async (req, res) => {
  const row = await Item.findByPk(Number(req.params.id));
  if (!row) return res.status(404).json({ error: "Item not found" });
  res.json(row);
});
app.post("/api/items", async (req, res) => {
  const { name, qty } = req.body || {};
  if (!name || typeof name !== "string") return res.status(400).json({ error: "Field 'name' required" });
  const created = await Item.create({ name: name.trim(), qty: Number.isFinite(qty) ? Number(qty) : 1 });
  res.status(201).json(created);
});
app.put("/api/items/:id", async (req, res) => {
  const row = await Item.findByPk(Number(req.params.id));
  if (!row) return res.status(404).json({ error: "Item not found" });
  const { name, qty } = req.body || {};
  if (name !== undefined) {
    if (typeof name !== "string" || !name.trim()) return res.status(400).json({ error: "Bad 'name'" });
    row.name = name.trim();
  }
  if (qty !== undefined) {
    const q = Number(qty);
    if (!Number.isFinite(q)) return res.status(400).json({ error: "Bad 'qty'" });
    row.qty = q;
  }
  await row.save();
  res.json(row);
});
app.delete("/api/items/:id", async (req, res) => {
  const row = await Item.findByPk(Number(req.params.id));
  if (!row) return res.status(404).json({ error: "Item not found" });
  await row.destroy();
  res.json(row);
});

initDB().then(() => {
  app.listen(PORT, () => console.log(`API on http://localhost:${PORT}`));
}).catch((e) => { console.error("DB init error", e); process.exit(1); });
