export const produkData = [
  { id: 1, nama: 'Nasi Kuning Special', kat: 'Makanan', harga: 15000, stok: 45, aktif: true },
  { id: 2, nama: 'Es Teh Manis', kat: 'Minuman', harga: 5000, stok: 8, aktif: true },
  { id: 3, nama: 'Kaos Batik Premium', kat: 'Fashion', harga: 95000, stok: 22, aktif: true },
  { id: 4, nama: 'Soto Ayam Kampung', kat: 'Makanan', harga: 18000, stok: 30, aktif: true },
  { id: 5, nama: 'Jus Alpukat', kat: 'Minuman', harga: 12000, stok: 6, aktif: true },
  { id: 6, nama: 'Kemeja Flannel', kat: 'Fashion', harga: 135000, stok: 15, aktif: false },
  { id: 7, nama: 'Bakwan Sayur', kat: 'Makanan', harga: 3000, stok: 50, aktif: true },
  { id: 8, nama: 'Kopi Hitam', kat: 'Minuman', harga: 8000, stok: 40, aktif: true },
  { id: 9, nama: 'Daster Motif Bunga', kat: 'Fashion', harga: 75000, stok: 9, aktif: true },
  { id: 10, nama: 'Charger Ponsel 65W', kat: 'Elektronik', harga: 45000, stok: 12, aktif: true },
  { id: 11, nama: 'Gado-gado Spesial', kat: 'Makanan', harga: 16000, stok: 25, aktif: true },
  { id: 12, nama: 'Earphone Bluetooth', kat: 'Elektronik', harga: 85000, stok: 7, aktif: true },
];

export const transaksiData = [
  { id: 'TRX-001', pel: 'Budi Santoso', produk: 'Nasi Kuning Special', qty: 2, total: 30000, tgl: '2025-05-01', status: 'Lunas' },
  { id: 'TRX-002', pel: 'Siti Rahayu', produk: 'Es Teh Manis', qty: 3, total: 15000, tgl: '2025-05-01', status: 'Lunas' },
  { id: 'TRX-003', pel: 'Ahmad Fauzi', produk: 'Kaos Batik Premium', qty: 1, total: 95000, tgl: '2025-05-02', status: 'Pending' },
  { id: 'TRX-004', pel: 'Dewi Lestari', produk: 'Soto Ayam Kampung', qty: 2, total: 36000, tgl: '2025-05-02', status: 'Lunas' },
  { id: 'TRX-005', pel: 'Hendra Kusuma', produk: 'Kopi Hitam', qty: 4, total: 32000, tgl: '2025-05-03', status: 'Lunas' },
  { id: 'TRX-006', pel: 'Rina Wahyuni', produk: 'Kemeja Flannel', qty: 1, total: 135000, tgl: '2025-05-03', status: 'Dibatalkan' },
  { id: 'TRX-007', pel: 'Joko Prasetyo', produk: 'Jus Alpukat', qty: 2, total: 24000, tgl: '2025-05-04', status: 'Lunas' },
  { id: 'TRX-008', pel: 'Mega Putri', produk: 'Daster Motif Bunga', qty: 2, total: 150000, tgl: '2025-05-04', status: 'Pending' },
  { id: 'TRX-009', pel: 'Agus Setiawan', produk: 'Charger Ponsel 65W', qty: 1, total: 45000, tgl: '2025-05-05', status: 'Lunas' },
  { id: 'TRX-010', pel: 'Yuli Astuti', produk: 'Bakwan Sayur', qty: 10, total: 30000, tgl: '2025-05-05', status: 'Lunas' },
  { id: 'TRX-011', pel: 'Budi Santoso', produk: 'Gado-gado Spesial', qty: 1, total: 16000, tgl: '2025-05-05', status: 'Lunas' },
  { id: 'TRX-012', pel: 'Siti Rahayu', produk: 'Earphone Bluetooth', qty: 1, total: 85000, tgl: '2025-05-06', status: 'Pending' },
  { id: 'TRX-013', pel: 'Ahmad Fauzi', produk: 'Kopi Hitam', qty: 2, total: 16000, tgl: '2025-05-06', status: 'Lunas' },
  { id: 'TRX-014', pel: 'Dewi Lestari', produk: 'Kaos Batik Premium', qty: 1, total: 95000, tgl: '2025-05-07', status: 'Lunas' },
  { id: 'TRX-015', pel: 'Hendra Kusuma', produk: 'Jus Alpukat', qty: 3, total: 36000, tgl: '2025-05-07', status: 'Dibatalkan' },
];

export const pelangganData = [
  { id: 1, nama: 'Budi Santoso', hp: '0812-1111-2222', email: 'budi@gmail.com', total: 380000, bergabung: '2024-01-15' },
  { id: 2, nama: 'Siti Rahayu', hp: '0813-2222-3333', email: 'siti@gmail.com', total: 215000, bergabung: '2024-02-20' },
  { id: 3, nama: 'Ahmad Fauzi', hp: '0857-3333-4444', email: 'ahmad@gmail.com', total: 540000, bergabung: '2024-03-10' },
  { id: 4, nama: 'Dewi Lestari', hp: '0821-4444-5555', email: 'dewi@gmail.com', total: 180000, bergabung: '2024-04-05' },
  { id: 5, nama: 'Hendra Kusuma', hp: '0878-5555-6666', email: 'hendra@gmail.com', total: 730000, bergabung: '2024-05-18' },
  { id: 6, nama: 'Rina Wahyuni', hp: '0815-6666-7777', email: 'rina@gmail.com', total: 95000, bergabung: '2024-06-12' },
  { id: 7, nama: 'Joko Prasetyo', hp: '0856-7777-8888', email: 'joko@gmail.com', total: 450000, bergabung: '2024-07-25' },
  { id: 8, nama: 'Mega Putri', hp: '0812-8888-9999', email: 'mega@gmail.com', total: 310000, bergabung: '2024-08-30' },
];

export const salesMingguan = [
  { hari: 'Sen', nilai: 1800000 },
  { hari: 'Sel', nilai: 2100000 },
  { hari: 'Rab', nilai: 1500000 },
  { hari: 'Kam', nilai: 2800000 },
  { hari: 'Jum', nilai: 2200000 },
  { hari: 'Sab', nilai: 3100000 },
  { hari: 'Min', nilai: 2400000 },
];

export const salesBulanan = [
  { bulan: 'Jan', nilai: 3200000 },
  { bulan: 'Feb', nilai: 2800000 },
  { bulan: 'Mar', nilai: 4100000 },
  { bulan: 'Apr', nilai: 3700000 },
  { bulan: 'Mei', nilai: 4800000 },
  { bulan: 'Jun', nilai: 5200000 },
  { bulan: 'Jul', nilai: 4600000 },
  { bulan: 'Agu', nilai: 5800000 },
  { bulan: 'Sep', nilai: 4300000 },
  { bulan: 'Okt', nilai: 5100000 },
  { bulan: 'Nov', nilai: 4700000 },
  { bulan: 'Des', nilai: 4800000 },
];

export const kategoriData = [
  { name: 'Makanan', value: 40 },
  { name: 'Minuman', value: 25 },
  { name: 'Fashion', value: 22 },
  { name: 'Elektronik', value: 13 },
];
