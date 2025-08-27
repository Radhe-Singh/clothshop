import React from "react";
import frag from '../assets/frag.webp'
const Product= [
  {
    id: 1,
    name: "Green gold leo skirt",
    price: 1260,
    discountPrice: 1126,
    discount: "11%",
    image: frag, // replace with your image
  },
  {
    id: 2,
    name: "Green gold leo skirt",
    price: 1260,
    discountPrice: 1126,
    discount: "11%",
    image: frag, // replace with your image
    
  },
  {
    id: 3,
    name: "Green gold leo skirt",
    price: 1260,
    discountPrice: 1126,
    discount: "11%",
    image: frag, // replace with your image,
  },
  {
    id: 4,
    name: "Green gold leo skirt",
    price: 1260,
    discountPrice: 1126,
    discount: "11%",
    image: frag,
  },
  {
    id: 5,
    name: "Green gold leo skirt",
    price: 1260,
    discountPrice: 1126,
    discount: "11%",
    image: frag,
  },
];

const Attractive= () => {
  return (
    <div className="w-full  mx-auto p-4">
      <h1 className="text-3xl font-medium">Attractive Accessories For You</h1>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 shadow-lg">
        {Product.map((product) => (
          <div
            key={product.id}
            className="border rounded-lg shadow-md p-2 flex flex-col items-center hover:shadow-lg transition"
          >
            {/* Product Image */}
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-52 object-contain"
            />

            {/* Discount */}
            <p className="text-sm text-red-500 font-bold mt-2">
              {product.discount} off
            </p>

            {/* Price */}
            <div className="flex flex-col items-center">
              <span className="line-through text-gray-400 text-sm">
                Rs. {product.price}
              </span>
              <span className="text-lg font-bold text-gray-800">
                Rs. {product.discountPrice}
              </span>
            </div>

            {/* Name */}
            <p className="text-gray-600 text-sm">{product.name}</p>

            {/* Add to Cart */}
            <button className="mt-2 bg-red-500 text-white px-4 py-2 rounded-md text-sm hover:bg-red-600">
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Attractive;
