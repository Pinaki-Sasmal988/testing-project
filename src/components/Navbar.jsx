import React, { useEffect, useState } from "react";

import {
    FiSearch,
    FiUser,
    FiShoppingCart,
    FiChevronDown,
    FiPackage,
    FiHeart,
    FiBell,
    FiCreditCard,
    FiMapPin,
    FiSettings,
    FiLogOut,
    FiGift,
} from "react-icons/fi";

import { useNavigate } from "react-router-dom";

import { useCart } from "../pages/Context/CartContext";


const Navbar = () => {

    const navigate = useNavigate();

    const { cartItems } = useCart();


    // =========================================================
    // CART COUNT
    // =========================================================

    const cartCount = cartItems.reduce(
        (total, item) => total + (item.quantity || 0),
        0
    );


    // =========================================================
    // ACCOUNT MENU
    // =========================================================

    const [showAccountMenu, setShowAccountMenu] =
        useState(false);


    // =========================================================
    // USER NAME
    // =========================================================

    const [userName, setUserName] = useState(
        localStorage.getItem("userName") || ""
    );


    // =========================================================
    // USER EMAIL
    // =========================================================

    const [userEmail, setUserEmail] = useState(
        localStorage.getItem("userEmail") || ""
    );


    // =========================================================
    // AUTHENTICATION STATE
    // =========================================================

    const [isLoggedIn, setIsLoggedIn] = useState(
        localStorage.getItem("isLoggedIn") === "true" &&
        !!localStorage.getItem("authToken")
    );


    // =========================================================
    // UPDATE USER FROM LOCAL STORAGE
    // =========================================================

    useEffect(() => {

        const updateUser = () => {

            const storedToken =
                localStorage.getItem("authToken");

            const storedUserName =
                localStorage.getItem("userName") || "";

            const storedUserEmail =
                localStorage.getItem("userEmail") || "";

            const storedLogin =
                localStorage.getItem("isLoggedIn") === "true";


            // Update states

            setUserName(storedUserName);

            setUserEmail(storedUserEmail);

            setIsLoggedIn(
                storedLogin && !!storedToken
            );

        };


        // =====================================================
        // INITIAL CHECK
        // =====================================================

        updateUser();


        // =====================================================
        // LOGIN / LOGOUT EVENT
        // =====================================================

        window.addEventListener(
            "authChanged",
            updateUser
        );


        // =====================================================
        // CLEANUP
        // =====================================================

        return () => {

            window.removeEventListener(
                "authChanged",
                updateUser
            );

        };

    }, []);


    // =========================================================
    // FIRST NAME
    // =========================================================

    const firstName =
        userName.trim().split(" ")[0] || "Account";


    // =========================================================
    // NAVIGATION
    // =========================================================

    const handleNavigate = (path) => {

        setShowAccountMenu(false);

        navigate(path);

    };


    // =========================================================
    // LOGOUT
    // =========================================================

    const handleLogout = async () => {


    const token =
        localStorage.getItem(
            "authToken"
        );


    try {


        if (token) {


            await fetch(

                `${API_URL}/auth/logout`,

                {

                    method: "POST",

                    headers: {

                        "Content-Type":
                            "application/json",

                        "Authorization":
                            `Bearer ${token}`,

                    },

                }

            );

        }


    } catch (error) {


        console.error(
            "Logout error:",
            error
        );


    } finally {


        // =============================================
        // REMOVE LOCAL DATA
        // =============================================

        localStorage.removeItem(
            "authToken"
        );

        localStorage.removeItem(
            "userId"
        );

        localStorage.removeItem(
            "userName"
        );

        localStorage.removeItem(
            "userEmail"
        );

        localStorage.removeItem(
            "isLoggedIn"
        );


        // =============================================
        // UPDATE NAVBAR
        // =============================================

        window.dispatchEvent(

            new Event("authChanged")

        );


        // =============================================
        // REDIRECT
        // =============================================

        navigate("/");


    }

};

    // =========================================================
    // LOGIN / REGISTER
    // =========================================================

   const handleAccountClick = () => {

    if (!isLoggedIn) {

        navigate("/login");

        return;

    }


    setShowAccountMenu(
        !showAccountMenu
    );

};


    // =========================================================
    // NAVBAR
    // =========================================================

    return (

        <nav
            className="
            sticky
            top-0
            z-50
            w-full
            bg-black/80
            backdrop-blur-xl
            border-b
            border-emerald-500/20
            "
        >

            <div
                className="
                max-w-7xl
                mx-auto
                px-4
                sm:px-6
                lg:px-8
                "
            >

                <div
                    className="
                    min-h-20
                    flex
                    items-center
                    justify-between
                    gap-4
                    "
                >


                    {/* =====================================================
                        LOGO
                    ===================================================== */}

                    <div
                        className="
                        flex-shrink-0
                        cursor-pointer
                        "
                        onClick={() => navigate("/")}
                    >

                        <div
                            className="
                            flex
                            items-center
                            gap-2
                            bg-emerald-500
                            text-black
                            font-semibold
                            hover:bg-emerald-400
                            transition-all
                            duration-300
                            px-4
                            py-2
                            rounded-xl
                            shadow-lg
                            "
                        >

                            {/* JUM LOGO */}

                            <img
                                src="https://res.cloudinary.com/dp1t5drpc/image/upload/v1785855091/productImage/ddcyvhdwckhqhh00jx4o.png"
                                alt="JUM Logo"
                                className="
                                h-10
                                w-10
                                rounded-full
                                object-cover
                                border
                                border-emerald-400
                                shadow-[0_0_10px_rgba(16,185,129,.5)]
                                "
                            />


                            {/* BRAND */}

                            <div
                                className="
                                flex
                                flex-col
                                leading-none
                                "
                            >

                                <span
                                    className="
                                    text-black
                                    font-bold
                                    text-3xl
                                    italic
                                    "
                                >
                                    Jum
                                </span>

                            </div>


                            {/* ARROW */}

                            <FiChevronDown
                                className="
                                w-4
                                h-4
                                text-black
                                "
                            />

                        </div>

                    </div>



                    {/* =====================================================
                        SEARCH
                    ===================================================== */}

                    <div
                        className="
                        hidden
                        md:flex
                        flex-1
                        max-w-3xl
                        "
                    >

                        <div
                            className="
                            relative
                            w-full
                            "
                        >

                            <FiSearch
                                className="
                                absolute
                                left-4
                                top-1/2
                                -translate-y-1/2
                                text-gray-400
                                text-xl
                                "
                            />

                            <input
                                type="text"
                                placeholder="Search for products, Brands and More..."
                                className="
                                w-full
                                h-12
                                rounded-full
                                bg-white/5
                                border
                                border-gray-700
                                pl-12
                                pr-5
                                text-white
                                placeholder-gray-400
                                outline-none
                                focus:border-emerald-500
                                focus:ring-1
                                focus:ring-emerald-500/30
                                transition
                                "
                            />

                        </div>

                    </div>



                    {/* =====================================================
                        RIGHT SECTION
                    ===================================================== */}

                    <div
                        className="
                        flex
                        items-center
                        gap-3
                        "
                    >


                        {/* =================================================
                            MOBILE SEARCH
                        ================================================= */}

                        <button
                            type="button"
                            className="
                            md:hidden
                            w-11
                            h-11
                            flex
                            items-center
                            justify-center
                            rounded-full
                            bg-white/5
                            border
                            border-zinc-700
                            hover:border-emerald-500
                            transition
                            "
                        >

                            <FiSearch
                                className="
                                text-white
                                text-xl
                                "
                            />

                        </button>



                        {/* =================================================
                            ACCOUNT
                        ================================================= */}

                        <div
                            className="
                            relative
                            "
                            onMouseEnter={() =>
                                setShowAccountMenu(true)
                            }
                            onMouseLeave={() =>
                                setShowAccountMenu(false)
                            }
                        >


                            {/* ACCOUNT BUTTON */}

                            <button
                                type="button"
                                onClick={handleAccountClick}
                                className="
                                flex
                                items-center
                                gap-2
                                sm:gap-3
                                h-12
                                px-2
                                sm:px-3
                                rounded-full
                                bg-emerald-500
                                text-black
                                font-semibold
                                hover:bg-emerald-400
                                transition-all
                                duration-300
                                "
                            >

                                {/* PROFILE IMAGE */}

                                <img
                                    src="https://res.cloudinary.com/dp1t5drpc/image/upload/v1782754687/studentImage/gi5cx24tf4sw0c0f3t5r.jpg"
                                    alt="Profile"
                                    className="
                                    w-8
                                    h-8
                                    rounded-full
                                    object-cover
                                    border-2
                                    border-black
                                    "
                                />


                                {/* FIRST NAME */}

                                <span
                                    className="
                                    hidden
                                    sm:block
                                    max-w-[100px]
                                    truncate
                                    "
                                >
                                    {isLoggedIn
                                        ? firstName
                                        : "Account"}
                                </span>


                                {/* ARROW */}

                                <FiChevronDown
                                    className={`
                                    duration-300
                                    ${showAccountMenu
                                        ? "rotate-180"
                                        : ""
                                    }
                                    `}
                                />

                            </button>



                            {/* =================================================
                                ACCOUNT DROPDOWN
                            ================================================= */}

                            {isLoggedIn && (

                                <div
                                    className={`
                                    absolute
                                    right-0
                                    top-14
                                    w-72
                                    rounded-2xl
                                    border
                                    border-emerald-500/30
                                    bg-zinc-900
                                    shadow-[0_0_30px_rgba(16,185,129,.25)]
                                    overflow-hidden
                                    transition-all
                                    duration-300
                                    ${showAccountMenu
                                        ? "opacity-100 visible translate-y-0"
                                        : "opacity-0 invisible -translate-y-3"
                                    }
                                    `}
                                >


                                    {/* ACCOUNT HEADER */}

                                    <div
                                        className="
                                        px-6
                                        py-4
                                        border-b
                                        border-zinc-800
                                        "
                                    >

                                        <div
                                            className="
                                            flex
                                            items-center
                                            gap-3
                                            "
                                        >

                                            <img
                                                src="https://res.cloudinary.com/dp1t5drpc/image/upload/v1782754687/studentImage/gi5cx24tf4sw0c0f3t5r.jpg"
                                                alt="Profile"
                                                className="
                                                w-11
                                                h-11
                                                rounded-full
                                                object-cover
                                                border-2
                                                border-emerald-500
                                                "
                                            />

                                            <div className="min-w-0">

                                                <h2
                                                    className="
                                                    text-white
                                                    font-bold
                                                    text-lg
                                                    truncate
                                                    "
                                                >
                                                    {userName || "User"}
                                                </h2>

                                                <p
                                                    className="
                                                    text-gray-500
                                                    text-sm
                                                    mt-1
                                                    truncate
                                                    "
                                                >
                                                    {userEmail}
                                                </p>

                                            </div>

                                        </div>

                                    </div>



                                    {/* =================================================
                                        PROFILE
                                    ================================================= */}

                                    <button
                                        type="button"
                                        onClick={() =>
                                            handleNavigate("/profile")
                                        }
                                        className="
                                        w-full
                                        flex
                                        items-center
                                        gap-3
                                        px-6
                                        py-4
                                        text-white
                                        hover:bg-emerald-500
                                        hover:text-black
                                        transition
                                        "
                                    >

                                        <FiUser />

                                        My Profile

                                    </button>



                                    {/* =================================================
                                        ORDERS
                                    ================================================= */}

                                    <button
                                        type="button"
                                        onClick={() =>
                                            handleNavigate("/orders")
                                        }
                                        className="
                                        w-full
                                        flex
                                        items-center
                                        gap-3
                                        px-6
                                        py-4
                                        text-white
                                        hover:bg-emerald-500
                                        hover:text-black
                                        transition
                                        "
                                    >

                                        <FiPackage />

                                        My Orders

                                    </button>



                                    {/* =================================================
                                        WISHLIST
                                    ================================================= */}

                                    <button
                                        type="button"
                                        onClick={() =>
                                            handleNavigate("/wishlist")
                                        }
                                        className="
                                        w-full
                                        flex
                                        items-center
                                        gap-3
                                        px-6
                                        py-4
                                        text-white
                                        hover:bg-emerald-500
                                        hover:text-black
                                        transition
                                        "
                                    >

                                        <FiHeart />

                                        Wishlist

                                    </button>



                                    {/* =================================================
                                        NOTIFICATIONS
                                    ================================================= */}

                                    <button
                                        type="button"
                                        onClick={() =>
                                            handleNavigate("/notifications")
                                        }
                                        className="
                                        w-full
                                        flex
                                        items-center
                                        gap-3
                                        px-6
                                        py-4
                                        text-white
                                        hover:bg-emerald-500
                                        hover:text-black
                                        transition
                                        "
                                    >

                                        <FiBell />

                                        Notifications

                                    </button>



                                    {/* =================================================
                                        PAYMENT METHODS
                                    ================================================= */}

                                    <button
                                        type="button"
                                        onClick={() =>
                                            handleNavigate("/payments")
                                        }
                                        className="
                                        w-full
                                        flex
                                        items-center
                                        gap-3
                                        px-6
                                        py-4
                                        text-white
                                        hover:bg-emerald-500
                                        hover:text-black
                                        transition
                                        "
                                    >

                                        <FiCreditCard />

                                        Payment Methods

                                    </button>



                                    {/* =================================================
                                        SAVED ADDRESSES
                                    ================================================= */}

                                    <button
                                        type="button"
                                        onClick={() =>
                                            handleNavigate("/address")
                                        }
                                        className="
                                        w-full
                                        flex
                                        items-center
                                        gap-3
                                        px-6
                                        py-4
                                        text-white
                                        hover:bg-emerald-500
                                        hover:text-black
                                        transition
                                        "
                                    >

                                        <FiMapPin />

                                        Saved Addresses

                                    </button>



                                    {/* =================================================
                                        COUPONS
                                    ================================================= */}

                                    <button
                                        type="button"
                                        onClick={() =>
                                            handleNavigate("/coupons")
                                        }
                                        className="
                                        w-full
                                        flex
                                        items-center
                                        gap-3
                                        px-6
                                        py-4
                                        text-white
                                        hover:bg-emerald-500
                                        hover:text-black
                                        transition
                                        "
                                    >

                                        <FiGift />

                                        Coupons

                                    </button>



                                    {/* =================================================
                                        SETTINGS
                                    ================================================= */}

                                    <button
                                        type="button"
                                        onClick={() =>
                                            handleNavigate("/settings")
                                        }
                                        className="
                                        w-full
                                        flex
                                        items-center
                                        gap-3
                                        px-6
                                        py-4
                                        text-white
                                        hover:bg-emerald-500
                                        hover:text-black
                                        transition
                                        "
                                    >

                                        <FiSettings />

                                        Settings

                                    </button>



                                    {/* =================================================
                                        DIVIDER
                                    ================================================= */}

                                    <div
                                        className="
                                        border-t
                                        border-zinc-800
                                        "
                                    />



                                    {/* =================================================
                                        LOGOUT
                                    ================================================= */}

                                    <button
                                        type="button"
                                        onClick={handleLogout}
                                        className="
                                        w-full
                                        flex
                                        items-center
                                        gap-3
                                        px-6
                                        py-4
                                        text-red-400
                                        hover:bg-red-500
                                        hover:text-white
                                        transition
                                        "
                                    >

                                        <FiLogOut />

                                        Logout

                                    </button>

                                </div>

                            )}

                        </div>



                        {/* =====================================================
                            CART
                        ===================================================== */}

                        <button
                            type="button"
                            onClick={() =>
                                navigate("/cart")
                            }
                            className="
                            relative
                            w-12
                            h-12
                            flex
                            items-center
                            justify-center
                            rounded-full
                            bg-white/5
                            border
                            border-zinc-700
                            hover:border-emerald-500
                            hover:bg-emerald-500
                            transition
                            duration-300
                            group
                            "
                        >

                            <FiShoppingCart
                                className="
                                text-xl
                                text-white
                                group-hover:text-black
                                "
                            />


                            {/* CART BADGE */}

                            {cartCount > 0 && (

                                <span
                                    className="
                                    absolute
                                    -top-2
                                    -right-2
                                    bg-red-500
                                    text-white
                                    text-xs
                                    font-bold
                                    w-5
                                    h-5
                                    rounded-full
                                    flex
                                    items-center
                                    justify-center
                                    "
                                >

                                    {cartCount > 99
                                        ? "99+"
                                        : cartCount
                                    }

                                </span>

                            )}

                        </button>

                    </div>

                </div>

            </div>

        </nav>
    );

};


export default Navbar;