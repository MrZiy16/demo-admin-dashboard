# Admin Panel UMKM 🏪

Admin panel manajemen UMKM berbasis React + Vite. Tanpa database — semua data disimpan di in-memory state.

## Fitur

- **Dashboard** — Statistik, grafik penjualan, pie chart kategori, transaksi terbaru
- **Produk** — CRUD produk, filter kategori, badge stok rendah
- **Transaksi** — CRUD transaksi, filter status, export (dummy)
- **Pelanggan** — Grid kartu pelanggan, tambah & hapus
- **Laporan** — Bar chart bulanan, tabel detail, download PDF (dummy)
- **Pengaturan** — Form profil usaha, toggle preferensi

## Cara Menjalankan

### 1. Install dependencies

```bash
npm install
```

### 2. Jalankan development server

```bash
npm run dev
```

### 3. Buka di browser

```
http://localhost:5173
```

## Tech Stack

- **React 18** — UI Framework
- **Vite** — Build tool & dev server
- **React Router v6** — Client-side routing
- **Recharts** — Grafik & chart
- **Lucide React** — Icon library

## Struktur Folder

```
src/
├── components/
│   ├── Layout.jsx      # Wrapper layout (sidebar + topbar)
│   ├── Sidebar.jsx     # Navigasi sidebar
│   ├── Topbar.jsx      # Header atas
│   └── Modal.jsx       # Komponen modal reusable
├── context/
│   └── AppContext.jsx  # Global state (React Context)
├── data/
│   └── mockData.js     # Data dummy
├── pages/
│   ├── Dashboard.jsx
│   ├── Produk.jsx
│   ├── Transaksi.jsx
│   ├── Pelanggan.jsx
│   ├── Laporan.jsx
│   └── Pengaturan.jsx
├── App.jsx             # Routing utama
├── main.jsx            # Entry point
└── index.css           # Global styles
```

## Build untuk Production

```bash
npm run build
```

Output akan ada di folder `dist/`.

---

Dibuat oleh M. Ibnu Ziyad · 2025
