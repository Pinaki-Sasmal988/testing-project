import React, { useState } from "react";
import { FiCamera } from "react-icons/fi";

export default function ProfileInfo() {

    const [profileImage, setProfileImage] = useState(
        "https://res.cloudinary.com/dp1t5drpc/image/upload/v1782754687/studentImage/gi5cx24tf4sw0c0f3t5r.jpg"
    );



    const handleImageChange = (e) => {

        const file = e.target.files[0];

        if (file) {

            const image = URL.createObjectURL(file);

            setProfileImage(image);

        }

    };

    const saveImage = () => {

        setEditImage(false);

        alert("Profile Image Updated Successfully ✅");

    };

    const removeImage = () => {

        setProfileImage(
            "https://i.pravatar.cc/300?img=12"
        );

    };




    const [editImage, setEditImage] = useState(false);

    const [profile, setProfile] = useState({
        firstName: "Joysurja",
        lastName: "Parua",
        gender: "Male",
        email: "paruajoysurja@gmail.com",
        mobile: "+916296679706",
    });

    const [editPersonal, setEditPersonal] = useState(false);
    const [editEmail, setEditEmail] = useState(false);
    const [editMobile, setEditMobile] = useState(false);

    const savePersonal = () => {
        setEditPersonal(false);
        alert("Personal Information Updated Successfully ✅");
    };

    const saveEmail = () => {
        setEditEmail(false);
        alert("Email Updated Successfully ✅");
    };

    const saveMobile = () => {
        setEditMobile(false);
        alert("Mobile Number Updated Successfully ✅");
    };


    return (    

        <section className="space-y-8">

            <div className="bg-gradient-to-br from-zinc-900 via-black to-zinc-900
                rounded-3xl border border-emerald-500/20
                shadow-[0_0_40px_rgba(16,185,129,.15)]
                p-5"
            >


                <div className="flex flex-col md:flex-row items-center gap-10">

                    {/* Image */}

                    <div className="relative group">

                        <img
                            src={profileImage}
                            alt=""
                            className="
                w-44
                h-44
                rounded-full
                object-cover
                border-[5px]
                border-emerald-500
                shadow-[0_0_40px_rgba(16,185,129,.45)]
                transition
                duration-500
                group-hover:scale-105
                "
                        />

                        {/* Online Dot */}

                        <span
                            className="
                absolute
                bottom-4
                right-4
                w-7
                h-7
                rounded-full
                bg-green-500
                border-4
                border-black
                animate-pulse">
                        </span>

                        {/* Hover */}

                        <label
                            className="
                absolute
                inset-0
                rounded-full
                bg-black/60
                opacity-0
                group-hover:opacity-100
                transition
                duration-300
                cursor-pointer
                flex
                flex-col
                justify-center
                items-center
                gap-3">

                            <FiCamera className="text-white text-4xl" />

                            <span className="text-white font-semibold">
                                Change Photo
                            </span>

                            <input
                                type="file"
                                accept="image/*"
                                hidden
                                onChange={handleImageChange}
                            />

                        </label>

                    </div>

                    {/* User */}

                    <div className="flex-1">

                        <h1 className="text-4xl font-bold text-white">

                            {profile.firstName} {profile.lastName}

                        </h1>

                        <p className="text-zinc-400 mt-2">

                            {profile.email}

                        </p>

                        <div className="flex gap-3 mt-5">

                            <span
                                className="
                    px-5
                    py-2
                    rounded-full
                    bg-emerald-500/20
                    text-emerald-400">

                                Premium Member ⭐

                            </span>

                            <span
                                className="
                    px-5
                    py-2
                    rounded-full
                    bg-blue-500/20
                    text-blue-400">

                                Verified ✔

                            </span>

                        </div>

                        {/* Progress */}

                        <div className="mt-8">

                            <div className="flex justify-between">

                                <span className="text-gray-400">

                                    Profile Completion

                                </span>

                                <span className="text-emerald-400">

                                    92%

                                </span>

                            </div>

                            <div
                                className="
                    h-3
                    rounded-full
                    bg-zinc-800
                    mt-3">

                                <div
                                    className="
                        h-full
                        w-[92%]
                        rounded-full
                        bg-gradient-to-r
                        from-emerald-400
                        to-green-500">
                                </div>

                            </div>

                        </div>

                        {/* Buttons */}

                        <div className="flex gap-5 mt-8">

                            <button
                                onClick={saveImage}
                                className="
                    px-8
                    py-3
                    rounded-xl
                    bg-emerald-500
                    hover:bg-emerald-400
                    text-black
                    font-bold">

                                Save Photo

                            </button>

                            <button
                                className="
                    px-8
                    py-3
                    rounded-xl
                    border
                    border-red-500
                    text-red-400
                    hover:bg-red-500
                    hover:text-white">

                                Remove

                            </button>

                        </div>

                    </div>

                </div>

            </div>

            {/* ================= Personal Information ================= */}

            <div className="bg-zinc-900 rounded-2xl border border-zinc-800 p-8">

                <div className="flex items-center gap-5 mb-8">

                    <h2 className="text-2xl font-bold text-white">
                        Personal Information
                    </h2>

                    {!editPersonal ? (

                        <button
                            onClick={() => setEditPersonal(true)}
                            className="text-emerald-400 font-semibold hover:text-emerald-300"
                        >
                            Edit
                        </button>

                    ) : (

                        <button
                            onClick={() => setEditPersonal(false)}
                            className="text-red-400 font-semibold hover:text-red-300"
                        >
                            Cancel
                        </button>

                    )}

                </div>

                <div className="grid md:grid-cols-3 gap-5">

                    <input
                        type="text"
                        value={profile.firstName}
                        disabled={!editPersonal}
                        onChange={(e) =>
                            setProfile({
                                ...profile,
                                firstName: e.target.value,
                            })
                        }
                        className="h-12 rounded-xl bg-black border border-zinc-700 px-4 text-white disabled:opacity-70"
                    />

                    <input
                        type="text"
                        value={profile.lastName}
                        disabled={!editPersonal}
                        onChange={(e) =>
                            setProfile({
                                ...profile,
                                lastName: e.target.value,
                            })
                        }
                        className="h-12 rounded-xl bg-black border border-zinc-700 px-4 text-white disabled:opacity-70"
                    />

                    {editPersonal && (

                        <button
                            onClick={savePersonal}
                            className="h-12 rounded-xl bg-emerald-500 text-black font-bold hover:bg-emerald-400"
                        >
                            SAVE
                        </button>

                    )}

                </div>

                <div className="mt-8">

                    <h3 className="text-gray-400 mb-5 text-lg font-medium">
                        Your Gender
                    </h3>

                    <div className="flex items-center gap-10">

                        {/* Male */}

                        <label className="flex items-center gap-3 cursor-pointer">

                            <input
                                type="radio"
                                name="gender"
                                className="hidden"
                                disabled={!editPersonal}
                                checked={profile.gender === "Male"}
                                onChange={() =>
                                    setProfile({
                                        ...profile,
                                        gender: "Male",
                                    })
                                }   
                            />

                            <div
                                className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition
                ${profile.gender === "Male"
                                        ? "border-emerald-500"
                                        : "border-zinc-500"
                                    }`}
                            >

                                {profile.gender === "Male" && (
                                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-500"></div>
                                )}

                            </div>

                            <span
                                className={`font-medium transition ${profile.gender === "Male"
                                        ? "text-emerald-400"
                                        : "text-white"
                                    }`}
                            >
                                Male
                            </span>

                        </label>

                        {/* Female */}

                        <label className="flex items-center gap-3 cursor-pointer">

                            <input
                                type="radio"
                                name="gender"
                                className="hidden"
                                disabled={!editPersonal}
                                checked={profile.gender === "Female"}
                                onChange={() =>
                                    setProfile({
                                        ...profile,
                                        gender: "Female",
                                    })
                                }
                            />

                            <div
                                className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition
                ${profile.gender === "Female"
                                        ? "border-emerald-500"
                                        : "border-zinc-500"
                                    }`}
                            >

                                {profile.gender === "Female" && (
                                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-500"></div>
                                )}

                            </div>

                            <span
                                className={`font-medium transition ${profile.gender === "Female"
                                        ? "text-emerald-400"
                                        : "text-white"
                                    }`}
                            >
                                Female
                            </span>

                        </label>

                    </div>

                </div>

            </div>

            {/* ================= Email ================= */}

            <div className="bg-zinc-900 rounded-2xl border border-zinc-800 p-8">

                <div className="flex items-center gap-5 mb-6">

                    <h2 className="text-2xl font-bold text-white">
                        Email Address
                    </h2>

                    {!editEmail ? (

                        <button
                            onClick={() => setEditEmail(true)}
                            className="text-emerald-400 font-semibold"
                        >
                            Edit
                        </button>

                    ) : (

                        <button
                            onClick={() => setEditEmail(false)}
                            className="text-red-400 font-semibold"
                        >
                            Cancel
                        </button>

                    )}

                </div>

                <div className="grid md:grid-cols-2 gap-5">

                    <input
                        type="email"
                        value={profile.email}
                        disabled={!editEmail}
                        onChange={(e) =>
                            setProfile({
                                ...profile,
                                email: e.target.value,
                            })
                        }
                        className="h-12 rounded-xl bg-black border border-zinc-700 px-4 text-white disabled:opacity-70"
                    />

                    {editEmail && (

                        <button
                            onClick={saveEmail}
                            className="h-12 rounded-xl bg-emerald-500 text-black font-bold hover:bg-emerald-400"
                        >
                            SAVE
                        </button>

                    )}

                </div>

            </div>

            {/* ================= Mobile ================= */}

            <div className="bg-zinc-900 rounded-2xl border border-zinc-800 p-8">

                <div className="flex items-center gap-5 mb-6">

                    <h2 className="text-2xl font-bold text-white">
                        Mobile Number
                    </h2>

                    {!editMobile ? (

                        <button
                            onClick={() => setEditMobile(true)}
                            className="text-emerald-400 font-semibold"
                        >
                            Edit
                        </button>

                    ) : (

                        <button
                            onClick={() => setEditMobile(false)}
                            className="text-red-400 font-semibold"
                        >
                            Cancel
                        </button>

                    )}

                </div>

                <div className="grid md:grid-cols-2 gap-5">

                    <input
                        type="text"
                        value={profile.mobile}
                        disabled={!editMobile}
                        onChange={(e) =>
                            setProfile({
                                ...profile,
                                mobile: e.target.value,
                            })
                        }
                        className="h-12 rounded-xl bg-black border border-zinc-700 px-4 text-white disabled:opacity-70"
                    />

                    {editMobile && (

                        <button
                            onClick={saveMobile}
                            className="h-12 rounded-xl bg-emerald-500 text-black font-bold hover:bg-emerald-400"
                        >
                            SAVE
                        </button>

                    )}

                </div>

            </div>

        </section>

    );
}