import { useEffect, useState } from 'react'
import { FaHeart } from "react-icons/fa";
import { Link, NavLink } from 'react-router-dom';

import Sliderimg from '../components/sliderimg/Sliderimg.jsx';
import Muliteimg from '../components/sliderimg/Muliteimg.jsx';
import { addToCart } from './../api/cart/cart';
import toast from "react-hot-toast";
import { addFavorite } from '../api/favorite/favorite.jsx';
import { useCart } from '../context/useCart.jsx';
import { product } from '../api/product/proudect.jsx';
export default function Home() {

  const [categories, setCategories] = useState([])
  const [search, setSearch] = useState("")
  const { getCartCount }=useCart()

  useEffect(() => {
    async function getCategories() {
      try {
        const response = await product()
        setCategories(response.data.data)
      } catch (error) {
        console.log(error)
      }
    }

    getCategories()
  }, [])


     async function handleAddToCart(id){
     try {
       const res=await addToCart(id)
       toast.success("The product has been added to the cart 🛒")
        getCartCount()
       console.log(res.data)
     } catch (error) {
      console.log(error)
       toast.error("An error occurred while adding");
     }
  
    }


  async function handleAddFavorite(id) {
  try {
    const res = await addFavorite(id)
    console.log("SUCCESS:", res.data)

    toast.success("Added to wishlist ❤️")
  } catch (error) {
    console.log("ERROR:", error.response?.data)
    toast.error("Error adding to wishlist")
  }
}

  const filteredCategories = categories.filter(item =>
    item.title.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className='bg-white pt-20 min-h-screen'>
      <div className='max-w-screen-xl mx-auto px-4 py-7'>

        <Sliderimg />
        <Muliteimg />

        <div className="my-10">
          <div className="max-w-xl mx-auto">
            <div className="relative group">
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search products..."
                className="w-full pl-12 pr-4 py-3 rounded-full 
                border border-gray-300 
                focus:outline-none focus:ring-2 focus:ring-green-400 
                shadow-md transition"
              />

              <svg
                className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 
                text-gray-400 group-focus-within:text-green-500 transition"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round"
                  d="M21 21l-4.35-4.35M10 18a8 8 0 100-16 8 8 0 000 16z" />
              </svg>
            </div>
          </div>
        </div>

        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 pb-10'>

          {filteredCategories.length > 0 ? (
            filteredCategories.map((items) => (
              <div key={items._id}>
                <div className="bg-gray-100 p-5 rounded-xl shadow 
                relative flex flex-col justify-between h-full
                transition hover:-translate-y-2 hover:shadow-xl">

                  <button onClick={()=>{handleAddFavorite(items._id)}}
                    className="absolute top-3 right-3 text-red-500 text-lg 
                    p-2 rounded-full hover:bg-red-100 transition"
                  >
                    <FaHeart />
                  </button>

                       <Link
                    to={`/productdetails/${items._id}`}
                   
                  >
                        <img
                    src={items.imageCover}
                    alt={items.title}
                    className="w-full h-60 object-cover rounded-md mb-4"
                  />
                  </Link>
              

                  <div>
                    <h3 className="text-md font-semibold mb-2">
                      {items.title.split(" ").slice(0,2).join(" ")}
                    </h3>

                    <p className="text-green-600 font-bold mb-3">
                      {items.priceAfterDiscount ? (
                        <>
                          <span className="line-through text-gray-400 mr-2">
                            {items.price} EGP
                          </span>
                          {items.priceAfterDiscount} EGP
                        </>
                      ) : (
                        `${items.price} EGP`
                      )}
                    </p>
                  </div>

              <button onClick={()=> handleAddToCart(items)} className="bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700 transition text-lg">
            Add To Cart
          </button>

                </div>
              </div>
            ))
          ) : (
            <p className="text-center col-span-full text-gray-500 text-lg mt-10">
              No products found
            </p>
          )}

        </div>

      </div>
    </div>
  )
}