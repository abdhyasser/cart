import axiosInstance from "../axiosInstance.jsx";

export function addFavorite(productId) {
    return axiosInstance.post('v1/wishlist', { productId });
}
export function removeFavorite(productId) {
    return axiosInstance.delete(`v1/wishlist/${productId}`);
}

export function showFavorite() {
    return axiosInstance.get('v1/wishlist')
}