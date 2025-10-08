import axios from "axios";

// create an axios instance
const API = axios.create({
  baseURL: "http://localhost:5000/api", // backend base URL
});

export default API;
