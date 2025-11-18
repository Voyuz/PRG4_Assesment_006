import axios from "axios";

const REST_API_BASE_URL = "https://prg4.roniprsty.com/parkir/";

export const listParkir = () => axios.get(REST_API_BASE_URL + "read2.php");

export const addParkirMasuk = (newParkirMasuk) => {
    return axios.post(REST_API_BASE_URL + "masuk.php", newParkirMasuk);
};

// export const deleteInovasi = (idInovasi) => {
//     return axios.delete(`${REST_API_BASE_URL}delete.php?id=${idInovasi}`);
// };

// export const getParkirById = (idParkir) => {  
//     return axios.get(`${REST_API_BASE_URL}detail.php?id=${idParkir}`);
// };

export const updateParkirKeluar = (newParkirKeluar) => {
    return axios.put(REST_API_BASE_URL + "update.php", newParkirKeluar);
};