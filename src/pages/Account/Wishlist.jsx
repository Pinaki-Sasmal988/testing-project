import React, { useEffect, useState } from 'react';
import axios from 'axios';
import {
    FiHeart,
    FiShoppingCart,
    FiTrash2,
    FiEye,
} from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';

export default function Wishlist() {

    const navigate = useNavigate();

    const [wishlist, setWishlist] = useState([]);

    useEffect(() => {

        fetchWishlist();

    }, []);

    const fetchWishlist = async () => {

        try {

            const response = await axios.get(
                'http://127.0.0.1:8000/api/productItemsApi/${id}'
            );

            if (response.data.success) {

                setWishlist(response.data.data);

            }

        } catch (error) {

            console.error('Wishlist API Error:', error);

        }

    };

    return (

        <section className='min-h-screen '>

            <div className='max-w-5xl mx-auto bg-zinc-900 border border-emerald-500/20 rounded-2xl overflow-hidden shadow-[0_0_40px_rgba(16,185,129,.08)]'>

                {/* Header */}

                <div className='flex items-center justify-between px-6 py-5 border-b border-zinc-800'>

                    <div className='flex items-center gap-3'>

                        <div className='w-12 h-12 rounded-full bg-emerald-500 flex items-center justify-center'>

                            <FiHeart className='text-black text-2xl' />

                        </div>

                        <div>

                            <h1 className='text-2xl font-bold text-white'>
                                My Wishlist ({wishlist.length})
                            </h1>

                            <p className='text-sm text-gray-400'>
                                Saved products for later
                            </p>

                        </div>

                    </div>

                </div>

                {wishlist.length === 0 ? (

                    <div className='h-[55vh] flex flex-col items-center justify-center text-center p-6'>

                        <FiHeart className='text-7xl text-zinc-700' />

                        <h2 className='mt-6 text-2xl font-bold text-white'>
                            Your Wishlist is Empty
                        </h2>

                        <p className='text-gray-400 mt-2'>
                            Save your favourite products here.
                        </p>

                        <button
                            onClick={() => navigate('/home')}
                            className='mt-6 px-6 py-3 rounded-xl bg-emerald-500 text-black font-bold hover:bg-emerald-400 transition'
                        >
                            Continue Shopping
                        </button>

                    </div>

                ) : (

                    <div>

                        {wishlist.map((item) => (

                            <div
                                key={item.id}
                                className='flex gap-5 p-5 border-b border-zinc-800 hover:bg-zinc-800/60 transition-all duration-300'
                            >

                                {/* Image */}

                                <div className='w-28 h-28 flex items-center justify-center bg-white rounded-lg overflow-hidden shrink-0 border border-zinc-700'>

                                    <img
                                        src={item.productImage}
                                        alt={item.productTitle}
                                        className='w-full h-full object-contain transition-transform duration-300 hover:scale-105'
                                    />

                                </div>

                                {/* Details */}

                                <div className='flex-1 min-w-0'>

                                    <h2 className='text-lg font-semibold text-white leading-6 hover:text-emerald-400 cursor-pointer transition-colors'>
                                        {item.productTitle}
                                    </h2>

                                    {/* Assured Badge */}

                                    <div className='flex items-center gap-3 mt-2 flex-wrap'>

                                        <span className='inline-flex items-center gap-1 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-sm font-semibold text-blue-300'>
                                            ⭐ Assured
                                        </span>

                                        <span className='text-sm text-gray-400'>
                                            {item.productRating ?? 5.0} Rating
                                        </span>

                                    </div>

                                    {/* Price */}

                                    <div className='flex items-center flex-wrap gap-3 mt-3'>

                                        <span className='text-3xl font-bold text-white'>
                                            ₹{Number(item.productPrice).toLocaleString('en-IN')}
                                        </span>

                                        {item.productOldPrice && (

                                            <span className='text-lg text-gray-500 line-through'>
                                                ₹{Number(item.productOldPrice).toLocaleString('en-IN')}
                                            </span>

                                        )}

                                        {item.productDiscount && (

                                            <span className='rounded-full bg-emerald-500/10 px-3 py-1 text-sm font-semibold text-emerald-400 border border-emerald-500/20'>
                                                {item.productDiscount}% off
                                            </span>

                                        )}

                                    </div>

                                    {/* Stock */}

                                    <div className='mt-2'>

                                        {item.stock === false ? (

                                            <p className='text-red-400 text-sm font-medium'>
                                                Currently unavailable
                                            </p>

                                        ) : (

                                            <p className='text-emerald-400 text-sm font-medium'>
                                                ● In stock
                                            </p>

                                        )}

                                    </div>

                                    {/* Actions */}

                                    <div className='flex flex-wrap items-center gap-3 mt-5'>

                                        <button className='group relative overflow-hidden flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-500 text-black font-bold hover:scale-105 transition-all duration-300'>

                                            <span className='absolute inset-0 bg-white translate-x-full group-hover:translate-x-0 transition-transform duration-500' />

                                            <span className='relative z-10 flex items-center gap-2'>

                                                <FiShoppingCart />

                                                Add to Cart

                                            </span>

                                        </button>

                                        <button className='flex items-center gap-2 px-5 py-3 rounded-xl border border-emerald-500 text-emerald-400 hover:bg-emerald-500 hover:text-black transition-all duration-300'>

                                            <FiEye />

                                            View

                                        </button>

                                        <button className='flex items-center gap-2 px-5 py-3 rounded-xl border border-red-500/30 text-red-400 hover:bg-red-500 hover:text-white transition-all duration-300'>

                                            <FiTrash2 />

                                            Remove

                                        </button>

                                    </div>

                                </div>

                            </div>

                        ))}

                    </div>

                )}

            </div>

        </section>

    );


}
