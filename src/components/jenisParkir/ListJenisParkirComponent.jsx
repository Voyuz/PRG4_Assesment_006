import React, { useEffect, useState } from "react";
import { listJenisParkir, deleteJenisParkir } from "../../services/JenisParkirService";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";

function ListJenisParkirComponent() {
    const [jenisParkirData, setJenisParkirData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchJenisParkir = async () => {
        try {
            const response = await listJenisParkir();
            setJenisParkirData(response.data);
        } catch (error) {
            console.error("Error fetching jenis parkir data: ", error);
            setError("Gagal mengambil data jenis parkir.");
        } finally {
            setLoading(false);
        }
    };


    useEffect(() => {
        fetchJenisParkir();
    }, []);

    // const handleDelete = async (idJenisParkir) => {
    //     Swal.fire({
    //         title: "Anda yakin ingin menghapus data ini ?",
    //         text: "Kamu tidak bisa mengulang kembali!",
    //         icon: "warning",
    //         showCancelButton: true,
    //         confirmButtonColor: "#3085d6",
    //         cancelButtonColor: "#d33",
    //         confirmButtonText: "Ya, Hapus!",
    //     }).then(async (result) => {
    //         if (result.isConfirmed) {
    //             try {
    //                 await deleteJenisParkir(idJenisParkir);
    //                 Swal.fire({
    //                     title: "Terhapus!",
    //                     text: "Data telah berhasil dihapus.",
    //                     icon: "success",
    //                     timer: 1500,
    //                     showConfirmButton: false,
    //                 });

    //                 fetchJenisParkir();
    //             } catch (error) {
    //                 console.error("Gagal menghapus jenis parkir:", error);
    //                 Swal.fire({
    //                     title: "Gagal!",
    //                     text: "Terjadi kesalahan saat menghapus jenis parkir.",
    //                     icon: "error",
    //                 });
    //             }
    //         }
    //     });
    // };

    if (loading) {
        return (
            <div className="text-center mt-5">
                <h4>Loading...</h4>
            </div>
        );
    }

    return (
        <div className="container mt-4">
            <h2 className="mb-4">Master Jenis Parkir</h2>
            <Link to="/tambah-jenisParkir" className="btn btn-primary mb-3">
                Tambah Jenis Parkir
            </Link>
            {error && <div className="alert alert-danger">{error}</div>}
            <table className="table table-striped">
                <thead>
                    <tr>
                        <th className="text-left">No</th>
                        <th className="text-left">Nama Jenis</th>
                        <th className="text-left">Tarif / Jam</th>
                        <th className="text-left">Status</th>
                        {/* <th className="text-center">Aksi</th> */}
                    </tr>
                </thead>
                <tbody>
                    {jenisParkirData.length > 0 ? (
                        jenisParkirData.map((item) => (
                            <tr key={item.jpr_id}>
                                <td className="text-end">{item.jpr_id}</td>
                                <td className="text-left">{item.jpr_nama}</td>
                                <td className="text-end">{item.jpr_perjam}</td>
                                <td className="text-left">{item.jpr_status}</td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="7" className="text-center">
                                Tidak ada jenis parkir yang ditemukan.
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}

export default ListJenisParkirComponent;

