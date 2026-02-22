"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function GalleryPreview() {
  const works = [
    { title: "Neon Nights", category: "Photography", aspect: "aspect-[4/5]" },
    {
      title: "Brand Identity",
      category: "Graphic Design",
      aspect: "aspect-[16/9]",
    },
    { title: "Urban Escape", category: "Videography", aspect: "aspect-square" },
    {
      title: "Product Launch",
      category: "Photography",
      aspect: "aspect-[3/4]",
    },
  ];

  return (
    <section id="works" className="py-32 px-6 bg-[#0a0a0a] scroll-mt-20">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-display font-medium mb-6"
            >
              Selected <span className="text-gradient">Works</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-secondary text-lg max-w-xl"
            >
              A curated selection of our recent projects. Where vision meets
              execution.
            </motion.p>
          </div>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <a
              href="#services"
              onClick={(e) => {
                e.preventDefault();
                document
                  .getElementById("services")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="inline-flex items-center gap-2 text-white border-b border-white/20 pb-1 hover:border-white transition-colors cursor-pointer"
            >
              View all services <ArrowUpRight className="w-4 h-4" />
            </a>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {works.map((work, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: idx * 0.1 }}
              className="group cursor-pointer"
            >
              <div
                className={`w-full overflow-hidden rounded-3xl bg-white/5 relative mb-6 ${work.aspect}`}
              >
                {/* Placeholder for actual image */}
                <div className="absolute inset-0 bg-linear-to-br from-white/10 to-transparent flex items-center justify-center">
                  <div className="text-secondary/50 font-display text-2xl rotate-[-5deg] tracking-widest uppercase">
                    Blaapanyin
                  </div>
                </div>

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <motion.div className="absolute inset-0 scale-105 bg-white/10 opacity-0 group-hover:opacity-100 mix-blend-overlay transition-all duration-700" />
              </div>

              <div className="flex items-center justify-between px-2">
                <div>
                  <h3 className="text-xl font-medium mb-1">{work.title}</h3>
                  <p className="text-secondary text-sm">{work.category}</p>
                </div>
                <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center transform group-hover:bg-white group-hover:text-black transition-all">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
