import React from "react";
import { FiCheck, FiMapPin, FiTruck, FiTag } from "react-icons/fi";
import { useNavigate} from "react-router-dom";
import { useState } from "react";



export default function Checkout() {


    const [address, setAddress] = useState({
        fullName: "",
        phone: "",
        email: "",
        pincode: "",
        city: "",
        state: "",
        country: "India",
        fullAddress: "",
    });


    const navigate = useNavigate();


    const handleSaveAddress = () => {

        if (
            !address.fullName ||
            !address.phone ||
            !address.email ||
            !address.city ||
            !address.state ||
            !address.pincode ||
            !address.fullAddress
        ) {
            alert("Please fill all required fields.");
            return;
        }

        localStorage.setItem(
            "jumAddress",
            JSON.stringify(address)
        );

        alert("✅ Address Saved Successfully");
    };


    return (
        <section className="max-w-7xl">

            {/* Main Card */}

            <div className="min-h-screen bg-black py-10 px-4">

                <div className="max-w-6xl mx-auto">

                    {/* Progress */}

                    <div className="bg-zinc-900 rounded-2xl border border-emerald-500/20 p-8">

                        <div className="flex items-center justify-center">

                            {/* Step 1 */}

                            <div className="flex flex-col items-center">

                                <div className="w-12 h-12 rounded-full bg-emerald-500 flex items-center justify-center">

                                    <FiCheck className="text-black text-2xl" />

                                </div>

                                <span className="mt-3 text-emerald-400 font-semibold">

                                    Address

                                </span>

                            </div>

                            <div className="w-40 h-1 bg-emerald-500"></div>

                            {/* Step 2 */}

                            <div className="flex flex-col items-center">

                                <div className="w-12 h-12 rounded-full bg-emerald-500 flex items-center justify-center">

                                    <span className="text-black font-bold">
                                        2
                                    </span>

                                </div>

                                <span className="mt-3 text-white font-semibold">

                                    Order Summary

                                </span>

                            </div>

                            <div className="w-40 h-1 bg-zinc-700"></div>

                            {/* Step 3 */}

                            <div className="flex flex-col items-center">

                                <div className="w-12 h-12 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center">

                                    <span className="text-white font-bold">
                                        3
                                    </span>

                                </div>

                                <span className="mt-3 text-gray-500">

                                    Payment

                                </span>

                            </div>

                        </div>

                    </div>

                    {/* Address Card */}

                    <div className="mt-10 bg-zinc-900 rounded-3xl border border-emerald-500/20 shadow-[0_0_30px_rgba(16,185,129,.15)]">

                        <div className="border-b border-zinc-800 p-6">

                            <h2 className="text-2xl font-bold text-white flex items-center gap-3">

                                <FiMapPin className="text-emerald-400" />

                                Delivery Address

                            </h2>

                        </div>

                        <div className="p-8 grid md:grid-cols-2 gap-6">

                            <input
                                type="text"
                                placeholder="Full Name"
                                value={address.fullName}
                                onChange={(e) =>
                                    setAddress({
                                        ...address,
                                        fullName: e.target.value,
                                    })
                                }
                                className="h-12 rounded-xl bg-black border border-zinc-700 px-4 text-white focus:border-emerald-500 outline-none"
                            />

                            <input
                                type="text"
                                placeholder="Phone Number"
                                value={address.phone}
                                onChange={(e) =>
                                    setAddress({
                                        ...address,
                                        phone: e.target.value,
                                    })
                                }
                                className="h-12 rounded-xl bg-black border border-zinc-700 px-4 text-white focus:border-emerald-500 outline-none"
                            />

                            <input
                                type="text"
                                placeholder="Email"
                                value={address.email}
                                onChange={(e) =>
                                    setAddress({
                                        ...address,
                                        email: e.target.value,
                                    })
                                }
                                className="h-12 rounded-xl bg-black border border-zinc-700 px-4 text-white focus:border-emerald-500 outline-none"
                            />

                            <input
                                type="text"
                                placeholder="Pin Code"
                                value={address.pincode}
                                onChange={(e) =>
                                    setAddress({
                                        ...address,
                                        pincode: e.target.value,
                                    })
                                }
                                className="h-12 rounded-xl bg-black border border-zinc-700 px-4 text-white focus:border-emerald-500 outline-none"
                            />

                            <input
                                type="text"
                                placeholder="City"
                                value={address.city}
                                onChange={(e) =>
                                    setAddress({
                                        ...address,
                                        city: e.target.value,
                                    })
                                }
                                className="h-12 rounded-xl bg-black border border-zinc-700 px-4 text-white focus:border-emerald-500 outline-none"
                            />

                            <input
                                type="text"
                                placeholder="State"
                                value={address.state}
                                onChange={(e) =>
                                    setAddress({
                                        ...address,
                                        state: e.target.value,
                                    })
                                }
                                className="h-12 rounded-xl bg-black border border-zinc-700 px-4 text-white focus:border-emerald-500 outline-none"
                            />

                            <textarea
                                rows={5}
                                placeholder="Full Address"
                                value={address.fullAddress}
                                onChange={(e) =>
                                    setAddress({
                                        ...address,
                                        fullAddress: e.target.value,
                                    })
                                }
                                className="md:col-span-2 rounded-xl
                                bg-black border border-zinc-700
                                p-4 text-white
                                resize-none
                                focus:border-emerald-500
                                focus:ring-2
                                focus:ring-emerald-500/30
                                outline-none
                                transition-all duration-300"
                            />

                            <input
                                type="text"
                                placeholder="Country"
                                defaultValue="India"
                                onChange={(e) =>
                                    setAddress({
                                        ...address,
                                        Country: e.target.value,
                                    })
                                }
                                className="h-12 rounded-xl bg-black border border-zinc-700 px-4 text-white focus:border-emerald-500 outline-none"
                            />

                        </div>

                        {/* Bottom Buttons */}

                        <div className="border-t border-zinc-800 p-6 flex justify-between">

                            <button
                                onClick={handleSaveAddress}
                                className="px-8 py-3 rounded-xl
                                bg-emerald-500
                                text-black
                                font-bold
                                hover:bg-emerald-400
                                transition-all duration-300"
                            >
                                Save Address
                            </button>



                        </div>

                    </div>

                </div>

            </div>











            <div className="min-h-screen bg-black py-10 px-4">

                <div className="max-w-6xl mx-auto">



                    {/* Product */}

                    <div className="mt-8 bg-zinc-900 rounded-3xl border border-emerald-500/20">

                        <div className="p-6 border-b border-zinc-800">

                            <h2 className="text-2xl text-white font-bold">

                                Order Summary

                            </h2>

                        </div>

                        <div className="p-8 flex flex-col md:flex-row gap-8">

                            <img
                                src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
                                className="w-48 h-48 rounded-2xl object-cover"
                                alt=""
                            />

                            <div className="flex-1">

                                <h2 className="text-3xl font-bold text-white">

                                    Nike Air Max

                                </h2>

                                <p className="text-gray-400 mt-3">

                                    Premium Running Shoes

                                </p>

                                <div className="flex items-center gap-4 mt-6">

                                    <span className="text-4xl font-bold text-emerald-400">

                                        ₹4,999

                                    </span>

                                    <span className="text-gray-500 line-through">

                                        ₹8,299

                                    </span>

                                    <span className="bg-green-500/20 text-green-400 px-4 py-1 rounded-full">

                                        40% OFF

                                    </span>

                                </div>

                                <div className="mt-6 flex items-center gap-3 text-emerald-400">

                                    <FiTruck />

                                    Delivery Tomorrow

                                </div>

                                <div className="mt-6">

                                    <label className="text-gray-400">

                                        Quantity

                                    </label>

                                    <select className="mt-2 h-12 w-28 rounded-xl bg-black border border-zinc-700 text-white px-3">

                                        <option>1</option>
                                        <option>2</option>
                                        <option>3</option>

                                    </select>

                                </div>

                            </div>

                        </div>

                    </div>

                    {/* Coupon */}

                    <div className="mt-8 bg-zinc-900 rounded-3xl border border-emerald-500/20 p-6">

                        <div className="flex gap-4">

                            <div className="flex-1 relative">

                                <FiTag className="absolute left-4 top-4 text-emerald-400" />

                                <input
                                    placeholder="Enter Coupon Code"
                                    className="w-full h-12 bg-black border border-zinc-700 rounded-xl pl-12 pr-4 text-white outline-none"
                                />

                            </div>

                            <button className="px-8 rounded-xl bg-emerald-500 text-black font-bold hover:bg-emerald-400">

                                Apply

                            </button>

                        </div>

                    </div>

                    {/* Price Details */}

                    <div className="mt-8 bg-zinc-900 rounded-3xl border border-emerald-500/20">

                        <div className="border-b border-zinc-800 p-6">

                            <h2 className="text-xl font-bold text-white">

                                Price Details

                            </h2>

                        </div>

                        <div className="p-6 space-y-5">

                            <div className="flex justify-between text-gray-300">

                                <span>Subtotal</span>

                                <span>₹4,999</span>

                            </div>

                            <div className="flex justify-between text-gray-300">

                                <span>Shipping</span>

                                <span className="text-green-400">
                                    FREE
                                </span>

                            </div>

                            <div className="flex justify-between text-gray-300">

                                <span>GST</span>

                                <span>₹150</span>

                            </div>

                            <div className="flex justify-between text-green-400">

                                <span>Discount</span>

                                <span>-₹500</span>

                            </div>

                            <hr className="border-zinc-700" />

                            <div className="flex justify-between text-3xl font-bold">

                                <span className="text-white">

                                    Grand Total

                                </span>

                                <span className="text-emerald-400">

                                    ₹4,649

                                </span>

                            </div>

                            <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-xl p-4 text-center text-emerald-400">

                                🎉 Congratulations! You saved ₹3,650 on this order.

                            </div>

                        </div>

                    </div>

                    {/* Continue */}

                    <div className="mt-8 flex justify-end">

                        <button
                            onClick={() => navigate("/paymentmethod")}
                            className="px-12 py-4 rounded-xl bg-emerald-500 text-black font-bold text-lg hover:bg-emerald-400 transition hover:scale-105"
                        >

                            Continue To Payment →

                        </button>

                    </div>

                </div>

            </div>






        </section>
    );
}