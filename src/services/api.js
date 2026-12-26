import axios from "axios";

const api = axios.create({
    baseURL: "https://expense-tracker-backend-five-xi.vercel.app/api/expenses"
});

export default api;
