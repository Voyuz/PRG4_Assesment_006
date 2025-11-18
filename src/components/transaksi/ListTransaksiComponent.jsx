import React, { useEffect, useState } from "react";
import { listTransaksi } from "../../services/TransaksiService";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";

function ListTransaksiComponent() {
    const [transaksiData, setTransaksiData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchTransaksi = async () => {
        try {
            const response = await listTransaksi();
            setTransaksiData(response.data);
        } catch (error) {
            console.error("Error fetching transaksi data: ", error);
            setError("Gagal mengambil data transaksi.");
        } finally {
                setLoading(false);
        }
    };


    useEffect(() => {
        fetchTransaksi();
    }, []);

    if (loading) {
        return (
            <div className="text-center mt-5">
                <h4>Loading...</h4>
            </div>
        );
    }

    return (
        <div className="container mt-4">
            <h2 className="mb-4">List Transaksi</h2>
            <Link to="/tambah-transaksi" className="btn btn-primary mb-3">
                Add Transaksi
            </Link>
            {error && <div className="alert alert-danger">{error}</div>}
            <table className="table table-striped">
                <thead>
                    <tr>
                        <th className="text-center">No</th>
                        <th className="text-left">Aset</th>
                        <th className="text-left">Nama Aset</th>
                        <th className="text-left">Nama Peminjam</th>
                        <th className="text-center">Tanggal Pinjam</th>
                        <th className="text-center">Tanggal Rencana Kembali</th>
                        <th className="text-center">Tanggal Kembali</th>
                        <th className="text-center">Status</th>
                        <th className="text-center">Aksi</th>
                    </tr>
                </thead>
                <tbody>
                    {transaksiData.length > 0 ? (
                        transaksiData.map((item) => (
                            <tr key={item.pinjam_id}>
                                <td className="text-end">{item.pinjam_id}</td>
                                <td>{item.aset_id}</td>
                                <td>{item.nama_aset}</td>
                                <td>{item.nama_peminjam}</td>
                                <td>{item.tanggal_pinjam}</td>
                                <td>{item.tanggal_rencana_kembali}</td>
                                <td>{item.tanggal_kembali}</td>
                                <td>{item.status_pinjam}</td>
                                <td className="text-center">
                                    <Link
                                        to={`/edit-transaksi/${item.pinjam_id}`}
                                        className="btn btn-warning btn-sm me-2"
                                    >
                                        Edit
                                    </Link>
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="7" className="text-center">
                                Tidak ada transaksi yang ditemukan.
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}

export default ListTransaksiComponent;

