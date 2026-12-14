import React from "react";
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube, FaCcVisa, FaCcMastercard, FaCcPaypal, FaPhoneAlt, FaMapMarkerAlt, FaEnvelope } from "react-icons/fa";
import { SiAmericanexpress } from "react-icons/si";


export default function Footer() {

    return (
        <footer className="relative bg-gradient-to-b from-[#0b0b0b] via-[#050505] to-black border-t border-emerald-500/20 overflow-hidden">

            {/* Background Glow */}
            <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full bg-emerald-500/10 blur-[150px]" />

            <div className="relative">

                {/* Main Footer */}

                <section className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-14">

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

                        {/* Brand */}

                        <div>

                            <h1 className="text-3xl font-bold text-emerald-400">
                                JUM
                            </h1>

                            <p className="mt-5 text-gray-400 leading-7">
                                Discover premium products with secure payments, lightning-fast
                                delivery, and exceptional customer service.
                            </p>

                            <div className="flex gap-3 mt-8">

                                {[FaFacebookF, FaInstagram, FaTwitter, FaYoutube].map(
                                    (Icon, index) => (
                                        <a
                                            key={index}
                                            href="#"
                                            className="w-11 h-11 rounded-full bg-white/5 border border-white/10 hover:bg-emerald-500 hover:text-black transition-all duration-300 flex items-center justify-center hover:-translate-y-1"
                                        >
                                            <Icon />
                                        </a>
                                    )
                                )}

                            </div>

                        </div>

                        {/* Shop */}

                        <div>

                            <h3 className="text-xl font-semibold text-white mb-6">
                                Shop
                            </h3>

                            <ul className="space-y-3">

                                {[
                                    "New Arrivals",
                                    "Best Sellers",
                                    "Featured",
                                    "Sale",
                                    "Gift Cards",
                                ].map((item) => (
                                    <li key={item}>
                                        <a
                                            href="#"
                                            className="text-gray-400 hover:text-emerald-400 transition"
                                        >
                                            {item}
                                        </a>
                                    </li>
                                ))}

                            </ul>

                        </div>

                        {/* Customer */}

                        <div>

                            <h3 className="text-xl font-semibold text-white mb-6">
                                Customer
                            </h3>

                            <ul className="space-y-3">

                                {[
                                    "My Account",
                                    "Orders",
                                    "Wishlist",
                                    "Returns",
                                    "Privacy Policy",
                                ].map((item) => (
                                    <li key={item}>
                                        <a
                                            href="#"
                                            className="text-gray-400 hover:text-emerald-400 transition"
                                        >
                                            {item}
                                        </a>
                                    </li>
                                ))}

                            </ul>

                        </div>

                        {/* Contact */}

                        <div>

                            <h3 className="text-xl font-semibold text-white mb-6">
                                Contact
                            </h3>

                            <div className="space-y-5 text-gray-400">

                                <div className="flex items-start gap-3">
                                    <FaMapMarkerAlt className="text-emerald-400 mt-1" />
                                    <span>Kolkata, West Bengal, India</span>
                                </div>

                                <div className="flex items-center gap-3">
                                    <FaPhoneAlt className="text-emerald-400" />
                                    <span>+91 98765 43210</span>
                                </div>

                                <div className="flex items-center gap-3">
                                    <FaEnvelope className="text-emerald-400" />
                                    <span>support@jum.com</span>
                                </div>

                            </div>

                        </div>

                    </div>

                </section>

                {/* Bottom */}

                <section className="border-t border-white/10">

                    <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-6 flex flex-col md:flex-row justify-between items-center gap-6">

                        <p className="text-center text-sm text-gray-500">
                            © {2026} JUM. All rights reserved.
                        </p>

                        <div className="flex items-center gap-4 text-4xl text-gray-400">

                            <FaCcVisa className="hover:text-white transition" />

                            <FaCcMastercard className="hover:text-white transition" />

                            <FaCcPaypal className="hover:text-white transition" />

                            <SiAmericanexpress className="hover:text-white transition" />

                        </div>

                    </div>

                </section>

            </div>

        </footer>
    );
};
