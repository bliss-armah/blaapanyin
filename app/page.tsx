import MouseRipple from "@/components/MouseRipple";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import GalleryPreview from "@/components/GalleryPreview";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main className="relative bg-background">
      <MouseRipple />
      <Hero />
      <Services />
      <GalleryPreview />
      <Contact />

      {/* Subtle footer */}
      <footer className="border-t border-white/5 py-12 text-center text-secondary text-sm">
        <p>© {new Date().getFullYear()} Blaapanyin. All rights reserved.</p>
        <div className="mt-4 flex items-center justify-center gap-6">
          <a href="#" className="hover:text-white transition-colors">
            Instagram
          </a>
          <a href="#" className="hover:text-white transition-colors">
            Behance
          </a>
          <a href="#" className="hover:text-white transition-colors">
            Twitter
          </a>
        </div>
      </footer>
    </main>
  );
}
