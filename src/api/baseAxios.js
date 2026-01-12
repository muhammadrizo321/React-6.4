import axios from "axios";

export const baseAxios = axios.create({
  baseURL: "https://fakestores.onrender.com/api",
  timeout: 5000,
});

  
  ///https://fakestores.onrender.com/api
  //
