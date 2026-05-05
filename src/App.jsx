import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AppProvider } from './context/AppContext'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import Produk from './pages/Produk'
import Transaksi from './pages/Transaksi'
import Pelanggan from './pages/Pelanggan'
import Laporan from './pages/Laporan'
import Pengaturan from './pages/Pengaturan'

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="produk" element={<Produk />} />
            <Route path="transaksi" element={<Transaksi />} />
            <Route path="pelanggan" element={<Pelanggan />} />
            <Route path="laporan" element={<Laporan />} />
            <Route path="pengaturan" element={<Pengaturan />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AppProvider>
  )
}
