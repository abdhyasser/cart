import  { useEffect, useState } from "react";
import { getUserOrders } from './../api/orders/orders';


export default function Orders() {
  const [orders, setOrders] = useState([]);

    function getUserIdFromToken() {
    const token = localStorage.getItem("token");
    if (!token) return null;

    const decoded = JSON.parse(atob(token.split(".")[1]));
    return decoded.id;
  }

  useEffect(() => {
    async function fetchOrders() {
      try {
   
        const userId = getUserIdFromToken()

        const res = await getUserOrders(userId);
        setOrders(res.data);
      } catch (error) {
        console.log(error);
      }
    }

    fetchOrders();
  }, []);

  return (
<div className="p-6 bg-gray-100 min-h-screen">
  <h2 className="text-2xl font-bold mb-6">My Orders</h2>

  <div className="flex flex-col gap-6">
    {orders.map((order) => (
      <div
        key={order._id}
        className="bg-white rounded-xl shadow-md p-4 border flex flex-col w-full"
      >
    
        <div className="flex justify-between items-center mb-3">
          <h3 className="font-semibold text-lg">
            Order #{order._id.slice(0, 6)}
          </h3>

          <span
            className={`px-2 py-1 rounded-full text-sm ${
              order.isPaid
                ? "bg-green-100 text-green-600"
                : "bg-red-100 text-red-600"
            }`}
          >
            {order.isPaid ? "Paid" : "Not Paid"}
          </span>
        </div>

        <p className="text-gray-500 text-sm mb-3">
          Date: {new Date(order.createdAt).toLocaleDateString()}
        </p>

        <div className="flex gap-4 mb-3 overflow-x-auto">
          {order.cartItems?.map((item, index) => (
            <div
              key={index}
              className="flex flex-col items-center bg-gray-50 p-2 rounded min-w-[80px]"
            >
              <img
                src={item.product.imageCover}
                alt={item.product.title}
                className="w-16 h-16 object-cover rounded mb-1"
              />
              <span className="text-sm font-medium text-center">
                {item.product.title}
              </span>
              <span className="text-xs text-gray-500">{item.price} EGP</span>
              <span className="text-xs text-gray-400">Qty: {item.count}</span>
            </div>
          ))}
        </div>

        <div className="flex justify-between items-center mt-auto">
          <span className="font-bold text-lg">
            Total: {order.totalOrderPrice} EGP
          </span>

          <button className="bg-blue-600 text-white px-3 py-1 rounded-lg hover:bg-blue-700 transition">
            View Details
          </button>
        </div>
      </div>
    ))}
  </div>
</div>
  );
}