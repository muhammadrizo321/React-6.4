import axios from "axios";

 export const baseAxsios = axios.create({
    baseURL: 'https://fakestoreapi.com/products',
    timeout: 2000,
   
  });