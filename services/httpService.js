import axios from "axios";
import { apiLink } from "./config";

const axiosInstance = axios.create({
    baseURL: apiLink,
})

export default axiosInstance;
