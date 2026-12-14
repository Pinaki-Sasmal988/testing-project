import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { useEffect, useState } from "react";
import axios from "axios";



import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";








export default function MainBanner() {




    const [banners, setBanners] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchBanners();
    }, []);

    const fetchBanners = async () => {

        try {

            const response = await axios.get(
                "http://127.0.0.1:8000/api/bannerApi"
            );

            if (response.data.success) {
                setBanners(response.data.data);
            }

        } catch (error) {

            console.error("Banner API Error:", error);

        } finally {

            setLoading(false);

        }
    };

    if (loading) {

        return (
            <div className="h-[450px] flex items-center justify-center">
                <h2 className="text-2xl font-bold text-emerald-500">
                    Loading Banners...
                </h2>
            </div>
        );

    }



    return (
        <div>

            <section className="w-full bg-black py-4">
                <div className="max-w-5xl mx-auto h-[500px] px-4">

                    <Swiper
                        modules={[Autoplay, Navigation, Pagination]}
                        autoplay={{
                            delay: 3500,
                            disableOnInteraction: false,
                        }}
                        loop={true}
                        navigation
                        pagination={{ clickable: true }}
                        className="rounded-3xl overflow-hidden shadow-2xl"
                    >
                        {banners.map((banner) => (
                            <SwiperSlide key={banner.id}>

                                <div className="relative h-[200px] sm:h-[400px] lg:h-[550px]">

                                    <img
                                        src={banner.bannerImage}
                                        alt={banner.bannerTitle}
                                        className="w-full h-full object-cover"
                                    />

                                    <div className="absolute inset-0 bg-black/50 flex items-center">

                                        <div className="px-8 md:px-16 max-w-xl">

                                            <h1 className="text-4xl md:text-6xl font-bold text-white">
                                                {banner.bannerTitle}
                                            </h1>

                                            <p className="mt-5 text-lg text-gray-200">
                                                {banner.bannerSubtitle}
                                            </p>

                                            <button className="group relative overflow-hidden mt-8 px-8 py-3 rounded-full bg-emerald-500 font-semibold text-black hover:scale-105 transition-all duration-300">

                                                <span className="absolute left-1/2 bottom-0 w-0 h-0 bg-white rounded-full -translate-x-1/2 group-hover:w-[150%] group-hover:h-[150%] transition-all duration-1000 ease-out"></span>

                                                <span className="relative z-10">
                                                    Shop Now
                                                </span>

                                            </button>

                                        </div>

                                    </div>

                                </div>

                            </SwiperSlide>
                        ))}
                    </Swiper>

                </div>
            </section>

        </div>

    );

}