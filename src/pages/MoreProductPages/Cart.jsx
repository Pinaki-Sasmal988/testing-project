import React from "react";
import { useCart } from "../Context/CartContext";


export default function Cart() {

    const { cartItems, removeFromCart, updateQuantity, } = useCart();

    return (

        <section className="min-h-screen bg-black text-white py-16">

            <div className="max-w-7xl mx-auto px-5">

                <h1 className="text-4xl font-bold mb-10">
                    Shopping Cart
                </h1>

                {
                    cartItems.length === 0 ? (

                        <div className="flex justify-center items-center h-[60vh]">
                            <h2 className="text-3xl text-gray-400">
                                Your Cart is Empty 😔
                            </h2>
                        </div>

                    ) : (

                        cartItems.map((item) => (

                            <div
                                key={item.id}
                                className="flex flex-col md:flex-row justify-between items-center
        bg-zinc-900 border border-zinc-800 hover:border-emerald-500
        rounded-3xl p-6 mb-6 transition-all duration-300
        shadow-lg hover:shadow-[0_0_25px_rgba(16,185,129,.2)]"
                            >

                                {/* Left Side */}

                                <div className="flex gap-6 items-center">

                                    <img
                                        src={item.image}
                                        alt={item.title}
                                        className="w-40 h-40 rounded-2xl object-cover bg-white p-2"
                                    />

                                    <div>

                                        <h2 className="text-2xl font-bold text-white">
                                            {item.title}
                                        </h2>

                                        {/* Rating */}

                                        <div className="flex items-center gap-2 mt-3">

                                            <span className="bg-emerald-500 text-black px-2 py-1 rounded-lg text-sm font-bold">
                                                ⭐ {item.rating}
                                            </span>



                                        </div>

                                        {/* Price */}

                                        <div className="flex items-center gap-4 mt-5">

                                            <h3 className="text-3xl font-bold text-white">
                                                {item.price}
                                            </h3>

                                            <span className="text-gray-500 line-through text-lg">
                                                {item.oldPrice}
                                            </span>

                                            <span className="bg-emerald-500 text-black px-3 py-1 rounded-full text-sm font-bold">
                                                {item.discount}
                                            </span>

                                        </div>

                                        {/* Delivery */}

                                        <p className="mt-4 text-emerald-400 font-semibold">
                                            🚚 Delivery by Tomorrow
                                        </p>

                                        {/* Quantity */}

                                        <div className="mt-4 flex items-center gap-3">

                                            <span className="text-gray-300 font-medium">
                                                Quantity:
                                            </span>

                                            <select
                                                value={item.quantity}
                                                onChange={(e) =>
                                                    updateQuantity(item.id, Number(e.target.value))
                                                }
                                                className="bg-zinc-800 border border-emerald-500 text-white rounded-lg px-4 py-2 outline-none focus:border-emerald-400 transition"
                                            >
                                                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((qty) => (
                                                    <option key={qty} value={qty}>
                                                        {qty}
                                                    </option>
                                                ))}
                                            </select>

                                        </div>

                                    </div>

                                </div>

                                {/* Right Side */}

                                <div className="mt-6 md:mt-0">

                                    <button
                                        onClick={() => removeFromCart(item.id)}
                                        className="bg-red-500 hover:bg-red-600 px-8 py-3 rounded-xl
                                                    font-bold transition duration-300"
                                    >
                                        Remove
                                    </button>

                                </div>

                            </div>

                        ))

                    )
                }

            </div>

        </section>

    );

}