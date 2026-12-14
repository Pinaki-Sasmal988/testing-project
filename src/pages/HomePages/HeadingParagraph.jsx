import React from "react";
import { motion } from "framer-motion";



export default function PromoSection() {
  return (
    <section className="bg-[#050505] py-24 overflow-hidden">

      <div className="max-w-7xl mx-auto px-6">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left Side */}
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >

            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: .2 }}
              className="inline-block px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-semibold"
            >
              NEW COLLECTION
            </motion.span>

            <h2 className="mt-6 text-5xl lg:text-6xl font-bold text-white leading-tight">
              Upgrade Your
              <br />
              Shopping Experience
            </h2>

            <p className="mt-6 text-lg text-gray-400 leading-8">
              Explore thousands of premium products with exclusive discounts,
              secure checkout, lightning-fast delivery and unbeatable quality.
            </p>

            {/* Animated Button */}

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group relative overflow-hidden mt-10 px-10 py-4 rounded-full bg-emerald-500 font-semibold text-black"
            >
              {/* Curved Wave */}
              <span
                className="
                  absolute
                  top-1/2
                  left-0
                  w-[250%]
                  h-[250%]
                  bg-white
                  rounded-full
                  -translate-x-full
                  -translate-y-1/2
                  group-hover:translate-x-0
                  transition-transform
                  duration-1000
                  ease-[cubic-bezier(2.22,1,2.25,1)]
                "
              ></span>

              <span className="relative z-10 transition-colors duration-1000">
                Shop Now
              </span>
            </motion.button>

          </motion.div>

          {/* Right Side */}

          <motion.div
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: .9 }}
            viewport={{ once: true }}
            className="relative flex justify-center"
          >

            {/* Glow */}

            <div className="absolute w-96 h-96 bg-emerald-500/20 rounded-full blur-[120px]" />

            <motion.img
              src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800"
              alt="Product"
              className="relative z-10 w-full max-w-lg drop-shadow-[0_20px_50px_rgba(16,185,129,.45)]"
              animate={{
                y: [0, -15, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />

          </motion.div>

        </div>

      </div>

    </section>
  );
}




