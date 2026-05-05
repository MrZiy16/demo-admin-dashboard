import { Bell, Settings } from 'lucide-react'

export default function Topbar() {
  return (
    <div className="topbar">
      <div className="topbar-title">Dashboard</div>
      <div className="topbar-right">
        <button className="icon-btn" aria-label="Notifikasi">
          <Bell size={16} />
        </button>
        <button className="icon-btn" aria-label="Pengaturan">
          <Settings size={16} />
        </button>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div className="avatar">SB</div>
          <div className="user-info">
            <div className="user-name">Toko Berkah</div>
            <div className="user-role">Admin</div>
          </div>
        </div>
      </div>
    </div>
  )
}
