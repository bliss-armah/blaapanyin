"use client";

import { motion } from "framer-motion";
import { Camera, PenTool, Video } from "lucide-react";

export default function Services() {
  const services = [
    {
      title: "Graphic Design",
      description:
        "Brand identities, digital assets, and print materials engineered to make a lasting impression.",
      icon: <PenTool className="w-6 h-6 text-accent" />,
    },
    {
      title: "Photography",
      description:
        "From product shots to portraits, we capture the essence of your brand with stunning clarity.",
      icon: <Camera className="w-6 h-6 text-accent" />,
    },
    {
      title: "Videography",
      description:
        "Cinematic storytelling that brings your vision to life through motion and sound.",
      icon: <Video className="w-6 h-6 text-accent" />,
    },
  ];

  return (
    <section id="services" className="relative py-32 px-6 pt-40 scroll-mt-20">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-display font-medium mb-6"
          >
            Our <span className="text-gradient">Services</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-secondary text-lg max-w-2xl"
          >
            We blend creativity with technical precision to deliver exceptional
            results across all visual mediums.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass p-8 rounded-3xl relative group overflow-hidden border border-white/5 hover:border-white/20 transition-colors"
            >
              <div className="absolute inset-0 bg-linear-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="mb-6 inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-white/5 border border-white/10 relative z-10">
                {service.icon}
              </div>

              <h3 className="text-2xl font-display font-medium mb-4 relative z-10">
                {service.title}
              </h3>
              <p className="text-secondary leading-relaxed relative z-10">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
