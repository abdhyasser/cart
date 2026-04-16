import { useEffect, useState } from 'react';
import { showCart, updateCartItem, deleteCartItem, clearCart } from '../../api/cart/cart.jsx';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/useCart.jsx';

export default function Cart() {
  const [cart, setCart] = useState([]);

  const { getCartCount } = useCart();
  useEffect(() => {
    async function getCart() {
      try {
        const res = await showCart();
        console.log(res.data.data._id);
        setCart(res.data.data);
      } catch (error) {
        console.log(error);
      }
    }
    getCart();
  }, []);

  async function handleUpdate(productId, count) {
    if (count < 1) return;
    try {
      await updateCartItem(productId, count);
      const res = await showCart();
      setCart(res.data.data);
    } catch (error) {
      console.log(error);
    }
  }

  async function handleDelete(productId) {
    try {
      await deleteCartItem(productId);
      const res = await showCart();
      getCartCount()
      setCart(res.data.data);
    } catch (error) {
      console.log(error);
    }
  }

  async function handleclearCart() {
    try {
      await clearCart()
          setCart([]);
          getCartCount()
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-7 mt-20">

      <div className="flex items-center justify-between gap-6 mb-8 px-8 py-4 bg-gray-50 rounded-2xl border border-gray-100">

        <div className="flex items-center gap-10">
          <div className="text-center">
            <p className="text-xs text-gray-400">Number of products</p>
            <p className="text-xl font-bold text-green-600">{cart?.numOfCartItems}</p>
          </div>

          <div className="w-px h-10 bg-gray-200" />

          <div className="text-center">
            <p className="text-xs text-gray-400">Total</p>
            <p className="text-xl font-bold text-green-600">
              {cart?.totalCartPrice}
              <span className="text-sm font-normal text-gray-400"> EGP</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button onClick={()=>{handleclearCart()}} className="px-5 py-2 bg-red-500 text-white rounded-xl font-semibold hover:bg-red-600 transition">
            Clear Cart
          </button>

          <Link
            to={`/Checkout/${cart?._id}`} 
            className="px-6 py-2 bg-green-500 text-white rounded-xl font-semibold hover:bg-green-600 transition"
          >
            Go To Order
          </Link>
        </div>
      </div>


      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {cart?.products?.map((item) => (
          <div
            key={item.product._id}
            className="bg-white border border-gray-100 rounded-2xl overflow-hidden hover:border-gray-200 hover:-translate-y-0.5 transition-all duration-200"
          >

            <div className="relative bg-gray-50 p-4 h-44 flex items-center justify-center">
              <img
                src={item.product.imageCover}
                alt={item.product.title}
                className="w-full h-full object-contain"
              />
              <span className="absolute top-2 right-2 bg-green-500 text-white text-xs font-semibold px-2 py-0.5 rounded-full">
                ×{item.count}
              </span>
            </div>

            <div className="p-3">
              <h3 className="text-sm font-semibold text-gray-800 truncate mb-1">
                {item.product.title}
              </h3>

              <p className="text-base font-bold text-green-600 mb-3">
                {item.price} EGP
              </p>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5 bg-gray-50 border border-gray-100 rounded-xl px-2 py-1">
                  <button
                    onClick={() => handleUpdate(item.product._id, item.count - 1)}
                    className="w-6 h-6 rounded-md bg-gray-200 text-gray-700 font-bold text-sm flex items-center justify-center hover:bg-gray-300 transition"
                  >
                    −
                  </button>

                  <span className="text-sm font-bold text-gray-800 min-w-[20px] text-center">
                    {item.count}
                  </span>

                  <button
                    onClick={() => handleUpdate(item.product._id, item.count + 1)}
                    className="w-6 h-6 rounded-md bg-green-500 text-white font-bold text-sm flex items-center justify-center hover:bg-green-600 transition"
                  >
                    +
                  </button>
                </div>

                <button
                  onClick={() => handleDelete(item.product._id)}
                  className="w-8 h-8 rounded-xl border border-red-200 bg-red-50 text-red-600 flex items-center justify-center hover:bg-red-100 hover:border-red-400 transition text-sm"
                >
                  🗑
                </button>
              </div>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
}