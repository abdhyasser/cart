import axiosInstance from "./axiosInstance";

export function signup(data){
  return  axiosInstance.post('v1/auth/signup',data)
}
export function login(data){
  return  axiosInstance.post('v1/auth/signin',data)
}
export function confirmEmail(data){
  return  axiosInstance.post('v1/auth/forgotPasswords',data)
}
export function resetPassword(data){
  return  axiosInstance.post('v1/auth/verifyResetCode',data)
}

export function resetNewPassword(data){
  return axiosInstance.put('v1/auth/resetPassword',data)
}