import React from 'react'
import { toast } from 'react-hot-toast';
import { Link } from 'react-router-dom' 
import { useEffect } from 'react';
import { removeFavorite, showFavorite } from '../api/favorite/favorite.jsx';
import { useState } from 'react';

export default function Favorite() {

   const [favorites, setFavorites] = useState([])

  useEffect(() => {
      async function getFavorites() {
    try {
      const res = await showFavorite()
      setFavorites(res.data.data)
    } catch (error) {
      console.log(error)
    }
  }
    getFavorites()
  }, [])


  async function handleRemove(id) {
    try {
      await removeFavorite(id)

      setFavorites(prev => prev.filter(item => item._id !== id))

      toast.success("Removed ❌")
    } catch (error) {
      console.log(error)
      toast.error("Error removing")
    }
  }


  async function handleClearAll() {
    try {
      await Promise.all(favorites.map(item => removeFavorite(item._id)))

      setFavorites([])

      toast.success("All favorites cleared 🧹")
    } catch (error) {
      console.log(error)
      toast.error("Error clearing")
    }
  }


  return (
    <div className="pt-20 min-h-screen bg-white">
      <div className="max-w-screen-xl mx-auto px-4 py-10">

        <h2 className="text-2xl font-bold mb-6">My Wishlist ❤️</h2>

        {favorites.length > 0 && (
          <button
            onClick={handleClearAll}
            className="mb-6 bg-red-500 text-white px-5 py-2 rounded-lg hover:bg-red-600 transition"
          >
            Clear All
          </button>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

          {favorites.length > 0 ? (
            favorites.map((item) => (
              <div key={item._id} className="bg-gray-100 p-4 rounded-xl shadow">

                <Link to={`/productdetails/${item._id}`}>
                  <img
                    src={item.imageCover}
                    alt={item.title}
                    className="w-full h-52 object-cover rounded-md mb-3"
                  />
                </Link>

                <h3 className="text-sm font-semibold mb-3">
                  {item.title.split(" ").slice(0,2).join(" ")}
                </h3>

                <button
                  onClick={() => handleRemove(item._id)}
                  className="w-full bg-red-500 text-white py-2 rounded-lg hover:bg-red-600 transition"
                >
                  Remove
                </button>

              </div>
            ))
          ) : (
            <p className="text-gray-500 text-lg">No favorites yet 😢</p>
          )}

        </div>
      </div>
    </div>
  )
}
