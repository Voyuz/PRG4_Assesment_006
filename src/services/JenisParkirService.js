import axios from "axios";

const REST_API_BASE_URL = "https://prg4.roniprsty.com/jenis/";

export const listJenisParkir = () => axios.get(REST_API_BASE_URL + "read.php");

export const addJenisParkir = (newJenisParkir) => {
    return axios.post(REST_API_BASE_URL + "create.php", newJenisParkir);
};

export const deleteJenisParkir = (idJenisParkir) => {
    return axios.delete(`${REST_API_BASE_URL}delete.php?id=${idJenisParkir}`);
};

export const getJenisParkirById = (idJenisParkir) => {  
    return axios.get(`${REST_API_BASE_URL}detail.php?id=${idJenisParkir}`);
};

export const updateAset = (newJenisParkir) => {
    return axios.put(REST_API_BASE_URL + "update.php", newJenisParkir);
};

// export const generateNextKodeAset = async () => {
//     try {
//         const response = await listAset();
//         const asets = response.data;

//         if (asets.length === 0) {
//             return "AST-001";
//         }
//         // Cari kode aset tertinggi
//         const kodeAsetList = asets.map((aset) => aset.kode_aset);
//         const highestKode = kodeAsetList.reduce((max, current) => {
//             const currentNum = parseInt(current.split("-")[1]);
//             const maxNum = parseInt(max.split("-")[1]);
//             return currentNum > maxNum ? current : max;
//         });
//         // Generate kode berikutnya
//         const lastNumber = parseInt(highestKode.split("-")[1]);
//         const nextNumber = lastNumber + 1;
//         return `AST-${nextNumber.toString().padStart(3, "0")}`;
//     } catch (error) {
//         console.error("Error generating kode aset:", error);
//         return "AST-001"; // Fallback
//     }
// };