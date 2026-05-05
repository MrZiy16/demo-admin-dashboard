import { useState, useEffect } from 'react'
import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard, Package, FileText, Users,
  BarChart2, Settings, Store,
} from 'lucide-react'

const navItems = [
  { section: 'Utama', items: [
    { to: '/', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/produk', label: 'Produk', icon: Package },
    { to: '/transaksi', label: 'Transaksi', icon: FileText },
    { to: '/pelanggan', label: 'Pelanggan', icon: Users },
  ]},
  { section: 'Laporan & Sistem', items: [
    { to: '/laporan', label: 'Laporan', icon: BarChart2 },
    { to: '/pengaturan', label: 'Pengaturan', icon: Settings },
  ]},
]

export default function Sidebar({ isOpen, toggleSidebar }) {
  useEffect(() => {
    document.body.classList.toggle('no-scroll', isOpen)
    return () => document.body.classList.remove('no-scroll')
  }, [isOpen])

  const handleNavClick = () => {
    if (window.innerWidth <= 768) {
      toggleSidebar()
    }
  }

  return (
    <>
      <button
        className="hamburger-btn"
        aria-label={isOpen ? 'Tutup menu' : 'Buka menu'}
        onClick={toggleSidebar}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d={isOpen ? "M6 18L18 6M6 6l12 12" : "M3 12h18M3 6h18M3 18h18"} />
        </svg>
      </button>

      {isOpen && <div className="sidebar-overlay" onClick={toggleSidebar} />}

      <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-logo">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{
              width: 32, height: 32, borderRadius: 8,
              background: '#2563eb', display: 'flex',
              alignItems: 'center', justifyContent: 'center',
            }}>
              <Store size={16} color="#fff" />
            </div>
            <div>
              <div className="brand">Berkah Jaya</div>
              <div className="sub">Admin Panel UMKM</div>
            </div>
          </div>
        </div>

        <nav className="sidebar-nav">
          {navItems.map(section => (
            <div key={section.section}>
              <div className="nav-section-label">{section.section}</div>
              {section.items.map(item => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}
                  onClick={handleNavClick}
                >
                  <item.icon size={16} />
                  {item.label}
                </NavLink>
              ))}
            </div>
          ))}
        </nav>

        <div style={{
          padding: '12px 16px',
          borderTop: '1px solid rgba(255,255,255,.1)',
          fontSize: 11,
          color: '#475569',
          textAlign: 'center',
          flex: 'none',
        }}>
          v1.0.0 · Toko Berkah Jaya
        </div>
      </aside>
    </>
  )
}
