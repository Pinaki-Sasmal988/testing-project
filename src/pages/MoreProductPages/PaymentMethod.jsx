import React, { useState } from "react";
import {
    FiCreditCard,
    FiSmartphone,
    FiDollarSign,
    FiCheckCircle,
    FiLock,
    FiShield,
} from "react-icons/fi";

export default function PaymentMethod() {

    const [payment, setPayment] = useState("upi");

    return (

        <section className="min-h-screen bg-black py-10 px-4">

            <div className="max-w-6xl mx-auto">

                {/* Heading */}

                <div className="mb-10">

                    <h1 className="text-4xl font-bold text-white">
                        Payment Method
                    </h1>

                    <p className="text-gray-400 mt-2">
                        Choose your preferred payment option.
                    </p>

                </div>

                <div className="grid lg:grid-cols-3 gap-8">

                    {/* Left */}

                    <div className="lg:col-span-2">

                        <div className="bg-zinc-900 rounded-3xl border border-emerald-500/20 overflow-hidden">

                            <div className="border-b border-zinc-800 p-6">

                                <h2 className="text-2xl font-bold text-white">
                                    Select Payment Method
                                </h2>

                            </div>

                            {/* UPI */}

                            <label className={`flex items-center justify-between p-6 cursor-pointer border-b border-zinc-800 transition ${payment === "upi"
                                ? "bg-emerald-500/10"
                                : ""
                                }`}>

                                <div className="flex items-center gap-5">

                                    <FiSmartphone
                                        className="text-emerald-400 text-3xl"
                                    />

                                    <div>

                                        <h3 className="text-white font-semibold">
                                            UPI
                                        </h3>

                                        <p className="text-gray-400 text-sm">
                                            Google Pay, PhonePe, Paytm
                                        </p>

                                    </div>

                                </div>

                                <input
                                    type="radio"
                                    checked={payment === "upi"}
                                    onChange={() => setPayment("upi")}
                                />

                            </label>

                            {/* Card */}

                            <label className={`flex items-center justify-between p-6 cursor-pointer border-b border-zinc-800 transition ${payment === "card"
                                ? "bg-emerald-500/10"
                                : ""
                                }`}>

                                <div className="flex items-center gap-5">

                                    <FiCreditCard
                                        className="text-emerald-400 text-3xl"
                                    />

                                    <div>

                                        <h3 className="text-white font-semibold">
                                            Credit / Debit Card
                                        </h3>

                                        <p className="text-gray-400 text-sm">
                                            Visa • MasterCard • RuPay
                                        </p>

                                    </div>

                                </div>

                                <input
                                    type="radio"
                                    checked={payment === "card"}
                                    onChange={() => setPayment("card")}
                                />

                            </label>

                            {/* COD */}

                            <label className={`flex items-center justify-between p-6 cursor-pointer transition ${payment === "cod"
                                ? "bg-emerald-500/10"
                                : ""
                                }`}>

                                <div className="flex items-center gap-5">

                                    <FiDollarSign
                                        className="text-emerald-400 text-3xl"
                                    />

                                    <div>

                                        <h3 className="text-white font-semibold">
                                            Cash On Delivery
                                        </h3>

                                        <p className="text-gray-400 text-sm">
                                            Pay after delivery
                                        </p>

                                    </div>

                                </div>

                                <input
                                    type="radio"
                                    checked={payment === "cod"}
                                    onChange={() => setPayment("cod")}
                                />

                            </label>

                        </div>

                        {/* Card Form */}

                        {payment === "card" && (

                            <div className="mt-8 bg-zinc-900 rounded-3xl border border-emerald-500/20 p-8">

                                <h3 className="text-white text-xl font-bold mb-6">

                                    Card Details

                                </h3>

                                <div className="grid gap-5">

                                    <input
                                        placeholder="Card Number"
                                        className="h-12 rounded-xl bg-black border border-zinc-700 px-4 text-white focus:border-emerald-500 outline-none"
                                    />

                                    <input
                                        placeholder="Card Holder Name"
                                        className="h-12 rounded-xl bg-black border border-zinc-700 px-4 text-white focus:border-emerald-500 outline-none"
                                    />

                                    <div className="grid grid-cols-2 gap-5">

                                        <input
                                            placeholder="MM/YY"
                                            className="h-12 rounded-xl bg-black border border-zinc-700 px-4 text-white"
                                        />

                                        <input
                                            placeholder="CVV"
                                            className="h-12 rounded-xl bg-black border border-zinc-700 px-4 text-white"
                                        />

                                    </div>

                                </div>

                            </div>

                        )}

                    </div>

                    {/* Right */}

                    <div>

                        <div className="bg-zinc-900 rounded-3xl border border-emerald-500/20 p-8 sticky top-28">

                            <h2 className="text-2xl font-bold text-white">

                                Secure Checkout

                            </h2>

                            <div className="mt-8 space-y-5">

                                <div className="flex items-center gap-4">

                                    <FiLock className="text-emerald-400 text-xl" />

                                    <span className="text-gray-300">

                                        256-bit SSL Encryption

                                    </span>

                                </div>

                                <div className="flex items-center gap-4">

                                    <FiShield className="text-emerald-400 text-xl" />

                                    <span className="text-gray-300">

                                        Safe & Secure Payments

                                    </span>

                                </div>

                                <div className="flex items-center gap-4">

                                    <FiCheckCircle className="text-emerald-400 text-xl" />

                                    <span className="text-gray-300">

                                        100% Buyer Protection

                                    </span>

                                </div>

                            </div>

                            <button
                                className="mt-10 w-full h-14 rounded-xl bg-emerald-500 text-black font-bold text-lg hover:bg-emerald-400 transition"
                            >

                                Pay Now

                            </button>

                        </div>

                    </div>

                </div>

            </div>

        </section>

    );

}