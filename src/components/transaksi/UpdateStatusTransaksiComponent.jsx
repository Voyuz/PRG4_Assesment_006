import React, { useState, useEffect } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { listTransaksi, updateTransaksi } from "../../services/TransaksiService";

function UpdateStatusTransaksiComponent() {
    const navigate = useNavigate();
    const { id } = useParams();

    const [formData, setFormData] = useState({
        pinjam_id: "",
        aset_id: "",
        nama_aset: "",
        nama_peminjam: "",
        tanggal_pinjam: "",
        tanggal_rencana_kembali: "",
        tanggal_kembali: "",
        status_pinjam: "",
    });

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [successMessage, setSuccessMessage] = useState("");

    useEffect(() => {
        if (id) fetchDataTransaksi(id);
        else {
            setError("ID transaksi tidak ditemukan.");
            setLoading(false);
        }
    }, [id]);

const fetchDataTransaksi = async (idTransaksi) => {
    setError("");
    setLoading(true);

    try {
        const response = await listTransaksi();
        console.log("Response API:", response.data); // debug
        const all = response.data.data || response.data; 
        const detail = all.find((t) => t.pinjam_id.toString() === idTransaksi.toString());

        if (!detail) {
            setError("Data transaksi tidak ditemukan.");
            setLoading(false);
            return;
        }

        setFormData({
            pinjam_id: detail.pinjam_id || "",
            aset_id: detail.aset_id || "",
            nama_aset: detail.nama_aset || "",
            nama_peminjam: detail.nama_peminjam || "",
            tanggal_pinjam: detail.tanggal_pinjam || "",
            tanggal_rencana_kembali: detail.tanggal_rencana_kembali || "",
            tanggal_kembali: detail.tanggal_kembali || "",
            status_pinjam: detail.status_pinjam || "",
        });

        setLoading(false);
    } catch (err) {
        console.error(err);
        setError("Gagal mengambil data transaksi.");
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
            await updateTransaksi(id, bodyUpdate);
            setSuccessMessage("Status transaksi berhasil diperbarui!");
            setLoading(false);

            setTimeout(() => navigate("/list-transaksi"), 1500);
        } catch (err) {
            console.error(err);
            setError("Gagal update transaksi.");
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="container mt-5 text-center">
                <div className="spinner-border text-primary"></div>
                <p className="mt-2">Memuat data transaksi...</p>
            </div>
        );
    }

    return (
        <div className="container mt-4">
            {error && <div className="alert alert-danger">{error}</div>}
            {successMessage && <div className="alert alert-success">{successMessage}</div>}

            <div className="card">
                <div className="card-body">
                    <h5 className="card-title">Update Status Transaksi</h5>

                    <form onSubmit={handleSubmit}>
                        <div className="mb-3">
                            <label className="form-label">Nama Aset</label>
                            <input type="text" className="form-control" value={formData.nama_aset} readOnly />
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Nama Peminjam</label>
                            <input type="text" className="form-control" value={formData.nama_peminjam} readOnly />
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Status</label>
                            <select
                                className="form-select"
                                value={formData.status_pinjam}
                                onChange={(e) =>
                                    setFormData((prev) => ({
                                        ...prev,
                                        status_pinjam: e.target.value,
                                    }))
                                }
                            >
                                <option value="Dipinjam">Dipinjam</option>
                                <option value="Kembali">Kembali</option>
                            </select>
                        </div>

                        {formData.status_pinjam === "Kembali" && <div className="alert alert-info">Tanggal kembali akan otomatis terisi tanggal hari ini.</div>}

                        <button className="btn btn-primary" disabled={loading}>
                            {loading ? "Updating..." : "Update Status"}
                        </button>

                        <Link to="/list-transaksi" className="btn btn-secondary ms-2">
                            Kembali
                        </Link>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default UpdateStatusTransaksiComponent;