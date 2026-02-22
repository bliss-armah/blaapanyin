"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex flex-col items-center justify-center overflow-hidden px-6 pt-24 pb-16">
      <div className="absolute inset-0 z-0">
        {/* Subtle background gradients that fade in */}
        <motion.div
          className="absolute -top-[20%] -left-[10%] h-[50%] w-[50%] rounded-full bg-accent/10 blur-[120px]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2, ease: "easeOut" }}
        />
        <motion.div
          className="absolute top-[40%] -right-[10%] h-[40%] w-[40%] rounded-full bg-white/5 blur-[100px]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2.5, ease: "easeOut", delay: 0.2 }}
        />
      </div>

      <div className="relative z-10 flex flex-col items-center text-center max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 glass px-4 py-1.5 text-sm text-secondary"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
          </span>
          Studio Now Open for Bookings
        </motion.div>

        <motion.h1
          className="mb-8 font-display text-5xl font-medium tracking-tight sm:text-7xl md:text-8xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
        >
          Creating <span className="text-gradient">Timeless</span>
          <br /> Visual Stories.
        </motion.h1>

        <motion.p
          className="mb-10 max-w-2xl text-lg text-secondary sm:text-xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
        >
          Blaapanyin is a premium studio specializing in world-class Graphic
          Design, Photography, and Videography. We elevate your brand through
          meticulous craftsmanship.
        </motion.p>

        <motion.div
          className="flex flex-col gap-4 sm:flex-row"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
        >
          <a
            href="#works"
            onClick={(e) => {
              e.preventDefault();
              document
                .getElementById("works")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            className="glow-border group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full bg-primary px-8 py-4 text-sm font-medium text-black transition-all hover:bg-white/90"
          >
            View Our Work
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document
                .getElementById("contact")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            className="group inline-flex items-center justify-center gap-2 rounded-full border border-white/10 px-8 py-4 text-sm font-medium text-white transition-all hover:bg-white/5"
          >
            Get in Touch
          </a>
        </motion.div>
      </div>
    </section>
  );
}
