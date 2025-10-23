

"use client";

import Product from "../types/Product";
import swal from "sweetalert2";
import { useState, useEffect } from "react";
import { getCartItem, removeItems, updateQuantity } from "@/app/action/action";
import Image from "next/image";


export default function AddToCart () {
  const [cartItem, setCartItem] = useState<Product[]>([]);

  useEffect(() => {
    setCartItem(getCartItem());
  }, []);

  const handleRemove = (id: string) => {
    swal
      .fire({
        icon: "warning",
        title: "Are you sure?",
        text: "You'll not be able to recover this item!",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, remove it",
      })
      .then((result) => {
        if (result.isConfirmed) {
          removeItems(id);
          setCartItem(getCartItem());
          swal.fire("Removed!", "Item has been removed", "success");
        }
      });
  };

  const handleQuantity = (id: string, quantity: number) => {
    updateQuantity(id, quantity);
    setCartItem(getCartItem());
  };

  const increment = (id: string) => {
    const product = cartItem.find((item) => item._id === id);
    if (product) {
      handleQuantity(id, product.stock + 1);
    }
  };

  const decrement = (id: string) => {
    const product = cartItem.find((item) => item._id === id);
    if (product && product.stock > 1) {
      handleQuantity(id, product.stock - 1);
    }
  };

  const CalculateTotal = () => {
    return cartItem.reduce((total, item) => total + item.price * item.stock, 0);
  };

  const handleProceed = () => {
    swal
      .fire({
        title: "Proceed to Checkout?",
        text: "Please review your cart before checkout",
        icon: "question",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, Proceed!",
      })
      .then((result) => {
        if (result.isConfirmed) {
          swal.fire(
            "Success",
            "Your order has been successfully processed",
            "success"
          );
          localStorage.removeItem('cart')
          setCartItem([]);
        }
      });
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl md:text-3xl font-bold mb-6 text-center">
        🛒 Your Shopping Cart
      </h1>

      {cartItem.length === 0 ? (
        <p className="text-center text-gray-500">Your cart is empty.</p>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {cartItem.map((item) => (
            <div
              key={item._id}
              className="bg-white shadow-lg rounded-2xl p-4 flex flex-col justify-between hover:shadow-xl transition"
            >
              {/* Product Image */}
              <div className="w-full h-48 relative mb-4">
                <Image
                  src={item.imageUrl || "/placeholder.png"}
                  alt={item.name}
                  fill
                  className="object-contain rounded-lg"
                />
              </div>

              {/* Product Info */}
              <div>
                <h2 className="text-lg font-semibold">{item.name}</h2>
                <p className="text-gray-500 text-sm">
                  Price: ${item.price.toFixed(2)}
                </p>
              </div>

              {/* Quantity Controls */}
              <div className="flex items-center justify-between mt-4">
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => decrement(item._id)}
                    className="bg-gray-200 px-3 py-1 rounded-full text-lg font-bold hover:bg-gray-300 transition"
                  >
                    -
                  </button>
                  <span className="font-medium">{item.stock}</span>
                  <button
                    onClick={() => increment(item._id)}
                    className="bg-gray-200 px-3 py-1 rounded-full text-lg font-bold hover:bg-gray-300 transition"
                  >
                    +
                  </button>
                </div>

                {/* Remove */}
                <button
                  onClick={() => handleRemove(item._id)}
                  className="text-red-500 hover:text-red-700 text-sm"
                >
                  Remove
                </button>
              </div>

              {/* Subtotal */}
              <p className="text-right font-semibold mt-3">
                Subtotal: ${(item.price * item.stock).toFixed(2)}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Total & Checkout */}
      {cartItem.length > 0 && (
        <div className="mt-8 bg-gray-100 p-6 rounded-2xl shadow-inner">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold">Total</h2>
            <p className="text-xl font-semibold text-blue-600">
              ${CalculateTotal().toFixed(2)}
            </p>
          </div>
          <button
            onClick={handleProceed}
            className="w-full bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700 transition"
          >
            Proceed to Checkout
          </button>
        </div>
      )}
    </div>
  );
};


