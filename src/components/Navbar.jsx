
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { PROFILE } from "../data/constants";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 flex justify-center pt-6 transition-all duration-300 ${scrolled ? "pt-4" : "pt-6"
        }`}
    >
      <div
        className={`glass px-8 py-3 rounded-full flex items-center gap-8 transition-all duration-300 ${scrolled ? "bg-black/50 border-white/5 backdrop-blur-xl shadow-lg" : "bg-transparent border-transparent"
          }`}
      >
        <a href="#" className="font-bold text-xl tracking-tighter hover:text-purple-400 transition-colors">
          Adarsh<span className="text-purple-500">.dev</span>
        </a>

        <div className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-400">
          {["About", "Skills", "Projects", "Experience", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="hover:text-white transition-colors relative group"
            >
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-purple-500 transition-all group-hover:w-full" />
            </a>
          ))}
        </div>

        <motion.a
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          href={PROFILE.contact.github}
          target="_blank"
          className="hidden md:block px-4 py-1.5 bg-white/10 hover:bg-white/20 rounded-full text-sm text-white transition-colors"
        >
          GitHub
        </motion.a>
      </div>
    </motion.nav>
  );
}
