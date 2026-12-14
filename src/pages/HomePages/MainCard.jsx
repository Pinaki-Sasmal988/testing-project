import React from "react";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { FiChevronDown } from "react-icons/fi";
import axios from "axios";







export default function MainCard() {

    const navigate = useNavigate();


    const [products, setProducts] = useState([]);

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {

        try {

            const response = await axios.get(
                "http://127.0.0.1:8000/api/productApi"
            );

            if (response.data.success) {
                setProducts(response.data.data);
            }

        } catch (error) {

            console.error(error);

        }

    };






    return (
        <div>

            <section className="bg-black py-16">

                <div className="max-w-7xl mx-auto px-4">

                    {/* Heading */}

                    <div className="mb-10">

                        <h2 className="text-4xl font-bold text-white">
                            Trending Products
                        </h2>

                        <p className="text-gray-400 mt-2">
                            Discover our latest collection
                        </p>

                    </div>

                    {/* Cards */}

                    <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">

                        {products.map((product) => (

                            <div
                                key={product.id}
                                onClick={() => navigate(`/category/${product.id}`)}
                                className="group cursor-pointer ..."
                            >

                                {/* Image */}

                                <div className="overflow-hidden bg-white rounded-2xl">

                                    <img
                                        src={product.productImage}
                                        alt={product.productTitle}
                                        className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-700"
                                    />

                                </div>

                                {/* Content */}

                                <div className="p-4">

                                    <h3 className="text-white font-bold text-xl">
                                        {product.productTitle}
                                    </h3>

                                    <p className="text-gray-400 font-semibold">
                                        {product.productDescription?.length > 40
                                            ? product.productDescription.substring(0, 40) + "..."
                                            : product.productDescription}
                                    </p>


                                    <div className="flex items-center gap-2 mt-2">

                                        <span className="text-2xl font-bold text-white">
                                            {product.productPrice}
                                        </span>

                                        <span className="text-gray-500 line-through text-sm">
                                            {product.productOldPrice}
                                        </span>

                                    </div>




                                    <div className="flex items-center justify-start gap-3 mt-3">

                                        {product.productDiscount > 0 && (
                                            <span
                                                className="inline-flex items-center rounded-full
                                                bg-emerald-500/15 border border-emerald-500/30
                                                px-3 py-1 text-xs font-bold text-emerald-400">

                                                {product.productDiscount}% OFF

                                            </span>
                                        )}

                                        {product.productRating && (
                                            <div
                                                className="flex items-center gap-1
                                                rounded-full bg-yellow-500
                                                px-3 py-1 text-xs font-semibold text-black">

                                                ⭐
                                                <span>{product.productRating}</span>

                                            </div>
                                        )}

                                    </div>


                                </div>
                            </div>

                        ))}

                    </div>

                </div>

            </section>

        </div>


    );
}