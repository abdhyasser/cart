import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import { addToCart } from "../../api/cart/cart.jsx";
import toast from "react-hot-toast";
import { useCart } from './../../context/useCart';
import { product } from './../../api/product/proudect';
export default function Productdetails() {
  const { id } = useParams();
  const [products, setProduct] = useState(null);
   const { getCartCount }=useCart()
  useEffect(() => {
    async function showproduct() {
      try {
        const response = await product();
        const selectedProduct = response.data.data.find(
          (item) => item._id === id
        );

        setProduct(selectedProduct);
      } catch (error) {
        console.log(error);
      }
    }

    showproduct(); 
  }, [id]);

    async function handleAddToCart(){
   try {
     const res=await addToCart(product)
     toast.success("The product has been added to the cart 🛒")
     getCartCount()
     console.log(res.data)
   } catch (error) {
    console.log(error)
     toast.error("An error occurred while adding");
   }

  }
  

  if (!products) {
    return <div className="text-center py-20 text-xl">Loading...</div>;
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-7 mt-20">
  <div className="grid md:grid-cols-2 gap-10 bg-gray-100 
                  shadow-2xl hover:shadow-2xl 
                  transition-all duration-300 
                  rounded-2xl p-6">
    
    <div>
      <img
        src={products.imageCover}
        alt={products.title}
        className="w-full h-[400px] object-contain rounded-xl"
      />
    </div>

    <div className="flex flex-col justify-between">
      <div>
        <h1 className="text-3xl font-bold mb-4">
          {products.title}
        </h1>

        <p className="text-gray-500 mb-4">
          {products.description}
        </p>

        <p className="text-sm text-gray-400 mb-2">
          Category: {products.category?.name}
        </p>

        <div className="flex items-center gap-4 mb-6">
          <span className="text-2xl font-bold text-green-600">
            {products.price} EGP
          </span>

          <span className="bg-yellow-400 text-black px-3 py-1 rounded-full text-sm">
            ⭐ {products.ratingsAverage}
          </span>
        </div>
      </div>

      <button onClick={handleAddToCart} className="bg-blue-600 text-white py-3 rounded-xl 
                         hover:bg-blue-700 transition text-lg">
        Add To Cart
      </button>
    </div>

  </div>
</div>
  );
}