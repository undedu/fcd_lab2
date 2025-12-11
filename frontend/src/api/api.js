// frontend/src/api/api.js
import axios from "axios";

export const api = axios.create({
  baseURL: "http://127.0.0.1:8000", // адрес backend
  headers: {
    "Content-Type": "application/json",
    "x-api-key": "fcd_lab2"
  }
});

