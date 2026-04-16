import axiosInstance from "../axiosInstance.jsx";
export function addToCart(product) {
  return axiosInstance.post("v1/cart",{ productId: product._id });
}
export function updateCartItem(productId, count) {
  return axiosInstance.put(`v1/cart/${productId}`,{count});
}
export function showCart() {
  return axiosInstance.get("v1/cart");
}
export function deleteCartItem(productId) {
  return axiosInstance.delete(`v1/cart/${productId}`);
}
export function clearCart() {
  return axiosInstance.delete(`v1/cart`);
}