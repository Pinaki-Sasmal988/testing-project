import React from "react";
import { useNavigate } from "react-router-dom";





export default function RelatedProduct() {

    const relatedProducts = products.filter(
        (item) =>
            item.category === product.category &&
            item.id !== product.id
    );

    const navigate = useNavigate();
    return (
        <div className="mt-24">
            {/* ================= Related Products ================= */}



            <div className="flex items-center justify-between mb-10">

                <div>

                    <h2 className="text-4xl font-bold text-white">
                        Related Products
                    </h2>

                    <p className="text-gray-400 mt-2">
                        You may also like these products
                    </p>

                </div>

            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

                {relatedProducts.map((item) => (

                    <div
                        key={item.id}
                        onClick={() => navigate(`/product/${item.id}`)}
                        className="group cursor-pointer overflow-hidden rounded-3xl bg-zinc-900 border border-zinc-700 hover:border-emerald-500 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_25px_60px_rgba(16,185,129,.25)]"
                    >

                        {/* Image */}

                        <div className="overflow-hidden bg-white">

                            <img
                                src={item.image}
                                alt={item.title}
                                className="w-full h-56 object-cover group-hover:scale-110 transition duration-700"
                            />

                        </div>

                        {/* Content */}

                        <div className="p-4">

                            <h3 className="text-white text-lg font-bold">
                                {item.title}
                            </h3>

                            {/* Rating */}

                            <div className="mt-3">

                                <span className="bg-emerald-600 text-white text-sm px-3 py-1 rounded-lg">

                                    ⭐ {item.rating}

                                </span>

                            </div>

                            {/* Price */}

                            <div className="flex items-center gap-3 mt-4">

                                <span className="text-2xl font-bold text-white">

                                    {item.price}

                                </span>

                                <span className="text-gray-500 line-through">

                                    {item.oldPrice}

                                </span>

                            </div>

                            {/* Discount */}

                            <div className="mt-4">

                                <span className="inline-block bg-emerald-500/20 text-emerald-400 px-4 py-2 rounded-full font-bold">

                                    {item.discount}

                                </span>

                            </div>

                        </div>

                    </div>

                ))}

            </div>


        </div>
    );

}