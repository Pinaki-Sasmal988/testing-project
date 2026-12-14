import React from "react";

import AccountSidebar from "../../components/Account/AccountSidebar";

import ProfileInfo from "./ProfileInfo";
import Order from "./Order";
import Wishlist from "./Wishlist";


export default function MyProfile() {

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

                        <ProfileInfo />


                    </div>

                </div>

            </div>

        </section>

    );

}