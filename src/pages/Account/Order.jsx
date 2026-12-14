import React, { useEffect, useState } from "react";
import axios from "axios";
import { FiSearch, FiShoppingBag } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

export default function Orders() {
    const navigate = useNavigate();

    const [orders, setOrders] = useState([]);
    const [search, setSearch] = useState("");

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        try {
            const response = await axios.get(
                "http://127.0.0.1:8000/api/ordersApi"
            );

            if (response.data.success) {
                setOrders(response.data.data);
            }
        } catch (error) {
            console.error("Orders API Error:", error);
        }
    };

    const filteredOrders = orders.filter((item) =>
        item.productTitle.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <section className="min-h-screen bg-black py-8 px-4">
            <div className="max-w-7xl mx-auto">

                {/* Breadcrumb */}
                <div className="text-sm text-gray-500 mb-5">
                    Home / My Account / Orders
                </div>

                <div className="grid lg:grid-cols-[280px_1fr] gap-6">

                    {/* Sidebar */}
                    <div className="bg-[#0B1120] border border-emerald-500/20 rounded-2xl p-6 h-fit">

                        <h2 className="text-2xl font-bold text-white mb-6">
                            Filters
                        </h2>

                        <div className="space-y-6">

                            {/* Order Status */}
                            <div>
                                <h3 className="text-emerald-400 font-semibold mb-3">
                                    ORDER STATUS
                                </h3>

                                <div className="space-y-3 text-gray-300">
                                    <label className="flex items-center gap-2">
                                        <input
                                            type="checkbox"
                                            className="accent-emerald-500"
                                        />
                                        On the way
                                    </label>

                                    <label className="flex items-center gap-2">
                                        <input
                                            type="checkbox"
                                            className="accent-emerald-500"
                                        />
                                        Delivered
                                    </label>

                                    <label className="flex items-center gap-2">
                                        <input
                                            type="checkbox"
                                            className="accent-emerald-500"
                                        />
                                        Cancelled
                                    </label>

                                    <label className="flex items-center gap-2">
                                        <input
                                            type="checkbox"
                                            className="accent-emerald-500"
                                        />
                                        Returned
                                    </label>
                                </div>
                            </div>

                            {/* Order Time */}
                            <div className="border-t border-emerald-500/10 pt-6">
                                <h3 className="text-emerald-400 font-semibold mb-3">
                                    ORDER TIME
                                </h3>

                                <div className="space-y-3 text-gray-300">

                                    <label className="flex items-center gap-2">
                                        <input
                                            type="checkbox"
                                            className="accent-emerald-500"
                                        />
                                        Last 30 days
                                    </label>

                                    <label className="flex items-center gap-2">
                                        <input
                                            type="checkbox"
                                            className="accent-emerald-500"
                                        />
                                        2026
                                    </label>

                                    <label className="flex items-center gap-2">
                                        <input
                                            type="checkbox"
                                            className="accent-emerald-500"
                                        />
                                        2025
                                    </label>

                                    <label className="flex items-center gap-2">
                                        <input
                                            type="checkbox"
                                            className="accent-emerald-500"
                                        />
                                        Older
                                    </label>

                                </div>
                            </div>

                        </div>
                    </div>

                    {/* Orders Section */}
                    <div className="bg-[#0B1120] border border-emerald-500/20 rounded-2xl p-6">

                        {/* Search */}
                        <div className="flex flex-col sm:flex-row gap-3 mb-6">

                            <div className="flex-1 relative">

                                <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 text-lg" />

                                <input
                                    type="text"
                                    placeholder="Search your orders here"
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    className="w-full bg-[#111827] border border-emerald-500/20 rounded-xl pl-12 pr-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                                />

                            </div>

                            <button className="px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-semibold flex items-center justify-center gap-2 transition">
                                <FiSearch />
                                Search Orders
                            </button>

                        </div>

                        {/* Empty Orders */}
                        {filteredOrders.length === 0 ? (
                            <div className="h-[60vh] flex flex-col items-center justify-center text-center">

                                <div className="w-28 h-28 rounded-full bg-[#111827] border border-emerald-500/20 flex items-center justify-center">
                                    <FiShoppingBag className="text-emerald-400 text-5xl" />
                                </div>

                                <h2 className="mt-8 text-3xl font-bold text-white">
                                    You have no orders
                                </h2>

                                <p className="text-gray-500 mt-2">
                                    Start shopping and your orders will appear here.
                                </p>

                                <button
                                    onClick={() => navigate("/home")}
                                    className="mt-8 px-8 py-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-bold transition"
                                >
                                    Start Shopping
                                </button>

                            </div>
                        ) : (
                            <div className="space-y-5">

                                {filteredOrders.map((item) => (
                                    <div
                                        key={item.id}
                                        className="flex flex-col sm:flex-row gap-5 p-5 rounded-2xl bg-[#111827] border border-emerald-500/10 hover:border-emerald-500/40 transition"
                                    >

                                        {/* Product Image */}
                                        <div className="w-full sm:w-36 h-36 bg-black rounded-xl overflow-hidden border border-emerald-500/20 flex items-center justify-center shrink-0">

                                            <img
                                                src={item.productImage}
                                                alt={item.productTitle}
                                                className="w-full h-full object-contain"
                                            />

                                        </div>

                                        {/* Product Details */}
                                        <div className="flex-1">

                                            <h3 className="text-white text-xl font-semibold line-clamp-2 hover:text-emerald-400 transition cursor-pointer">
                                                {item.productTitle}
                                            </h3>

                                            <p className="text-gray-400 text-sm mt-2 line-clamp-2">
                                                {item.productDescription}
                                            </p>

                                            <div className="flex items-center gap-2 mt-3 text-yellow-400 font-semibold">
                                                ⭐ {item.productRating ?? 5.0}
                                            </div>

                                            <div className="flex items-center flex-wrap gap-3 mt-4">

                                                <span className="text-3xl font-bold text-white">
                                                    ₹{Number(item.productPrice).toLocaleString("en-IN")}
                                                </span>

                                                {item.productOldPrice && (
                                                    <span className="text-gray-500 line-through">
                                                        ₹
                                                        {Number(item.productOldPrice).toLocaleString(
                                                            "en-IN"
                                                        )}
                                                    </span>
                                                )}

                                                {item.productDiscount && (
                                                    <span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-sm font-semibold">
                                                        {item.productDiscount}% OFF
                                                    </span>
                                                )}

                                            </div>

                                            <div className="mt-4 flex items-center justify-between flex-wrap gap-3">

                                                <span className="text-sm text-gray-500">
                                                    Ordered on{" "}
                                                    {new Date(item.created_at).toLocaleDateString()}
                                                </span>

                                                <span className="px-3 py-1 rounded-full bg-yellow-500/10 border border-yellow-500/30 text-yellow-400 text-sm font-semibold">
                                                    On the way
                                                </span>

                                            </div>

                                        </div>

                                    </div>
                                ))}

                            </div>
                        )}

                    </div>
                </div>
            </div>
        </section>
    );
}