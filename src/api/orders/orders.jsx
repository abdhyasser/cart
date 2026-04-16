import axiosInstance from "../axiosInstance.jsx";

export function cashOrder(cartId, shippingAddress) {
  return axiosInstance.post(
    `v1/orders/${cartId}`,
    { shippingAddress }
  );
} 

export function checkoutSession(cartId, shippingAddress) {
  return axiosInstance.post(
    `v1/orders/checkout-session/${cartId}?url=http://localhost:3000`,
    { shippingAddress }
  );
}

export function getUserOrders(userId) {
  return axiosInstance.get(`v1/orders/user/${userId}`);
}