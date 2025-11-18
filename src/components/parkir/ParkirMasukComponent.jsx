import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { addParkirMasuk } from "../../services/ParkirService";
import { listJenisParkir } from "../../services/JenisParkirService";

function ParkirMasukComponent() {
    const navigate = useNavigate();

    const [jenisParkirList, setJenisParkirList] = useState([]);
    const [selectedJenisParkirId, setSelectedJenisParkirId] = useState("");

    const [formData, setFormData] = useState({
        prk_platnomor: "",
        jpr_nama: "",
        prk_waktumasuk: "",
    });

    const [error, setError] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [successMessage, setSuccessMessage] = useState(null);

    const fetchJenisParkirAktif = async () => {
        try {
            const response = await listJenisParkir();
            console.log("Response API:", response.data); // debug

            // Jika API mengembalikan { status: ..., data: [...] }
            const data = response.data.data || response.data; 
            const jenisParkirAktif = data.filter((jenisParkir) => jenisParkir.jpr_status.toLowerCase() === "aktif");
            setJenisParkirList(jenisParkirAktif);
        } catch (error) {
            console.error("Error fetching jenis parkir:", error);
            setError("Gagal mengambil daftar jenis parkir.");
        }
    };


    useEffect(() => {
        fetchJenisParkirAktif();
    }, []);

    useEffect(() => {
        if (selectedJenisParkirId) {
            const selectedJenisParkir = jenisParkirList.find((jenisParkir) => jenisParkir.jpr_id === selectedJenisParkirId);
            if (selectedJenisParkir) {
                setFormData((prev) => ({
                    ...prev,
                    jpr_id: selectedJenisParkirId,
                    jpr_nama: selectedJenisParkir.jpr_nama,
                    // status_pinjam: "Dipinjam",
                }));
            }
        } else {
            setFormData((prev) => ({ ...prev, aset_id: "", jpr_nama: "" }));
        }
    }, [selectedJenisParkirId, jenisParkirList]);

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

        const requiredFields = ["prk_platnomor", "jpr_nama", "prk_waktumasuk"];
        const emptyFields = requiredFields.filter((field) => !formData[field]);

        if (emptyFields.length > 0) {
            setError("Field yang ditandai dengan (*) wajib diisi.");
            setIsLoading(false);
            return;
        }

        // if (new Date(formData.tanggal_rencana_kembali) < new Date(formData.tanggal_pinjam)) {
        //     setError("Tanggal rencana kembali tidak boleh sebelum tanggal pinjam.");
        //     setIsLoading(false);
        //     return;
        // }

        // if (formData.status_pinjam === "Kembali" && !formData.tanggal_kembali) {
        //     setError("Tanggal kembali wajib diisi ketika status pinjam adalah 'Kembali'.");
        //     setIsLoading(false);
        //     return;
        // }

        try {
            await addParkirMasuk(formData);
            setSuccessMessage("Parkir Masuk berhasil ditambahkan!");

            setFormData({
                prk_platnomor: "",
                jpr_nama: "",
                prk_waktumasuk: "",
            });
            setSelectedJenisParkirId("");

            setTimeout(() => {
                navigate("/master-parkir");
            }, 1500);
        } catch (err) {
            console.error("Error adding parkir masuk:", err);
            setError("Gagal menambahkan parkir masuk. Detail: " + (err.response?.data?.message || err.message));
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="container mt-4">
            <h2>Parkir Masuk</h2>
            <hr />
            {error && <div className="alert alert-danger">{error}</div>}
            {successMessage && <div className="alert alert-success">{successMessage}</div>}

            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label htmlFor="prk_platnomor" className="form-label">
                        Plat Nomor
                    </label>
                    <input type="text" placeholder="Contoh: B 1234 XYZ" className="form-control" id="prk_platnomor" value={formData.prk_platnomor} onChange={handleInputChange} required />
                </div>

                <div className="mb-3">
                    <label className="form-label">Jenis Parkir </label>
                    <select className="form-select" value={selectedJenisParkirId} onChange={(e) => setSelectedJenisParkirId(e.target.value)} required>
                        <option value="">Pilih Jenis Parkir</option>
                        {jenisParkirList.map((jenisParkir) => (
                            <option key={jenisParkir.jpr_id} value={jenisParkir.jpr_id}>
                                {/* {jenisParkir.jpr_nama} - ID: {jenisParkir.jpr_id} */}
                                {jenisParkir.jpr_nama}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="mb-3">
                    <label htmlFor="prk_waktumasuk" className="form-label">
                        Waktu Masuk
                    </label>
                    <input type="datetime-local" className="form-control" id="prk_waktumasuk" value={formData.prk_waktumasuk} onChange={handleInputChange} required />
                </div>

                <div className="d-flex gap-2">
                    <button type="submit" className="btn btn-primary" disabled={isLoading}>
                        {isLoading ? <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span> : "Tambah Transaksi"}
                    </button>
                    <Link to="/master-parkir" className="btn btn-secondary">
                        Kembali
                    </Link>
                </div>
            </form>
        </div>
    );
}

export default ParkirMasukComponent;