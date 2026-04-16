import axiosInstance from "../axiosInstance";

export function category(){
    return axiosInstance.get('v1/categories')
}