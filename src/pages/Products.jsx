import React, { useEffect, useState } from 'react';
import { product } from '../api/product/proudect.jsx';

export default function Products() {

  const [products, setProducts] = useState([]);
  
  useEffect(() => {
    async function getproducts() {
      try {
        const response = await product();
        setProducts(response.data.data); 
      } catch (error) {
        console.log(error);
      }
    }

    getproducts();
  }, []);

  return (
 <div className="container mx-auto px-4 pt-24 pb-10">
  <div className="grid gap-6 
                  grid-cols-1 
                  sm:grid-cols-2 
                  md:grid-cols-3 
                  lg:grid-cols-4">

    {products.map((item) => (
      <div
        key={item.id}
        className="group bg-white rounded-2xl overflow-hidden 
                   shadow-sm hover:shadow-xl 
                   transition duration-300 
                   border border-gray-100
                   flex flex-col"
      >
        {/* الصورة */}
        <div className="overflow-hidden">
          <img
            src={item.imageCover}
            alt={item.title}
            className="w-full h-52 object-cover 
                       group-hover:scale-110 
                       transition duration-500"
          />
        </div>
        <div className="p-4 flex flex-col gap-2">
          <h3 className="text-gray-800 font-semibold text-sm line-clamp-2">
            {item.title.split(" ").slice(0,2).join(" ")}
          </h3>
        </div>
      </div>
    ))}

  </div>
</div>
  );
}