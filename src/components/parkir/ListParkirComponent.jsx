import React, { useEffect, useState } from "react";
import { listParkir } from "../../services/ParkirService";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";

function ListParkirComponent() {
    const [parkirData, setParkirData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const statusParkirKeluar = async () => {
        try {
            const response = await listParkir();
            console.log("Response API:", response.data); // debug

            // Jika API mengembalikan { status: ..., data: [...] }
            const data = response.data.data || response.data;
            const statusParkir = data.filter((parkir) => parkir.prk_waktukeluar === null);
        } catch (error) {
            console.error("Error fetching parkir:", error);
            setError("Gagal mengambil daftar parkir.");
        }
    };

    const fetchParkir = async () => {
        try {
            const response = await listParkir();
            setParkirData(response.data);
        } catch (error) {
            console.error("Error fetching parkir data: ", error);
            setError("Gagal mengambil data parkir.");
        } finally {
            setLoading(false);
        }
    };


    useEffect(() => {
        fetchParkir();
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
            <h2 className="mb-4">Data Parkir</h2>
            <Link to="/parkirMasuk" className="btn btn-primary mb-3">
                Parkir Masuk
            </Link>
            {error && <div className="alert alert-danger">{error}</div>}
            <table className="table table-striped">
                <thead>
                    <tr>
                        <th className="text-left">No</th>
                        <th className="text-left">Plat Nomor</th>
                        <th className="text-left">Jenis</th>
                        <th className="text-left">Waktu Masuk</th>
                        <th className="text-left">Waktu Keluar</th>
                        <th className="text-center">Total Tarif</th>
                        <th className="text-left">Aksi</th>
                    </tr>
                </thead>
                <tbody>
                    {parkirData.length > 0 ? (
                        parkirData.map((item) => (
                            <tr key={item.prk_id}>
                                <td className="text-end">{item.prk_id}</td>
                                <td className="text-left">{item.prk_platnomor}</td>
                                <td className="text-left">{item.jpr_nama}</td>
                                <td className="text-left">{item.prk_waktumasuk}</td>
                                <td className="text-left">{item.prk_waktukeluar}</td>
                                <td className="text-end">{item.prk_totaltarif}</td>
                                {/* <td>{item.jpr_id}</td>
                                <td>{item.jpr_nama}</td>
                                <td>{item.jpr_perjam}</td> */}
                                <td className="text-left">
                                    <Link
                                        to={`/parkirKeluar/${item.prk_id}`}
                                        className="btn btn-danger btn-sm me-2"
                                    >
                                        Parkir Keluar
                                    </Link>
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="7" className="text-center">
                                Tidak ada parkir yang ditemukan.
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}

export default ListParkirComponent;

