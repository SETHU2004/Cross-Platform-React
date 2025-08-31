import axios from "axios";


const BASE = import.meta.env.VITE_API_BASE_URL || "http://10.26.232.150";


export const http = axios.create({
baseURL: `${BASE}/api`,
headers: { "Content-Type": "application/json" },
});


export const updateOrderStatus = (id, status) =>
http.post(`/orders/${id}/status`, { status });