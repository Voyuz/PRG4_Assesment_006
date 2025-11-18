import React, { useEffect, useState } from "react";
import {
    addJenisParkir,
    getJenisParkirById,
} from "../../services/JenisParkirService.js";
import { Link, useParams } from "react-router-dom";

function AddJenisParkirComponent() {
    const [namaJenis, setNamaJenis] = useState("");
    const [tarifPerjam, setTarifPerjam] = useState("");
    const [status, setStatus] = useState("");
    const [error, setError] = useState(null);
    const [successMessage, setSuccessMessage] = useState(null);
    const [isLoading, setIsLoading] = useState(false);

    const { id } = useParams();

    useEffect(() => {
        if (id) {
            const fetchJenisParkir = async () => {
                try {
                    const response = await getJenisParkirById(id);
                    const data = response.data;

                    setNamaJenis(data.jpr_nama);
                    setTarifPerjam(data.jpr_perjam);
                    setStatus(data.jpr_status);
                } catch (error) {
                    console.error("Error fetching jenis parkir data: ", error);
                    setError("Gagal mengambil data jenis parkir.");
                }
            };

            fetchJenisParkir();
        }
    }, [id]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);
        setSuccessMessage(null);

        try {
            const newJenisParkir = {
                jpr_id: id,
                jpr_nama: namaJenis,
                jpr_perjam: tarifPerjam,
                jpr_status: status,
            };

            await addJenisParkir(newJenisParkir);
                setSuccessMessage("Jenis Parkir berhasil ditambahkan!");
                setNamaJenis("");
                setTarifPerjam("");
                setStatus("");

        } catch (error) {
            console.error("Error adding aset:", error);
            setError("Gagal menyimpan aset. Silahkan coba lagi.");
        }
    }

    return (
        <div className="container mt-4">
            <h2>Tambah Jenis Parkir</h2>
            {error && <div className="alert alert-danger">{error}</div>}
            {successMessage && (
                <div className="alert alert-success">{successMessage}</div>
            )}
            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label htmlFor="namaJenis" className="form-label">
                        Nama Jenis Parkir
                    </label>
                    <input
                        type="text"
                        placeholder="Contoh: Motor, Mobil, Truk"
                        className="form-control"
                        id="namaJenis"
                        value={namaJenis}
                        onChange={(e) => setNamaJenis(e.target.value)}
                        required
                    />
                </div>
                <div className="mb-3">
                    <label htmlFor="tarifPerjam" className="form-label">
                        Tarif Per Jam (Rp)
                    </label>
                    <input
                        type="number"
                        placeholder="Contoh: 3000"
                        className="form-control"
                        id="tarifPerjam"
                        value={tarifPerjam}
                        onChange={(e) => setTarifPerjam(e.target.value)}
                        required
                    />
                </div>
                {/* <div className="mb-3">
                    <label htmlFor="status" className="form-label">Status</label>
                    <select
                        id="status"
                        className="form-select"
                        value={status}
                        onChange={(e) => setStatus(e.target.value)}
                        required
                    >
                        <option value="Aktif">Aktif</option>
                        <option value="Tidak Aktif">Tidak Aktif</option>
                    </select>
                </div> */}
                <button className="btn btn-danger" type="submit">
                    Simpan
                </button>
                <Link to="/master-jenisParkir" className="btn btn-secondary ms-2">
                    Kembali ke Master Jenis Parkir
                </Link>
            </form>
        </div>
    );
}

export default AddJenisParkirComponent;



