import axios from "axios";

const api = axios.create({
    baseURL: "https://expense-tracker-backend-pied-ten.vercel.app/"
});

export default api;
