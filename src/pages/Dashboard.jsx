import { useApp } from '../context/AppContext'
import { salesMingguan, salesBulanan, kategoriData } from '../data/mockData'
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend,
} from 'recharts'

const rp = (n) => 'Rp ' + Number(n).toLocaleString('id-ID')

const STATUS_BADGE = {
  Lunas: <span className="badge badge-success">Lunas</span>,
  Pending: <span className="badge badge-warning">Pending</span>,
  Dibatalkan: <span className="badge badge-danger">Dibatalkan</span>,
}

const PIE_COLORS = ['#2563eb', '#16a34a', '#d97706', '#7c3aed']

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload?.length) {
    return (
      <div style={{
        background: '#fff', border: '1px solid #e5e7eb',
        borderRadius: 8, padding: '8px 12px', fontSize: 12,
      }}>
        <div style={{ fontWeight: 600 }}>{label}</div>
        <div style={{ color: '#2563eb' }}>{rp(payload[0].value)}</div>
      </div>
    )
  }
  return null
}

export default function Dashboard() {
  const { transaksi, produk, pelanggan } = useApp()
  const hariIni = transaksi.filter(t => t.tgl === '2025-05-05')
  const totalHariIni = hariIni.reduce((a, b) => a + b.total, 0)
  const trxHariIni = hariIni.length

  return (
    <div>
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-label">Penjualan Hari Ini</div>
          <div className="stat-value">{rp(totalHariIni)}</div>
          <span className="stat-badge badge-up">↑ 12% vs kemarin</span>
        </div>
        <div className="stat-card">
          <div className="stat-label">Total Produk</div>
          <div className="stat-value">{produk.length}</div>
          <span className="stat-badge badge-up">↑ 3 produk baru</span>
        </div>
        <div className="stat-card">
          <div className="stat-label">Total Pelanggan</div>
          <div className="stat-value">{pelanggan.length}</div>
          <span className="stat-badge badge-up">↑ 8 bulan ini</span>
        </div>
        <div className="stat-card">
          <div className="stat-label">Transaksi Hari Ini</div>
          <div className="stat-value">{trxHariIni}</div>
          <span className="stat-badge badge-down">↓ 2 vs kemarin</span>
        </div>
      </div>

      <div className="chart-row">
        <div className="card">
          <div className="card-title">Penjualan 7 Hari Terakhir</div>
          <ResponsiveContainer width="100%" height={160}>
            <BarChart data={salesMingguan} barSize={28}>
              <XAxis dataKey="hari" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis hide />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="nilai" fill="#2563eb" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <div className="card-title">Kategori Terlaris</div>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={kategoriData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={55} innerRadius={30}>
                {kategoriData.map((_, i) => (
                  <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                ))}
              </Pie>
              <Legend iconSize={8} iconType="circle" wrapperStyle={{ fontSize: 11 }} />
              <Tooltip formatter={(v) => `${v}%`} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="table-wrap">
        <div className="table-header">
          <span>Transaksi Terbaru</span>
        </div>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Pelanggan</th>
              <th>Produk</th>
              <th>Total</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {transaksi.slice(0, 6).map(t => (
              <tr key={t.id}>
                <td style={{ fontFamily: 'monospace', fontSize: 11 }}>{t.id}</td>
                <td style={{ fontWeight: 600 }}>{t.pel}</td>
                <td style={{ color: '#6b7280' }}>{t.produk}</td>
                <td style={{ fontWeight: 600 }}>{rp(t.total)}</td>
                <td>{STATUS_BADGE[t.status]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
