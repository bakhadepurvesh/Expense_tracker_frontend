import axios from "axios";

const api = axios.create({
    baseURL: "https://expensetrackerbackend-expense-backe.vercel.app/expenses"
});

export default api;
