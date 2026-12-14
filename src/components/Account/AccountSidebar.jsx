import React from "react";
import {
    FiUser,
    FiPackage,
    FiMapPin,
    FiCreditCard,
    FiGift,
    FiHeart,
    FiBell,
    FiStar,
    FiLogOut,
    FiChevronRight,
} from "react-icons/fi";

import { NavLink } from "react-router-dom";

export default function AccountSidebar() {

    const menuClass = ({ isActive }) =>
        `flex items-center justify-between px-6 py-4 transition duration-300
        ${isActive
            ? "bg-emerald-500 text-black"
            : "text-gray-300 hover:bg-zinc-800 hover:text-emerald-400"
        }`;

    return (

        <aside
            className="w-full lg:w-70 bg-zinc-900 rounded-3xl
            border border-emerald-500/20 overflow-hidden">

            {/* Profile */}

            <div
                className="flex items-center gap-4 p-6
                border-b border-zinc-800">

                <img
                    src="https://res.cloudinary.com/dp1t5drpc/image/upload/v1782754687/studentImage/gi5cx24tf4sw0c0f3t5r.jpg"
                    alt=""
                    className="w-16 h-16 rounded-full border-2 border-emerald-500"
                />

                <div>

                    <p className="text-gray-400 text-sm">

                        Hello,

                    </p>

                    <h2 className="font-bold text-white text-xl">

                        Joysurja Parua

                    </h2>

                </div>

            </div>

            {/* Orders */}

            <NavLink
                to="/orders"
                className={menuClass}
            >

                <div className="flex items-center gap-3">

                    <FiPackage />

                    <span>My Orders</span>

                </div>

                <FiChevronRight />

            </NavLink>

            {/* Account */}

            <div
                className="border-t border-zinc-800
                border-b border-zinc-800">

                <div
                    className="px-6 py-4 text-emerald-400
                    font-bold flex items-center gap-3">

                    <FiUser />

                    ACCOUNT SETTINGS

                </div>

                <NavLink
                    to="/profile"
                    className={menuClass}
                >

                    Profile Information

                </NavLink>

                <NavLink
                    to="/address"
                    className={menuClass}
                >

                    Manage Addresses

                </NavLink>

                <NavLink
                    to="/pan-card"
                    className={menuClass}
                >

                    PAN Card Information

                </NavLink>

            </div>

            {/* Payments */}

            <div
                className="border-b border-zinc-800">

                <div
                    className="px-6 py-4 text-emerald-400
                    font-bold flex items-center gap-3">

                    <FiCreditCard />

                    PAYMENTS

                </div>

                <NavLink
                    to="/gift-cards"
                    className={menuClass}
                >

                    Gift Cards

                </NavLink>

                <NavLink
                    to="/saved-upi"
                    className={menuClass}
                >

                    Saved UPI

                </NavLink>

                <NavLink
                    to="/saved-cards"
                    className={menuClass}
                >

                    Saved Cards

                </NavLink>

            </div>

            {/* Stuff */}

            <div
                className="border-b border-zinc-800">

                <div
                    className="px-6 py-4 text-emerald-400
                    font-bold">

                    MY STUFF

                </div>

                <NavLink
                    to="/coupons"
                    className={menuClass}
                >

                    <div className="flex items-center gap-3">

                        <FiGift />

                        My Coupons

                    </div>

                </NavLink>

                <NavLink
                    to="/reviews"
                    className={menuClass}
                >

                    <div className="flex items-center gap-3">

                        <FiStar />

                        My Reviews

                    </div>

                </NavLink>

                <NavLink
                    to="/notifications"
                    className={menuClass}
                >

                    <div className="flex items-center gap-3">

                        <FiBell />

                        Notifications

                    </div>

                </NavLink>

                <NavLink
                    to="/wishlist"
                    className={menuClass}
                >

                    <div className="flex items-center gap-3">

                        <FiHeart />

                        Wishlist

                    </div>

                </NavLink>

            </div>

            {/* Logout */}

            <NavLink
                to="/"
                className={menuClass}
            >

                <div className="flex items-center gap-3 text-red-400">

                    <FiLogOut />

                    Logout

                </div>

            </NavLink>

        </aside>

    );

}