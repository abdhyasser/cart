import axiosInstance from "../axiosInstance.jsx"

export function brand()
{
      return axiosInstance.get('v1/brands')
}