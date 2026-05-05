import { useState } from 'react'
import { useApp } from '../context/AppContext'
import Modal from '../components/Modal'
import { Plus, Trash2 } from 'lucide-react'

const rp = (n) => 'Rp ' + Number(n).toLocaleString('id-ID')
const initials = (nama) => nama.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()

const initForm = { nama: '', hp: '', email: '' }

export default function Pelanggan() {
  const { pelanggan, tambahPelanggan, hapusPelanggan } = useApp()
  const [search, setSearch] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [form, setForm] = useState(initForm)

  const filtered = pelanggan.filter(p =>
    p.nama.toLowerCase().includes(search.toLowerCase()) ||
    p.hp.includes(search)
  )

  const handleSubmit = () => {
    if (!form.nama || !form.hp) return alert('Nama dan nomor HP wajib diisi!')
    tambahPelanggan(form)
    setShowModal(false)
    setForm(initForm)
  }

  const handleHapus = (id, nama) => {
    if (window.confirm(`Hapus pelanggan "${nama}"?`)) hapusPelanggan(id)
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <h2 className="page-title">Data Pelanggan</h2>
          <p style={{ fontSize: 12, color: '#6b7280', marginTop: 2 }}>
            Total {pelanggan.length} pelanggan terdaftar
          </p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          <Plus size={14} /> Tambah Pelanggan
        </button>
      </div>

      <div className="filter-row">
        <input
          className="search-input"
          style={{ width: 260 }}
          placeholder="Cari nama atau nomor HP..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      <div className="pelanggan-grid">
        {filtered.map(p => (
          <div className="pelanggan-card" key={p.id}>
            <div className="pel-avatar">{initials(p.nama)}</div>
            <div className="pel-name">{p.nama}</div>
            <div className="pel-info">{p.hp}</div>
            <div className="pel-info">{p.email}</div>
            <div className="pel-omzet">{rp(p.total)}</div>
            <div style={{ fontSize: 11, color: '#9ca3af', marginTop: 2 }}>Bergabung {p.bergabung}</div>
            <div style={{ display: 'flex', gap: 6, marginTop: 10 }}>
              <button className="btn btn-danger btn-sm" onClick={() => handleHapus(p.id, p.nama)}>
                <Trash2 size={10} /> Hapus
              </button>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div style={{ gridColumn: '1/-1', textAlign: 'center', color: '#9ca3af', padding: 40 }}>
            Tidak ada pelanggan ditemukan
          </div>
        )}
      </div>

      {showModal && (
        <Modal
          title="Tambah Pelanggan Baru"
          onClose={() => setShowModal(false)}
          footer={
            <>
              <button className="btn btn-ghost" onClick={() => setShowModal(false)}>Batal</button>
              <button className="btn btn-primary" onClick={handleSubmit}>Tambah</button>
            </>
          }
        >
          <div className="form-group">
            <label>Nama Lengkap *</label>
            <input value={form.nama} onChange={e => setForm({ ...form, nama: e.target.value })} placeholder="Nama pelanggan" />
          </div>
          <div className="form-group">
            <label>Nomor HP / WhatsApp *</label>
            <input value={form.hp} onChange={e => setForm({ ...form, hp: e.target.value })} placeholder="08xx-xxxx-xxxx" />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="email@contoh.com" />
          </div>
        </Modal>
      )}
    </div>
  )
}
