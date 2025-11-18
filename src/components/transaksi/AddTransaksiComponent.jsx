import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { addTransaksi } from "../../services/TransaksiService";
import { listAset } from "../../services/AsetService";

function AddTransaksiComponent() {
    const navigate = useNavigate();

    const [asetList, setAsetList] = useState([]);
    const [selectedAsetId, setSelectedAsetId] = useState("");

    const [formData, setFormData] = useState({
        aset_id: "",
        nama_aset: "",
        nama_peminjam: "",
        tanggal_pinjam: "",
        tanggal_rencana_kembali: "",
        tanggal_kembali: "",
        status_pinjam: "Dipinjam",
    });

    const [error, setError] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [successMessage, setSuccessMessage] = useState(null);

    const fetchAsetTersedia = async () => {
        try {
            const response = await listAset();
            console.log("Response API:", response.data); // debug

            // Jika API mengembalikan { status: ..., data: [...] }
            const data = response.data.data || response.data; 
            const asetTersedia = data.filter((aset) => aset.status_aset.toLowerCase() === "tersedia");
            setAsetList(asetTersedia);
        } catch (error) {
            console.error("Error fetching aset:", error);
            setError("Gagal mengambil daftar aset.");
        }
    };


    useEffect(() => {
        fetchAsetTersedia();
    }, []);

    useEffect(() => {
        if (selectedAsetId) {
            const selectedAset = asetList.find((aset) => aset.aset_id === selectedAsetId);
            if (selectedAset) {
                setFormData((prev) => ({
                    ...prev,
                    aset_id: selectedAsetId,
                    nama_aset: selectedAset.nama_aset,
                    status_pinjam: "Dipinjam",
                }));
            }
        } else {
            setFormData((prev) => ({ ...prev, aset_id: "", nama_aset: "" }));
        }
    }, [selectedAsetId, asetList]);

    const handleInputChange = (e) => {
        const { id, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [id]: value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);
        setSuccessMessage(null);
        setIsLoading(true);

        const requiredFields = ["aset_id", "nama_peminjam", "tanggal_pinjam", "tanggal_rencana_kembali"];
        const emptyFields = requiredFields.filter((field) => !formData[field]);

        if (emptyFields.length > 0) {
            setError("Field yang ditandai dengan (*) wajib diisi.");
            setIsLoading(false);
            return;
        }

        if (new Date(formData.tanggal_rencana_kembali) < new Date(formData.tanggal_pinjam)) {
            setError("Tanggal rencana kembali tidak boleh sebelum tanggal pinjam.");
            setIsLoading(false);
            return;
        }

        if (formData.status_pinjam === "Kembali" && !formData.tanggal_kembali) {
            setError("Tanggal kembali wajib diisi ketika status pinjam adalah 'Kembali'.");
            setIsLoading(false);
            return;
        }

        try {
            await addTransaksi(formData);
            setSuccessMessage("Transaksi berhasil ditambahkan!");

            setFormData({
                aset_id: "",
                nama_aset: "",
                nama_peminjam: "",
                tanggal_pinjam: "",
                tanggal_rencana_kembali: "",
                tanggal_kembali: "",
                status_pinjam: "Dipinjam",
            });
            setSelectedAsetId("");

            setTimeout(() => {
                navigate("/list-transaksi");
            }, 1500);
        } catch (err) {
            console.error("Error adding Transaksi:", err);
            setError("Gagal menambahkan transaksi. Detail: " + (err.response?.data?.message || err.message));
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="container mt-4">
            <h2>Tambah Transaksi Peminjaman</h2>
            <hr />
            {error && <div className="alert alert-danger">{error}</div>}
            {successMessage && <div className="alert alert-success">{successMessage}</div>}

            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label className="form-label">Pilih Aset </label>
                    <select className="form-select" value={selectedAsetId} onChange={(e) => setSelectedAsetId(e.target.value)} required>
                        <option value="">Pilih Aset</option>
                        {asetList.map((aset) => (
                            <option key={aset.aset_id} value={aset.aset_id}>
                                {aset.nama_aset} - ID: {aset.aset_id}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="mb-3">
                    <label htmlFor="nama_aset" className="form-label">
                        Nama Aset
                    </label>
                    <input type="text" className="form-control" id="nama_aset" value={formData.nama_aset} readOnly required />
                </div>

                <div className="mb-3">
                    <label htmlFor="nama_peminjam" className="form-label">
                        Nama Peminjam
                    </label>
                    <input type="text" className="form-control" id="nama_peminjam" value={formData.nama_peminjam} onChange={handleInputChange} required />
                </div>

                <div className="mb-3">
                    <label htmlFor="tanggal_pinjam" className="form-label">
                        Tanggal Pinjam
                    </label>
                    <input type="date" className="form-control" id="tanggal_pinjam" value={formData.tanggal_pinjam} onChange={handleInputChange} required />
                </div>

                <div className="mb-3">
                    <label htmlFor="tanggal_rencana_kembali" className="form-label">
                        Tanggal Rencana Kembali
                    </label>
                    <input type="date" className="form-control" id="tanggal_rencana_kembali" value={formData.tanggal_rencana_kembali} onChange={handleInputChange} required />
                </div>

                <div className="mb-3">
                    <label htmlFor="tanggal_kembali" className="form-label">
                        Tanggal Kembali
                    </label>
                    <input type="date" className="form-control" id="tanggal_kembali" value={formData.tanggal_kembali} onChange={handleInputChange} />
                    <div className="form-text">Wajib diisi jika status pinjam adalah "Kembali"</div>
                </div>

                <div className="mb-3">
                    <label htmlFor="status_pinjam" className="form-label">
                        Status Pinjam
                    </label>
                    <select className="form-select" id="status_pinjam" value={formData.status_pinjam} onChange={handleInputChange}>
                        <option value="Dipinjam">Dipinjam</option>
                        <option value="Kembali">Kembali</option>
                    </select>
                </div>

                <div className="d-flex gap-2">
                    <button type="submit" className="btn btn-primary" disabled={isLoading}>
                        {isLoading ? <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span> : "Tambah Transaksi"}
                    </button>
                    <Link to="/list-transaksi" className="btn btn-secondary">
                        Kembali ke List Transaksi
                    </Link>
                </div>
            </form>
        </div>
    );
}

export default AddTransaksiComponent;