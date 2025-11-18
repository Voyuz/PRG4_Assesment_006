import React, { useState, useEffect } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { listParkir, updateParkirKeluar } from "../../services/ParkirService";

function ParkirKeluarComponent() {
    const navigate = useNavigate();
    const { id } = useParams();

    const [formData, setFormData] = useState({
        prk_platnomor: "",
        jpr_nama: "",
        prk_waktumasuk: "",
        prk_waktukeluar: "",
        prk_totaltarif: "",
    });

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [successMessage, setSuccessMessage] = useState("");

    useEffect(() => {
        if (id) fetchDataParkir(id);
        else {
            setError("ID Parkir tidak ditemukan.");
            setLoading(false);
        }
    }, [id]);

const fetchDataParkir = async (idParkir) => {
    setError("");
    setLoading(true);

    try {
        const response = await listTransaksi();
        console.log("Response API:", response.data); // debug
        const all = response.data.data || response.data; 
        const detail = all.find((p) => p.prk_id.toString() === idParkir.toString());

        if (!detail) {
            setError("Data parkir tidak ditemukan.");
            setLoading(false);
            return;
        }

        setFormData({
            prk_platnomor: detail.prk_platnomor || "",
            jpr_nama: detail.jpr_nama || "",
            prk_waktumasuk: detail.prk_waktumasuk || "",
            prk_waktukeluar: detail.prk_waktukeluar || "",
            prk_totaltarif: detail.prk_totaltarif || "",
        });

        setLoading(false);
    } catch (err) {
        console.error(err);
        setError("Gagal mengambil data parkir.");
        setLoading(false);
    }
};


    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setSuccessMessage("");
        setLoading(true);

        const bodyUpdate = {
            ...formData,
            tanggal_kembali: formData.status_pinjam === "Kembali" ? new Date().toISOString().split("T")[0] : null,
        };

        try {
            await updateParkirKeluar(id, bodyUpdate);
            setSuccessMessage("Status parkir keluar berhasil diperbarui!");
            setLoading(false);

            setTimeout(() => navigate("/master-parkir"), 1500);
        } catch (err) {
            console.error(err);
            setError("Gagal update parkir keluar.");
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="container mt-5 text-center">
                <div className="spinner-border text-primary"></div>
                <p className="mt-2">Memuat data parkir keluar...</p>
            </div>
        );
    }

    return (
        <div className="container mt-4">
            {error && <div className="alert alert-danger">{error}</div>}
            {successMessage && <div className="alert alert-success">{successMessage}</div>}

            <div className="card">
                <div className="card-body">
                    <h5 className="card-title">Parkir Keluar</h5>

                    <form onSubmit={handleSubmit}>
                        <div className="mb-3">
                            <label className="form-label">Plat Nomor</label>
                            <input type="text" className="form-control" value={formData.prk_platnomor} readOnly />
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Jenis Parkir</label>
                            <input type="text" className="form-control" value={formData.jpr_nama} readOnly />
                        </div>

                        
                        <div className="mb-3">
                            <label className="form-label">Waktu Masuk</label>
                            <input type="datetime-local" className="form-control" value={formData.prk_waktumasuk} readOnly />
                        </div>

                        
                        <div className="mb-3">
                            <label className="form-label">Waktu Keluar</label>
                            <input type="datetime-local" className="form-control" value={formData.prk_waktukeluar} readOnly />
                        </div>

                        
                        <div className="mb-3">
                            <label className="form-label">Total Tarif (Rp)</label>
                            <input type="number" className="form-control" value={formData.prk_totaltarif} readOnly />
                        </div>

                        {/* {formData.status_pinjam === "Kembali" && <div className="alert alert-info">Tanggal kembali akan otomatis terisi tanggal hari ini.</div>} */}

                        <button className="btn btn-danger" disabled={loading}>
                            {loading ? "Updating..." : "Proses Keluar"}
                        </button>

                        <Link to="/master-parkir" className="btn btn-secondary ms-2">
                            Kembali
                        </Link>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default ParkirKeluarComponent;