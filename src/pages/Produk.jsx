import { useState } from 'react'
import { useApp } from '../context/AppContext'
import Modal from '../components/Modal'
import { Plus, Pencil, Trash2 } from 'lucide-react'

const rp = (n) => 'Rp ' + Number(n).toLocaleString('id-ID')
const KATEGORI = ['Makanan', 'Minuman', 'Fashion', 'Elektronik']

const initForm = { nama: '', kat: 'Makanan', harga: '', stok: '', aktif: true }

export default function Produk() {
  const { produk, tambahProduk, editProduk, hapusProduk } = useApp()
  const [search, setSearch] = useState('')
  const [filterKat, setFilterKat] = useState('')
  const [modal, setModal] = useState(null) // null | 'tambah' | {id}
  const [form, setForm] = useState(initForm)

  const filtered = produk.filter(p =>
    p.nama.toLowerCase().includes(search.toLowerCase()) &&
    (filterKat ? p.kat === filterKat : true)
  )

  const openTambah = () => { setForm(initForm); setModal('tambah') }
  const openEdit = (p) => {
    setForm({ nama: p.nama, kat: p.kat, harga: p.harga, stok: p.stok, aktif: p.aktif })
    setModal(p.id)
  }
  const closeModal = () => setModal(null)

  const handleSubmit = () => {
    if (!form.nama || !form.harga || !form.stok) return alert('Harap lengkapi semua field!')
    if (modal === 'tambah') {
      tambahProduk({ ...form, harga: Number(form.harga), stok: Number(form.stok) })
    } else {
      editProduk(modal, { ...form, harga: Number(form.harga), stok: Number(form.stok) })
    }
    closeModal()
  }

  const handleHapus = (id, nama) => {
    if (window.confirm(`Hapus produk "${nama}"?`)) hapusProduk(id)
  }

  return (
    <div>
      <div className="page-header">
        <h2 className="page-title">Manajemen Produk</h2>
        <button className="btn btn-primary" onClick={openTambah}>
          <Plus size={14} /> Tambah Produk
        </button>
      </div>

      <div className="filter-row">
        <input
          className="search-input"
          style={{ width: 220 }}
          placeholder="Cari nama produk..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <select
          className="search-input"
          style={{ width: 150 }}
          value={filterKat}
          onChange={e => setFilterKat(e.target.value)}
        >
          <option value="">Semua Kategori</option>
          {KATEGORI.map(k => <option key={k}>{k}</option>)}
        </select>
        <span style={{ fontSize: 12, color: '#6b7280', marginLeft: 'auto' }}>
          {filtered.length} produk ditemukan
        </span>
      </div>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Nama Produk</th>
              <th>Kategori</th>
              <th>Harga</th>
              <th>Stok</th>
              <th>Status</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(p => (
              <tr key={p.id}>
                <td style={{ fontWeight: 600 }}>{p.nama}</td>
                <td><span className="badge badge-info">{p.kat}</span></td>
                <td>{rp(p.harga)}</td>
                <td className={p.stok < 10 ? 'stok-low' : ''}>
                  {p.stok} {p.stok < 10 && '⚠'}
                </td>
                <td>
                  <span className={`badge ${p.aktif ? 'badge-success' : 'badge-gray'}`}>
                    {p.aktif ? 'Aktif' : 'Nonaktif'}
                  </span>
                </td>
                <td>
                  <div className="btn-group">
                    <button className="btn btn-ghost btn-sm" onClick={() => openEdit(p)}>
                      <Pencil size={11} /> Edit
                    </button>
                    <button className="btn btn-danger btn-sm" onClick={() => handleHapus(p.id, p.nama)}>
                      <Trash2 size={11} /> Hapus
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr><td colSpan={6} style={{ textAlign: 'center', color: '#9ca3af', padding: 32 }}>Tidak ada produk ditemukan</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {modal !== null && (
        <Modal
          title={modal === 'tambah' ? 'Tambah Produk Baru' : 'Edit Produk'}
          onClose={closeModal}
          footer={
            <>
              <button className="btn btn-ghost" onClick={closeModal}>Batal</button>
              <button className="btn btn-primary" onClick={handleSubmit}>
                {modal === 'tambah' ? 'Tambah' : 'Simpan'}
              </button>
            </>
          }
        >
          <div className="form-group">
            <label>Nama Produk</label>
            <input value={form.nama} onChange={e => setForm({ ...form, nama: e.target.value })} placeholder="Masukkan nama produk" />
          </div>
          <div className="form-group">
            <label>Kategori</label>
            <select value={form.kat} onChange={e => setForm({ ...form, kat: e.target.value })}>
              {KATEGORI.map(k => <option key={k}>{k}</option>)}
            </select>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Harga (Rp)</label>
              <input type="number" value={form.harga} onChange={e => setForm({ ...form, harga: e.target.value })} placeholder="0" />
            </div>
            <div className="form-group">
              <label>Stok</label>
              <input type="number" value={form.stok} onChange={e => setForm({ ...form, stok: e.target.value })} placeholder="0" />
            </div>
          </div>
          <div className="form-group">
            <label>Status</label>
            <select value={form.aktif ? 'aktif' : 'nonaktif'} onChange={e => setForm({ ...form, aktif: e.target.value === 'aktif' })}>
              <option value="aktif">Aktif</option>
              <option value="nonaktif">Nonaktif</option>
            </select>
          </div>
        </Modal>
      )}
    </div>
  )
}
