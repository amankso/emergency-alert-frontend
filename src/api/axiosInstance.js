import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "http://localhost:8080/api/v1", // your backend base path
  headers: {
    "Content-Type": "application/json",
  },
});

// Helper function to set session token dynamically
export const setSessionToken = (token) => {
  if (token) {
    axiosInstance.defaults.headers.common['sessionToken'] = token;
  } else {
    delete axiosInstance.defaults.headers.common['sessionToken'];
  }
};

export default axiosInstance;
