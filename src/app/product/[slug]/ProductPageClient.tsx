"use client";

import { useRouter } from "next/navigation";
import React, { useState } from "react";
import Image from "next/image";
import { addToCart } from "@/app/action/action";
import swal from "sweetalert2";
import Product from "@/app/types/Product";

export default function ProductPageClient({ product }: { product: Product }) {
  const router = useRouter();
  const [count, setCount] = useState(1);

  const increment = () => setCount((prev) => prev + 1);
  const decrement = () => {
    if (count > 1) setCount((prev) => prev - 1);
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart(product);
    router.push("/AddToCart");

    swal.fire({
      position: "top-right",
      title: `${product.name} is added to the cart`,
      icon: "success",
      timer: 1000,
      showConfirmButton: false,
    });
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start px-8 md:px-16 py-16">
      <div className="flex justify-center">
        <Image
          src={product.imageUrl}
          alt={product.name}
          width={400}
          height={500}
          className="rounded-3xl shadow-2xl object-cover"
        />
      </div>

      <div className="flex flex-col justify-center space-y-6">
        <h1 className="font-bold text-2xl md:text-3xl text-gray-800">
          {product.name}
        </h1>
        <p className="text-2xl font-semibold text-red-600">
          {product.price}$
        </p>
        <p className="text-base leading-relaxed text-gray-600">
          {product.description}
        </p>

        <div className="text-lg font-bold">
          <p className="text-black text-lg">Quantity</p>
          <button className="px-3" onClick={increment}>+</button>
          {count}
          <button className="px-3 text-xl" onClick={decrement}>-</button>
        </div>

        <button
          onClick={handleAddToCart}
          className="mt-6 bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-800 hover:to-purple-800 text-white px-6 py-3 rounded-xl shadow-md transition"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
