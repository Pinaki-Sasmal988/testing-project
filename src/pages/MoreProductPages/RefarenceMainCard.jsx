import React from "react";
import { useState, useEffect } from "react";
import { useParams, useNavigate } from 'react-router-dom';

import axios from 'axios';

export default function RefarenceMainCard() {

    const [items, setItems] = useState([]);

    const { productId } = useParams();
    const navigate = useNavigate();

    useEffect(() => {

        fetchItems();

    }, []);

    const fetchItems = async () => {

        try {

            const response = await axios.get(
                `http://127.0.0.1:8000/api/productItemsApi/${productId}`
            );

            if (response.data.success) {

                setItems(response.data.data);

            }

        } catch (error) {

            console.error('Product Items API Error:', error);

        }

    };


    return (
        <section className="min-h-screen bg-black py-10">

            <div className="max-w-7xl mx-auto px-4">

                {/* Heading */}

                <div className="mb-10">

                    <h2 className="text-4xl font-bold text-white">
                        Similer Product's
                    </h2>

                    <p className="text-gray-400 mt-2">
                        Discover our premium shoe collection.
                    </p>

                </div>

                {/* ProductItems */}

                <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">

                    {items.map((item) => (

                        <div
                            key={item.id}
                            onClick={() => navigate(`/item/${item.id}`)}
                            className="group cursor-pointer overflow-hidden rounded-3xl
        bg-[#0B0F14] border border-white/10
        hover:border-emerald-500/60
        transition-all duration-500
        hover:-translate-y-2
        hover:shadow-[0_20px_50px_rgba(16,185,129,.25)]"
                        >

                            {/* Image Container */}
                            <div className="relative overflow-hidden rounded-2xl bg-[#111827] m-3">

                                

                                <img
                                    src={item.productItemImages?.[0]}
                                    alt={item.title}
                                    className="w-full h-52 object-cover
                transition-transform duration-700
                group-hover:scale-110"
                                />

                                {/* Gradient Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t
                from-black/40 via-transparent to-transparent">
                                </div>

                            </div>

                            {/* Content */}
                            <div className="px-4 pb-4">

                                <h3 className="text-white text-lg font-bold leading-tight
                line-clamp-2 group-hover:text-emerald-400 transition-colors">

                                    {item.title}

                                </h3>

                                <p className="text-gray-400 text-sm mt-2 line-clamp-2">

                                    {item.description}

                                </p>

                                {/* Price */}
                                <div className="flex items-end gap-2 mt-3 flex-wrap">

                                    <span className="text-2xl font-extrabold text-white tracking-tight">

                                        ₹{Number(item.price).toLocaleString("en-IN")}

                                    </span>

                                    {item.oldPrice && (
                                        <span className="text-sm text-gray-500 line-through">

                                            ₹{Number(item.oldPrice).toLocaleString("en-IN")}

                                        </span>
                                    )}

                                </div>

                                {/* Bottom Row */}
                                <div className="flex items-center justify-between mt-4">

                                    <span className="inline-flex items-center gap-1
                    bg-emerald-500/10 border border-emerald-500/30
                    text-emerald-400 text-xs font-semibold
                    px-3 py-1 rounded-full">

                                        {item.discount}% OFF

                                    </span>

                                    <span className="inline-flex items-center gap-1
                    bg-yellow-400 text-black text-sm font-bold
                    px-3 py-1 rounded-full shadow-lg">

                                        ⭐ {item.rating ?? 5.0}

                                    </span>

                                </div>

                            </div>

                        </div>

                    ))}

                </div>

            </div>

        </section>
    );

}