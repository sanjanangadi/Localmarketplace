// Artloom back-end: Express server + JSON-file database (db.json)
const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
const ADMIN_PIN = process.env.ADMIN_PIN || "1234"; // change this before deploying
const DB_FILE = path.join(__dirname, "db.json");

// ---------- Tiny database layer ----------
const seed = {
  artisans: [
    { id: 1, name: "Meera Devi", craft: "Blue Pottery", region: "Jaipur", phone: "90000 11111", bio: "Third-generation potter making quartz-glazed blue pottery.", emoji: "🏺", color: "#2f5aa8", verified: true, products: [{ n: "Glazed vase", p: 850 }, { n: "Tea set", p: 1800 }] },
    { id: 2, name: "Kutch Mahila Samiti", craft: "Embroidery", region: "Kutch", phone: "90000 22222", bio: "A women’s cooperative stitching mirror-work textiles.", emoji: "🧵", color: "#b3362f", verified: true, products: [{ n: "Mirror-work cushion cover", p: 450 }, { n: "Wall hanging", p: 1200 }] },
    { id: 3, name: "Ravi Kumar", craft: "Wooden Toys", region: "Channapatna", phone: "90000 33333", bio: "Lacquered wooden toys made with natural dyes.", emoji: "🪀", color: "#e3a72f", verified: true, products: [{ n: "Spinning top set", p: 300 }, { n: "Rattle", p: 150 }] },
    { id: 4, name: "Sunita Jha", craft: "Painting", region: "Madhubani", phone: "90000 44444", bio: "Madhubani paintings on handmade paper.", emoji: "🎨", color: "#3f8a5a", verified: true, products: [{ n: "Fish motif painting", p: 1500 }] },
    { id: 5, name: "Imran Ali", craft: "Metalwork", region: "Bidar", phone: "90000 55555", bio: "Bidri silver-inlay work on zinc.", emoji: "🪔", color: "#4a4f6e", verified: false, products: [{ n: "Inlay box", p: 2200 }] }
  ],
  enquiries: []
};
function readDB() {
  if (!fs.existsSync(DB_FILE)) writeDB(seed);
  return JSON.parse(fs.readFileSync(DB_FILE, "utf8"));
}
function writeDB(data) {
  const tmp = DB_FILE + ".tmp";
  fs.writeFileSync(tmp, JSON.stringify(data, null, 2));
  fs.renameSync(tmp, DB_FILE); // safe write
}
const clean = (v, max) => String(v ?? "").trim().slice(0, max);

// ---------- Middleware ----------
app.use(express.json({ limit: "2mb" }));
app.use(express.static(path.join(__dirname, "public")));

function requireAdmin(req, res, next) {
  if (req.get("x-admin-pin") !== ADMIN_PIN) return res.status(401).json({ error: "Wrong PIN" });
  next();
}

// ---------- Public routes ----------
app.get("/api/artisans", (req, res) => {
  res.json(readDB().artisans.filter(a => a.verified));
});

app.post("/api/artisans", (req, res) => {
  const b = req.body || {};
  const name = clean(b.name, 80), craft = clean(b.craft, 60), region = clean(b.region, 60), phone = clean(b.phone, 30);
  if (!name || !craft || !region || !phone) return res.status(400).json({ error: "Name, craft, region and phone are required" });
  const db = readDB();
  const products = [];
  if (clean(b.productName, 80)) products.push({ n: clean(b.productName, 80), p: Math.max(0, Number(b.price) || 0) });
  const photo = typeof b.photo === "string" && b.photo.startsWith("data:image/") && b.photo.length < 400000 ? b.photo : null;
  const artisan = {
    id: db.artisans.reduce((m, a) => Math.max(m, a.id), 0) + 1,
    name, craft, region, phone, bio: clean(b.bio, 400),
    emoji: "🧶", color: "#1f2a5a", photo, verified: false, products
  };
  db.artisans.push(artisan);
  writeDB(db);
  res.status(201).json({ ok: true });
});

app.post("/api/enquiries", (req, res) => {
  const b = req.body || {};
  const db = readDB();
  const artisan = db.artisans.find(a => a.id === Number(b.artisanId) && a.verified);
  const from = clean(b.from, 80), contact = clean(b.contact, 80), msg = clean(b.msg, 1000);
  if (!artisan || !from || !contact || !msg) return res.status(400).json({ error: "Please fill all fields" });
  db.enquiries.unshift({
    id: Date.now(), artisanId: artisan.id, to: artisan.name, from, contact, msg,
    type: b.type === "order" ? "order" : "enquiry", at: new Date().toISOString()
  });
  writeDB(db);
  res.status(201).json({ ok: true });
});

// ---------- Admin routes ----------
app.post("/api/admin/login", requireAdmin, (req, res) => res.json({ ok: true }));
app.get("/api/admin/artisans", requireAdmin, (req, res) => res.json(readDB().artisans));
app.get("/api/admin/enquiries", requireAdmin, (req, res) => res.json(readDB().enquiries));
app.patch("/api/admin/artisans/:id/verify", requireAdmin, (req, res) => {
  const db = readDB();
  const a = db.artisans.find(x => x.id === Number(req.params.id));
  if (!a) return res.status(404).json({ error: "Not found" });
  a.verified = true;
  writeDB(db);
  res.json({ ok: true });
});
app.delete("/api/admin/artisans/:id", requireAdmin, (req, res) => {
  const db = readDB();
  db.artisans = db.artisans.filter(x => x.id !== Number(req.params.id));
  writeDB(db);
  res.json({ ok: true });
});

app.listen(PORT, () => console.log(`Artloom running at http://localhost:${PORT}`));