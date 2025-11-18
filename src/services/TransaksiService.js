import axios from "axios";

const REST_API_BASE_URL = "https://api.roniprsty.com/peminjaman/";

export const listTransaksi = () => axios.get(REST_API_BASE_URL + "read.php");

export const addTransaksi = (newTransaksi) => {
    // PHP biasanya menggunakan POST untuk create
    return axios.post(REST_API_BASE_URL + "create.php", newTransaksi);
};

export const getTransaksiById = (idTransaksi) => {
    // Pastikan response data sesuai format
    return axios.get(`${REST_API_BASE_URL}detail.php?id=${idTransaksi}`);
};

export const updateTransaksi = (newTransaksi) => {
    // Jika server tidak support PUT, gunakan POST
    return axios.post(REST_API_BASE_URL + "update.php", newTransaksi);
};
