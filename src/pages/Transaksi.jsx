import { useState } from 'react'
import { useApp } from '../context/AppContext'
import Modal from '../components/Modal'
import { Plus, Download, Trash2 } from 'lucide-react'

const rp = (n) => 'Rp ' + Number(n).toLocaleString('id-ID')

const STATUS_BADGE = {
  Lunas: <span className="badge badge-success">Lunas</span>,
  Pending: <span className="badge badge-warning">Pending</span>,
  Dibatalkan: <span className="badge badge-danger">Dibatalkan</span>,
}

const initForm = { pel: '', produk: '', qty: 1, total: '', status: 'Lunas' }

export default function Transaksi() {
  const { transaksi, tambahTransaksi, hapusTransaksi } = useApp()
  const [search, setSearch] = useState('')
  const [filterStatus, setFilterStatus] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [form, setForm] = useState(initForm)

  const filtered = transaksi.filter(t =>
    t.pel.toLowerCase().includes(search.toLowerCase()) &&
    (filterStatus ? t.status === filterStatus : true)
  )

  const handleSubmit = () => {
    if (!form.pel || !form.produk || !form.total) return alert('Harap lengkapi semua field!')
    tambahTransaksi({ ...form, qty: Number(form.qty), total: Number(form.total) })
    setShowModal(false)
    setForm(initForm)
  }

  const handleHapus = (id) => {
    if (window.confirm(`Hapus transaksi ${id}?`)) hapusTransaksi(id)
  }

  const totalLunas = transaksi.filter(t => t.status === 'Lunas').reduce((a, b) => a + b.total, 0)

  return (
    <div>
      <div className="page-header">
        <div>
          <h2 className="page-title">Manajemen Transaksi</h2>
          <p style={{ fontSize: 12, color: '#6b7280', marginTop: 2 }}>
            Total terkonfirmasi: <strong style={{ color: '#16a34a' }}>{rp(totalLunas)}</strong>
          </p>
        </div>
        <div className="btn-group">
          <button className="btn btn-ghost" onClick={() => alert('Laporan berhasil diexport ke Excel!')}>
            <Download size={14} /> Export
          </button>
          <button className="btn btn-primary" onClick={() => setShowModal(true)}>
            <Plus size={14} /> Tambah Transaksi
          </button>
        </div>
      </div>

      <div className="filter-row">
        <input
          className="search-input"
          style={{ width: 220 }}
          placeholder="Cari nama pelanggan..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <select
          className="search-input"
          style={{ width: 150 }}
          value={filterStatus}
          onChange={e => setFilterStatus(e.target.value)}
        >
          <option value="">Semua Status</option>
          <option>Lunas</option>
          <option>Pending</option>
          <option>Dibatalkan</option>
        </select>
        <span style={{ fontSize: 12, color: '#6b7280', marginLeft: 'auto' }}>
          {filtered.length} transaksi
        </span>
      </div>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>ID Transaksi</th>
              <th>Pelanggan</th>
              <th>Produk</th>
              <th>Qty</th>
              <th>Total</th>
              <th>Tanggal</th>
              <th>Status</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(t => (
              <tr key={t.id}>
                <td style={{ fontFamily: 'monospace', fontSize: 11, fontWeight: 600 }}>{t.id}</td>
                <td style={{ fontWeight: 600 }}>{t.pel}</td>
                <td style={{ color: '#6b7280' }}>{t.produk}</td>
                <td>{t.qty}</td>
                <td style={{ fontWeight: 600 }}>{rp(t.total)}</td>
                <td style={{ color: '#6b7280', fontSize: 12 }}>{t.tgl}</td>
                <td>{STATUS_BADGE[t.status]}</td>
                <td>
                  <button className="btn btn-danger btn-sm" onClick={() => handleHapus(t.id)}>
                    <Trash2 size={11} />
                  </button>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr><td colSpan={8} style={{ textAlign: 'center', color: '#9ca3af', padding: 32 }}>Tidak ada transaksi</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {showModal && (
        <Modal
          title="Tambah Transaksi Baru"
          onClose={() => setShowModal(false)}
          footer={
            <>
              <button className="btn btn-ghost" onClick={() => setShowModal(false)}>Batal</button>
              <button className="btn btn-primary" onClick={handleSubmit}>Simpan</button>
            </>
          }
        >
          <div className="form-group">
            <label>Nama Pelanggan</label>
            <input value={form.pel} onChange={e => setForm({ ...form, pel: e.target.value })} placeholder="Nama pelanggan" />
          </div>
          <div className="form-group">
            <label>Produk</label>
            <input value={form.produk} onChange={e => setForm({ ...form, produk: e.target.value })} placeholder="Nama produk" />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Qty</label>
              <input type="number" value={form.qty} onChange={e => setForm({ ...form, qty: e.target.value })} min="1" />
            </div>
            <div className="form-group">
              <label>Total (Rp)</label>
              <input type="number" value={form.total} onChange={e => setForm({ ...form, total: e.target.value })} placeholder="0" />
            </div>
          </div>
          <div className="form-group">
            <label>Status Pembayaran</label>
            <select value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}>
              <option>Lunas</option>
              <option>Pending</option>
              <option>Dibatalkan</option>
            </select>
          </div>
        </Modal>
      )}
    </div>
  )
}
