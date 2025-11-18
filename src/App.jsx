import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import HeaderComponent from './components/templates/HeaderComponent'
import FooterComponent from './components/templates/FooterComponent'
import ListJenisParkirComponent from './components/jenisParkir/ListJenisParkirComponent'
import AddJenisParkirComponent from './components/jenisParkir/AddJenisParkirComponent'
import ListTransaksiComponent from './components/transaksi/ListTransaksiComponent'
import ListParkirComponent from './components/parkir/ListParkirComponent'
import ParkirMasukComponent from './components/parkir/ParkirMasukComponent'
import ParkirKeluarComponent from './components/parkir/ParkirKeluarComponent'
import Homepage from './components/Homepage'

function App() {

  return (
    <Router>
      <div className="d-flex flex-column min-vh-100">
        <HeaderComponent />
        <div className="flex-grow-1">
          <Routes>

            {/* DEFAULT ROUTE */}
            <Route path="/" element={<Homepage />} />

            <Route path="/homepage" element={<Homepage />} />
            <Route path="/tambah-jenisParkir" element={<AddJenisParkirComponent />} />
            <Route path="/master-jenisParkir" element={<ListJenisParkirComponent />} />

            <Route path="/parkirMasuk" element={<ParkirMasukComponent />} />
            <Route path="/parkirKeluar/:prk_id" element={<ParkirKeluarComponent />} />
            <Route path="/master-parkir" element={<ListParkirComponent />} />

            {/* <Route path="/tambah-transaksi" element={<ParkirMasukComponent />} /> */}
            {/* <Route path="/edit-transaksi/:pinjam_id" element={<ParkirKeluarComponent />} /> */}
            <Route path="/list-transaksi" element={<ListTransaksiComponent />} />
          </Routes>
        </div>
        <FooterComponent /> 
      </div>
    </Router>
  )
}

export default App
