import { salesBulanan } from '../data/mockData'
import {
  BarChart, Bar, XAxis, YAxis, Tooltip,
  ResponsiveContainer, CartesianGrid,
} from 'recharts'
import { Download } from 'lucide-react'

const rp = (n) => 'Rp ' + Number(n).toLocaleString('id-ID')
const rpJuta = (n) => 'Rp ' + (n / 1000000).toFixed(1) + ' Jt'

const trxBulan = [22,18,31,27,38,42,35,44,33,39,36,37]
const prodBulan = [58,47,82,71,103,118,94,121,88,107,98,99]
const pelBaru   = [3,2,5,4,6,7,5,8,4,6,5,4]

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload?.length) {
    return (
      <div style={{ background: '#fff', border: '1px solid #e5e7eb', borderRadius: 8, padding: '8px 12px', fontSize: 12 }}>
        <div style={{ fontWeight: 600, marginBottom: 4 }}>{label}</div>
        <div style={{ color: '#2563eb' }}>{rp(payload[0].value)}</div>
      </div>
    )
  }
  return null
}

export default function Laporan() {
  const totalOmzet = salesBulanan.reduce((a, b) => a + b.nilai, 0)
  const totalTrx = trxBulan.reduce((a, b) => a + b, 0)
  const totalProd = prodBulan.reduce((a, b) => a + b, 0)
  const totalPel = pelBaru.reduce((a, b) => a + b, 0)

  return (
    <div>
      <div className="page-header">
        <div>
          <h2 className="page-title">Laporan Keuangan</h2>
          <p style={{ fontSize: 12, color: '#6b7280', marginTop: 2 }}>Periode: Januari — Desember 2025</p>
        </div>
        <div className="btn-group">
          <input type="date" className="search-input" defaultValue="2025-01-01" style={{ width: 140 }} />
          <span style={{ fontSize: 12, color: '#6b7280', display: 'flex', alignItems: 'center' }}>s/d</span>
          <input type="date" className="search-input" defaultValue="2025-12-31" style={{ width: 140 }} />
          <button className="btn btn-primary" onClick={() => alert('Laporan berhasil didownload!')}>
            <Download size={14} /> Download PDF
          </button>
        </div>
      </div>

      <div className="summary-grid">
        <div className="stat-card">
          <div className="stat-label">Total Omzet</div>
          <div className="stat-value" style={{ fontSize: 20 }}>{rpJuta(totalOmzet)}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Total Transaksi</div>
          <div className="stat-value">{totalTrx}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Produk Terjual</div>
          <div className="stat-value">{totalProd}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Pelanggan Baru</div>
          <div className="stat-value">{totalPel}</div>
        </div>
      </div>

      <div className="card" style={{ marginBottom: 16 }}>
        <div className="card-title">Omzet Per Bulan</div>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={salesBulanan} barSize={28}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
            <XAxis dataKey="bulan" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tickFormatter={v => (v/1000000).toFixed(1)+'Jt'} tick={{ fontSize: 11 }} axisLine={false} tickLine={false} width={45} />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="nilai" fill="#2563eb" radius={[4,4,0,0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="table-wrap">
        <div className="table-header"><span>Detail Laporan Bulanan</span></div>
        <table>
          <thead>
            <tr>
              <th>Bulan</th>
              <th>Transaksi</th>
              <th>Produk Terjual</th>
              <th>Pelanggan Baru</th>
              <th>Omzet</th>
            </tr>
          </thead>
          <tbody>
            {salesBulanan.map((b, i) => (
              <tr key={b.bulan}>
                <td style={{ fontWeight: 600 }}>{b.bulan} 2025</td>
                <td>{trxBulan[i]}</td>
                <td>{prodBulan[i]}</td>
                <td>{pelBaru[i]}</td>
                <td style={{ fontWeight: 600, color: '#2563eb' }}>{rp(b.nilai)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
