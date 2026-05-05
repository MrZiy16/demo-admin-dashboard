import { createContext, useContext, useState } from 'react'
import { produkData, transaksiData, pelangganData } from '../data/mockData'

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [produk, setProduk] = useState(produkData)
  const [transaksi, setTransaksi] = useState(transaksiData)
  const [pelanggan, setPelanggan] = useState(pelangganData)
  const [profil, setProfil] = useState({
    namaUmkm: 'Toko Berkah Jaya',
    pemilik: 'UMKM',
    hp: '0812-3456-7890',
    alamat: 'Jl. Urip Sumoharjo No.12, Pekalongan, Jawa Tengah',
    kategoriUsaha: 'Perdagangan',
  })

  const tambahProduk = (data) => {
    const id = Math.max(...produk.map(p => p.id)) + 1
    setProduk(prev => [...prev, { ...data, id, aktif: true }])
  }
  const editProduk = (id, data) => setProduk(prev => prev.map(p => p.id === id ? { ...p, ...data } : p))
  const hapusProduk = (id) => setProduk(prev => prev.filter(p => p.id !== id))

  const tambahTransaksi = (data) => {
    const id = `TRX-${String(transaksi.length + 1).padStart(3, '0')}`
    setTransaksi(prev => [{ ...data, id, tgl: new Date().toISOString().slice(0, 10) }, ...prev])
  }
  const hapusTransaksi = (id) => setTransaksi(prev => prev.filter(t => t.id !== id))

  const tambahPelanggan = (data) => {
    const id = Math.max(...pelanggan.map(p => p.id)) + 1
    setPelanggan(prev => [...prev, { ...data, id, total: 0, bergabung: new Date().toISOString().slice(0, 10) }])
  }
  const hapusPelanggan = (id) => setPelanggan(prev => prev.filter(p => p.id !== id))

  return (
    <AppContext.Provider value={{
      produk, tambahProduk, editProduk, hapusProduk,
      transaksi, tambahTransaksi, hapusTransaksi,
      pelanggan, tambahPelanggan, hapusPelanggan,
      profil, setProfil,
    }}>
      {children}
    </AppContext.Provider>
  )
}

export const useApp = () => useContext(AppContext)
