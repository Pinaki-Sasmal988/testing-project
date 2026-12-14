import React, { useState } from "react";

import { useNavigate } from "react-router-dom";

import { API_URL } from "../config/api";


export default function Login() {


    // =====================================================
    // NAVIGATION
    // =====================================================

    const navigate = useNavigate();


    // =====================================================
    // STEP
    //
    // email
    // otp
    // name
    // =====================================================

    const [step, setStep] =
        useState("email");


    // =====================================================
    // FORM DATA
    // =====================================================

    const [email, setEmail] =
        useState("");


    const [otp, setOtp] =
        useState("");


    const [name, setName] =
        useState("");


    // =====================================================
    // LOADING
    // =====================================================

    const [loading, setLoading] =
        useState(false);


    // =====================================================
    // MESSAGE
    // =====================================================

    const [message, setMessage] =
        useState("");


    const [error, setError] =
        useState("");



    // =====================================================
    // SAVE LOGIN DATA
    // =====================================================

    const saveLoginData = (

        token,

        user

    ) => {


        localStorage.setItem(

            "authToken",

            token

        );


        localStorage.setItem(

            "userId",

            user.id

        );


        localStorage.setItem(

            "userName",

            user.name

        );


        localStorage.setItem(

            "userEmail",

            user.email

        );


        localStorage.setItem(

            "isLoggedIn",

            "true"

        );


        // =================================================
        // IMPORTANT
        //
        // THIS WILL UPDATE NAVBAR INSTANTLY
        // =================================================

        window.dispatchEvent(

            new Event("authChanged")

        );


        // =================================================
        // REDIRECT
        // =================================================

        navigate("/");

    };



    // =====================================================
    // SEND OTP
    // =====================================================

    const handleSendOtp =
        async (e) => {


            e.preventDefault();


            setLoading(true);

            setError("");

            setMessage("");


            try {


                const response =
                    await fetch(

                        `${API_URL}/auth/send-otp`,

                        {

                            method: "POST",

                            headers: {

                                "Content-Type":
                                    "application/json",

                            },

                            body: JSON.stringify({

                                email,

                            }),

                        }

                    );


                const data =
                    await response.json();


                if (!response.ok) {

                    throw new Error(

                        data.message ||

                        "Something went wrong."

                    );

                }


                setMessage(

                    data.message

                );


                // =========================================
                // SHOW OTP FIELD
                // =========================================

                setStep("otp");


            } catch (err) {


                setError(

                    err.message

                );


            } finally {


                setLoading(false);


            }

        };



    // =====================================================
    // VERIFY OTP
    // =====================================================

    const handleVerifyOtp =
        async (e) => {


            e.preventDefault();


            setLoading(true);

            setError("");

            setMessage("");


            try {


                const response =
                    await fetch(

                        `${API_URL}/auth/verify-otp`,

                        {

                            method: "POST",

                            headers: {

                                "Content-Type":
                                    "application/json",

                            },

                            body: JSON.stringify({

                                email,

                                otp,

                            }),

                        }

                    );


                const data =
                    await response.json();


                if (!response.ok) {

                    throw new Error(

                        data.message ||

                        "OTP verification failed."

                    );

                }


                // =========================================
                // USER EXISTS
                // =========================================

                if (

                    data.user_exists === true

                ) {


                    saveLoginData(

                        data.token,

                        data.user

                    );


                    return;

                }


                // =========================================
                // USER DOES NOT EXIST
                // =========================================

                setMessage(

                    data.message

                );


                setStep("name");


            } catch (err) {


                setError(

                    err.message

                );


            } finally {


                setLoading(false);


            }

        };



    // =====================================================
    // REGISTER USER
    // =====================================================

    const handleRegister =
        async (e) => {


            e.preventDefault();


            setLoading(true);

            setError("");

            setMessage("");


            try {


                const response =
                    await fetch(

                        `${API_URL}/auth/register`,

                        {

                            method: "POST",

                            headers: {

                                "Content-Type":
                                    "application/json",

                            },

                            body: JSON.stringify({

                                name,

                                email,

                            }),

                        }

                    );


                const data =
                    await response.json();


                if (!response.ok) {

                    throw new Error(

                        data.message ||

                        "Registration failed."

                    );

                }


                // =========================================
                // SAVE LOGIN
                // =========================================

                saveLoginData(

                    data.token,

                    data.user

                );


            } catch (err) {


                setError(

                    err.message

                );


            } finally {


                setLoading(false);


            }

        };



    // =====================================================
    // EMAIL STEP
    // =====================================================

    if (step === "email") {

        return (

            <div
                className="
                min-h-screen
                flex
                items-center
                justify-center
                bg-black
                px-4
                "
            >


                <div
                    className="
                    w-full
                    max-w-md
                    bg-zinc-900
                    border
                    border-zinc-800
                    rounded-2xl
                    p-8
                    shadow-2xl
                    "
                >


                    <h1
                        className="
                        text-2xl
                        font-bold
                        text-white
                        text-center
                        "
                    >

                        Login

                    </h1>


                    <p
                        className="
                        text-gray-400
                        text-center
                        mt-2
                        mb-6
                        "
                    >

                        Enter your email to continue

                    </p>



                    {error && (

                        <div
                            className="
                            mb-4
                            p-3
                            rounded-lg
                            bg-red-500/10
                            border
                            border-red-500/30
                            text-red-400
                            "
                        >

                            {error}

                        </div>

                    )}



                    {message && (

                        <div
                            className="
                            mb-4
                            p-3
                            rounded-lg
                            bg-emerald-500/10
                            border
                            border-emerald-500/30
                            text-emerald-400
                            "
                        >

                            {message}

                        </div>

                    )}



                    <form
                        onSubmit={handleSendOtp}
                    >


                        <input

                            type="email"

                            required

                            value={email}

                            onChange={(e) =>
                                setEmail(
                                    e.target.value
                                )
                            }

                            placeholder="Enter your email"

                            className="
                            w-full
                            h-12
                            px-4
                            rounded-xl
                            bg-black
                            border
                            border-zinc-700
                            text-white
                            outline-none
                            focus:border-emerald-500
                            "
                        />


                        <button

                            type="submit"

                            disabled={loading}

                            className="
                            w-full
                            h-12
                            mt-5
                            rounded-xl
                            bg-emerald-500
                            text-black
                            font-semibold
                            hover:bg-emerald-400
                            transition
                            disabled:opacity-50
                            "
                        >

                            {loading

                                ? "Sending OTP..."

                                : "Continue"

                            }

                        </button>


                    </form>


                </div>


            </div>

        );

    }



    // =====================================================
    // OTP STEP
    // =====================================================

    if (step === "otp") {

        return (

            <div
                className="
                min-h-screen
                flex
                items-center
                justify-center
                bg-black
                px-4
                "
            >


                <div
                    className="
                    w-full
                    max-w-md
                    bg-zinc-900
                    border
                    border-zinc-800
                    rounded-2xl
                    p-8
                    shadow-2xl
                    "
                >


                    <h1
                        className="
                        text-2xl
                        font-bold
                        text-white
                        text-center
                        "
                    >

                        Verify OTP

                    </h1>


                    <p
                        className="
                        text-gray-400
                        text-center
                        mt-2
                        mb-6
                        "
                    >

                        OTP sent to

                        <br />

                        <span
                            className="
                            text-emerald-400
                            "
                        >

                            {email}

                        </span>

                    </p>



                    {error && (

                        <div
                            className="
                            mb-4
                            p-3
                            rounded-lg
                            bg-red-500/10
                            text-red-400
                            "
                        >

                            {error}

                        </div>

                    )}



                    <form
                        onSubmit={handleVerifyOtp}
                    >


                        <input

                            type="text"

                            inputMode="numeric"

                            maxLength="6"

                            required

                            value={otp}

                            onChange={(e) =>
                                setOtp(

                                    e.target.value
                                        .replace(
                                            /\D/g,
                                            ""
                                        )

                                )
                            }

                            placeholder="Enter 6 digit OTP"

                            className="
                            w-full
                            h-14
                            px-4
                            rounded-xl
                            bg-black
                            border
                            border-zinc-700
                            text-white
                            text-center
                            text-xl
                            tracking-[10px]
                            outline-none
                            focus:border-emerald-500
                            "
                        />


                        <button

                            type="submit"

                            disabled={
                                loading ||

                                otp.length !== 6
                            }

                            className="
                            w-full
                            h-12
                            mt-5
                            rounded-xl
                            bg-emerald-500
                            text-black
                            font-semibold
                            hover:bg-emerald-400
                            disabled:opacity-50
                            "
                        >

                            {loading

                                ? "Verifying..."

                                : "Verify OTP"

                            }

                        </button>


                    </form>



                    <button

                        type="button"

                        onClick={() =>
                            setStep("email")
                        }

                        className="
                        w-full
                        mt-4
                        text-gray-400
                        hover:text-white
                        "
                    >

                        Change Email

                    </button>


                </div>


            </div>

        );

    }



    // =====================================================
    // NAME STEP
    // =====================================================

    return (

        <div
            className="
            min-h-screen
            flex
            items-center
            justify-center
            bg-black
            px-4
            "
        >


            <div
                className="
                w-full
                max-w-md
                bg-zinc-900
                border
                border-zinc-800
                rounded-2xl
                p-8
                shadow-2xl
                "
            >


                <h1
                    className="
                    text-2xl
                    font-bold
                    text-white
                    text-center
                    "
                >

                    Complete Profile

                </h1>


                <p
                    className="
                    text-gray-400
                    text-center
                    mt-2
                    mb-6
                    "
                >

                    Please enter your name

                </p>



                {error && (

                    <div
                        className="
                        mb-4
                        p-3
                        rounded-lg
                        bg-red-500/10
                        text-red-400
                        "
                    >

                        {error}

                    </div>

                )}



                <form
                    onSubmit={handleRegister}
                >


                    <input

                        type="text"

                        required

                        value={name}

                        onChange={(e) =>
                            setName(
                                e.target.value
                            )
                        }

                        placeholder="Enter your full name"

                        className="
                        w-full
                        h-12
                        px-4
                        rounded-xl
                        bg-black
                        border
                        border-zinc-700
                        text-white
                        outline-none
                        focus:border-emerald-500
                        "
                    />


                    <button

                        type="submit"

                        disabled={loading}

                        className="
                        w-full
                        h-12
                        mt-5
                        rounded-xl
                        bg-emerald-500
                        text-black
                        font-semibold
                        hover:bg-emerald-400
                        disabled:opacity-50
                        "
                    >

                        {loading

                            ? "Creating Account..."

                            : "Complete Registration"

                        }

                    </button>


                </form>


            </div>


        </div>

    );

}