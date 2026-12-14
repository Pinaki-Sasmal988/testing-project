import React from "react";
import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

import { useCart } from "../Context/CartContext";

import { API_URL } from "../../config/api";

export default function ProductDetails() {
  const { id } = useParams();

  const navigate = useNavigate();

  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);

  const [quantity, setQuantity] = useState(1);

  const [selectedImage, setSelectedImage] = useState("");

  const [relatedProducts, setRelatedProducts] = useState([]);

  const [showGallery, setShowGallery] = useState(false);
  const [galleryIndex, setGalleryIndex] = useState(0);

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      const response = await axios.get(
        `http://127.0.0.1:8000/api/singleProductItemApi/${id}`,
      );

      if (response.data.success) {
        // API single object return করছে
        const item = response.data.data;

        // console.log(item);

        setProduct(item);

        setSelectedImage(item.productItemImages?.[0] || "");

        // Related products চাইলে পরে আলাদা API call করবে
        setRelatedProducts([]);
      }
    } catch (error) {
      console.error("Product Details API Error:", error);
    }
  };

  const nextImage = () => {
    setGalleryIndex((prev) =>
      prev === product.productItemImages.length - 1 ? 0 : prev + 1,
    );
  };

  const prevImage = () => {
    setGalleryIndex((prev) =>
      prev === 0 ? product.productItemImages.length - 1 : prev - 1,
    );
  };

  // const handleAddToCart = () => {

  //     if (!product) return;

  //     addToCart(product, quantity);

  //     toast.custom((t) => (

  //         <div
  //             className={`${t.visible ? 'animate-enter' : 'animate-leave'}
  //             bg-zinc-900 border border-emerald-500 rounded-xl shadow-lg p-4 flex items-center justify-between gap-4 w-[360px]`}
  //         >

  //             <div>

  //                 <p className='text-white font-semibold'>
  //                     🛒 Product added to cart
  //                 </p>

  //                 <p className='text-gray-400 text-sm'>
  //                     {product.title}
  //                 </p>

  //             </div>

  //             <button
  //                 onClick={() => {

  //                     toast.dismiss(t.id);

  //                     navigate('/cart');

  //                 }}
  //                 className='bg-emerald-500 hover:bg-emerald-400 text-black font-semibold px-4 py-2 rounded-lg transition'
  //             >

  //                 Go To Cart

  //             </button>

  //         </div>

  //     ), {

  //         duration: 4000,

  //         position: 'top-right',

  //     });

  // };

  const addProductToBackendCart = async () => {
    const token = localStorage.getItem("authToken");

    const headers = {
      "Content-Type": "application/json",
    };

    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }

    const response = await axios.post(
      `${API_URL}/cart/add`,

      {
        product_item_id: product.id,

        quantity,
      },

      {
        headers,
      },
    );

    return response.data;
  };

  const handleAddToCart = async () => {
    try {
      await addProductToBackendCart();

      addToCart(product, quantity);

      toast.success("Product added to cart");
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to add product");
    }
  };

  const handleBuyNow = async () => {
    try {
      await addProductToBackendCart();

      addToCart(product, quantity);

      navigate("/checkout");
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Unable to proceed to checkout",
      );
    }
  };

  if (!product) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <p className="text-white text-xl">Loading product...</p>
      </div>
    );
  }

  return (
    <>
      <div className="grid lg:grid-cols-2 gap-8 items-start bg-black">
        {/* ================= LEFT : PRODUCT DETAILS ================= */}

        <div className="order-2 lg:order-1 mt-5 ml-3">
          {/* Category */}

          <p className="text-emerald-400 uppercase tracking-[6px] text-sm font-semibold">
            Premium Collection
          </p>

          {/* Title */}

          <h1 className="mt-3 text-5xl lg:text-6xl font-extrabold text-white leading-tight">
            {product.title}
          </h1>

          {/* Description */}

          <p className="mt-8 text-gray-400 leading-8 text-lg">
            {product.description}
          </p>

          {/* Rating */}

          <div className="flex items-center gap-3 mt-6">
            <div className="flex text-yellow-400 text-2xl">⭐⭐⭐⭐⭐</div>

            <span className="text-gray-300">5.0 Rating</span>
          </div>

          {/* Price */}

          <div className="flex items-center gap-5 mt-8">
            <h2 className="text-5xl font-bold text-white">
              ₹{Number(product.price).toLocaleString("en-IN")}
            </h2>
          </div>

          {/* Discount */}

          <div className="mt-7">
            <span className="bg-emerald-500/20 border border-emerald-500 text-emerald-400 px-5 py-2 rounded-full font-bold">
              {product.discount}% OFF
            </span>
          </div>

          {/* Quantity */}

          <div className="flex items-center gap-4 mt-10">
            <span className="text-white font-semibold">Quantity</span>

            <div className="flex items-center bg-zinc-900 border border-emerald-500 rounded-xl overflow-hidden">
              <button
                onClick={() => quantity > 1 && setQuantity(quantity - 1)}
                className="px-5 py-3 text-white hover:bg-emerald-500 hover:text-black transition duration-300"
              >
                -
              </button>

              <span className="px-6 text-white font-semibold text-lg">
                {quantity}
              </span>

              <button
                onClick={() => quantity < 10 && setQuantity(quantity + 1)}
                className="px-5 py-3 text-white hover:bg-emerald-500 hover:text-black transition duration-300"
              >
                +
              </button>
            </div>
          </div>

          {/* Add To Cart Buttons */}

          <div className="flex flex-wrap gap-5 mt-12">
            <button
              type="button"
              onClick={handleAddToCart}
              className="group relative overflow-hidden rounded-xl bg-emerald-500 px-10 py-4 font-bold text-black transition-all duration-300 hover:scale-105"
            >
              <span className="absolute inset-0 bg-white translate-x-full group-hover:translate-x-0 transition-transform duration-500 pointer-events-none"></span>

              <span className="relative z-10">Add To Cart</span>
            </button>

            <button
              onClick={handleBuyNow}
              className="group relative overflow-hidden rounded-xl
        bg-emerald-500 px-10 py-4
        font-bold text-black
        transition-all duration-300
        hover:scale-105"
            >
              <span
                className="absolute inset-0 bg-white
            translate-x-full
            group-hover:translate-x-0
            transition-transform duration-500"
              ></span>

              <span className="relative z-10">Buy Now</span>
            </button>
          </div>
        </div>

        {/*  ================= RIGHT : IMAGES =================  */}

        <div className="w-full order-1 mt-5">
          {/* Large Image */}

          <div className="rounded-3xl mr-3 bg-gradient-to-br from-zinc-900 to-black border border-emerald-500/30 p-6 shadow-[0_0_60px_rgba(16,185,129,.15)]">
            <img
              src={selectedImage}
              alt={product.title}
              className="w-full h-[330px] object-contain transition duration-700 hover:scale-105"
            />
          </div>

          {/* Small Images */}

          <div className="flex justify-center gap-5 mt-6 flex-wrap">
            {product.productItemImages?.slice(0, 4).map((img, index) => {
              const extraCount = product.productItemImages.length - 4;

              const isLastVisible = index === 3 && extraCount > 0;

              return (
                <button
                  key={index}
                  onClick={() => {
                    setGalleryIndex(index);

                    setSelectedImage(img);

                    setShowGallery(true);
                  }}
                  className={`relative rounded-2xl overflow-hidden border-2 transition-all duration-300
                    ${
                      selectedImage === img
                        ? "border-emerald-500 scale-110 shadow-[0_0_20px_rgba(16,185,129,.5)]"
                        : "border-zinc-700 hover:border-emerald-500 hover:scale-105"
                    }`}
                >
                  <img
                    src={img}
                    alt={`Thumbnail ${index + 1}`}
                    className="w-24 h-24 object-cover"
                  />

                  {isLastVisible && (
                    <div className="absolute inset-0 bg-black/70 flex items-center justify-center">
                      <span className="text-white text-xl font-bold">
                        +{extraCount}
                      </span>
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* ================= FULLSCREEN GALLERY ================= */}

      {showGallery && (
        <div className="fixed inset-0 z-50 bg-black/95 flex flex-col">
          {/* Top Bar */}

          <div className="flex items-center justify-between p-4 border-b border-zinc-800">
            <h2 className="text-white text-lg font-semibold">
              Product Gallery
            </h2>

            <button
              onClick={() => setShowGallery(false)}
              className="w-10 h-10 rounded-full bg-zinc-800 hover:bg-red-500 text-white text-2xl flex items-center justify-center transition"
            >
              ×
            </button>
          </div>

          {/* Main Image */}

          <div className="flex-1 flex items-center justify-center relative px-4">
            {/* Left Arrow */}

            <button
              onClick={prevImage}
              className="absolute left-4 md:left-8 w-12 h-12 rounded-full bg-black/60 hover:bg-emerald-500 text-white hover:text-black text-2xl flex items-center justify-center transition z-10"
            >
              ‹
            </button>

            {/* Current Image */}

            <img
              src={product.productItemImages?.[galleryIndex]}
              alt="Gallery"
              className="max-h-[70vh] max-w-full object-contain rounded-2xl shadow-2xl border border-zinc-700"
            />

            {/* Right Arrow */}

            <button
              onClick={nextImage}
              className="absolute right-4 md:right-8 w-12 h-12 rounded-full bg-black/60 hover:bg-emerald-500 text-white hover:text-black text-2xl flex items-center justify-center transition z-10"
            >
              ›
            </button>
          </div>

          {/* Bottom Thumbnails */}

          <div className="p-4 border-t border-zinc-800 overflow-x-auto">
            <div className="flex gap-3 justify-center min-w-max">
              {product.productItemImages?.map((img, index) => (
                <button
                  key={index}
                  onClick={() => setGalleryIndex(index)}
                  className={`rounded-xl overflow-hidden border-2 transition-all duration-300 ${
                    galleryIndex === index
                      ? "border-emerald-500 scale-105"
                      : "border-zinc-700 hover:border-emerald-500"
                  }`}
                >
                  <img
                    src={img}
                    alt={`Thumb ${index + 1}`}
                    className="w-20 h-20 object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
