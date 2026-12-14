import React from "react";

import AccountSidebar from "../../components/Account/AccountSidebar";

import Wishlist from "../Account/Wishlist";




export default function ASWishlist() {

    return (

        <section
            className="min-h-screen bg-black py-10">

            <div
                className="max-w-5xl mx-auto px-5">

                <div
                    className="grid lg:grid-cols-[320px_1fr]">

                    {/* Sidebar */}

                    <AccountSidebar />

                    {/* Main */}

                    <div
                        className=" bg-zinc-900
                        rounded-3xl
                        border border-emerald-500/20
                        p-8">

                        <Wishlist />


                    </div>

                </div>

            </div>

        </section>

    );

}