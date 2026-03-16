import axios from "axios";
import { URL } from "../url.config";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { navigate } from "../../navigation/navigationRef";

const axiosInstance = axios.create({
  baseURL: URL.api,
  headers: {
    "Content-Type": "application/json",
  },
});

axiosInstance.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response && error.response.status === 401) {
      await AsyncStorage.removeItem("token"); // Clear token
      navigate("Login"); // Immediately navigate
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;
