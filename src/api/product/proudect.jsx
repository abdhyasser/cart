import axiosInstance from "../axiosInstance.jsx";
export function product(){
    return axiosInstance.get(`v1/products`)
}