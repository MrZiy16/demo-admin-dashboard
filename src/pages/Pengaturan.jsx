import { useState } from 'react'
import { useApp } from '../context/AppContext'
import { Save } from 'lucide-react'

function Toggle({ on, onToggle }) {
  return (
    <button
      className={`toggle-switch${on ? ' on' : ''}`}
      onClick={onToggle}
      aria-pressed={on}
    />
  )
}

export default function Pengaturan() {
  const { profil, setProfil } = useApp()
  const [form, setForm] = useState(profil)
  const [notif, setNotif] = useState(true)
  const [lapAuto, setLapAuto] = useState(false)
  const [darkMode, setDarkMode] = useState(false)
  const [suara, setSuara] = useState(true)

  const handleSimpan = () => {
    setProfil(form)
    alert('Pengaturan berhasil disimpan!')
  }

  return (
    <div>
      <div className="page-header">
        <h2 className="page-title">Pengaturan</h2>
      </div>

      <div className="setting-section">
        <div className="setting-title">Profil Usaha</div>
        <div className="form-row">
          <div className="form-group">
            <label>Nama UMKM</label>
            <input value={form.namaUmkm} onChange={e => setForm({ ...form, namaUmkm: e.target.value })} />
          </div>
          <div className="form-group">
            <label>Nama Pemilik</label>
            <input value={form.pemilik} onChange={e => setForm({ ...form, pemilik: e.target.value })} />
          </div>
        </div>
        <div className="form-row">
          <div className="form-group">
            <label>No. HP / WhatsApp</label>
            <input value={form.hp} onChange={e => setForm({ ...form, hp: e.target.value })} />
          </div>
          <div className="form-group">
            <label>Kategori Usaha</label>
            <select value={form.kategoriUsaha} onChange={e => setForm({ ...form, kategoriUsaha: e.target.value })}>
              <option>Perdagangan</option>
              <option>Kuliner</option>
              <option>Fashion</option>
              <option>Jasa</option>
              <option>Teknologi</option>
            </select>
          </div>
        </div>
        <div className="form-group">
          <label>Alamat Usaha</label>
          <input value={form.alamat} onChange={e => setForm({ ...form, alamat: e.target.value })} />
        </div>
        <div style={{ marginTop: 16 }}>
          <button className="btn btn-primary" onClick={handleSimpan}>
            <Save size={14} /> Simpan Perubahan
          </button>
        </div>
      </div>

      <div className="setting-section">
        <div className="setting-title">Preferensi Aplikasi</div>
        <div className="toggle-row">
          <div>
            <div className="toggle-label">Notifikasi stok rendah</div>
            <div style={{ fontSize: 11, color: '#9ca3af', marginTop: 2 }}>Beri peringatan jika stok produk kurang dari 10</div>
          </div>
          <Toggle on={notif} onToggle={() => setNotif(!notif)} />
        </div>
        <div className="toggle-row">
          <div>
            <div className="toggle-label">Laporan otomatis bulanan</div>
            <div style={{ fontSize: 11, color: '#9ca3af', marginTop: 2 }}>Kirim laporan ke email setiap awal bulan</div>
          </div>
          <Toggle on={lapAuto} onToggle={() => setLapAuto(!lapAuto)} />
        </div>
        <div className="toggle-row">
          <div>
            <div className="toggle-label">Mode gelap</div>
            <div style={{ fontSize: 11, color: '#9ca3af', marginTop: 2 }}>Aktifkan tampilan gelap</div>
          </div>
          <Toggle on={darkMode} onToggle={() => setDarkMode(!darkMode)} />
        </div>
        <div className="toggle-row">
          <div>
            <div className="toggle-label">Suara notifikasi</div>
            <div style={{ fontSize: 11, color: '#9ca3af', marginTop: 2 }}>Putar suara saat ada transaksi baru</div>
          </div>
          <Toggle on={suara} onToggle={() => setSuara(!suara)} />
        </div>
      </div>

      <div className="setting-section">
        <div className="setting-title">Informasi Aplikasi</div>
        <table style={{ width: '100%', fontSize: 13 }}>
          <tbody>
            {[
              ['Versi Aplikasi', 'v1.0.0'],
              ['Framework', 'React 18 + Vite'],
              ['Database', 'In-memory (no backend)'],
              ['Dibuat oleh', 'M. Ibnu Ziyad'],
            ].map(([k, v]) => (
              <tr key={k}>
                <td style={{ color: '#6b7280', paddingBottom: 8, width: '40%' }}>{k}</td>
                <td style={{ fontWeight: 600, paddingBottom: 8 }}>{v}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
