import { Outlet, useLocation } from 'react-router-dom'
import { useState } from 'react'
import Sidebar from './Sidebar'
import Topbar from './Topbar'

const PAGE_TITLES = {
  '/': 'Dashboard',
  '/produk': 'Manajemen Produk',
  '/transaksi': 'Manajemen Transaksi',
  '/pelanggan': 'Data Pelanggan',
  '/laporan': 'Laporan Keuangan',
  '/pengaturan': 'Pengaturan',
}

export default function Layout() {
  const { pathname } = useLocation()
  const title = PAGE_TITLES[pathname] || 'Admin Panel'
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="layout">
      <Sidebar isOpen={sidebarOpen} toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
      <div className="main">
        <Topbar title={title} />
        <div className="content">
          <Outlet />
        </div>
      </div>
    </div>
  )
}
