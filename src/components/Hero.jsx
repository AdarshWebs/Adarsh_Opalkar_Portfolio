
import { motion, useScroll, useTransform } from "framer-motion";
import { useMemo } from "react";
import { PROFILE } from "../data/constants";

const Starfield = () => {
  const stars = useMemo(() => {
    const starCount = 100;
    return Array.from({ length: starCount }).map(() => ({
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2 + 0.5,
      delay: Math.random() * 5,
    }));
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {stars.map((star, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0.2 }}
          animate={{ opacity: [0.2, 1, 0.2] }}
          transition={{ duration: 3, repeat: Infinity, delay: star.delay }}
          className="absolute bg-white rounded-full"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: star.size,
            height: star.size,
          }}
        />
      ))}
    </div>
  );
};

export default function Hero() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, -150]);

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-[#050510] overflow-hidden">
      <Starfield />

      {/* Background Gradient Orbs */}
      <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-blue-600/20 blur-[130px] rounded-full mix-blend-screen animate-pulse-glow" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-purple-600/20 blur-[130px] rounded-full mix-blend-screen animate-pulse-glow" style={{ animationDelay: "1.5s" }} />

      <div className="relative z-10 text-center px-6 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="mb-6 inline-block"
        >
          <div className="px-4 py-2 rounded-full border border-blue-500/30 bg-blue-500/10 backdrop-blur-md shadow-[0_0_15px_rgba(59,130,246,0.5)]">
            <span className="text-blue-200 tracking-wider text-sm font-semibold uppercase">Next Gen Developer</span>
          </div>
        </motion.div>

        <motion.h1
          style={{ y: y1 }}
          className="text-6xl md:text-9xl font-black tracking-tighter mb-8 leading-tight text-transparent bg-clip-text bg-gradient-to-tr from-white via-white to-gray-500"
        >
          <span className="block overflow-hidden">
            <motion.span
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="block"
            >
              BUILDING
            </motion.span>
          </span>
          <span className="block overflow-hidden">
            <motion.span
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="block gemini-gradient-text drop-shadow-[0_0_30px_rgba(78,140,255,0.3)]"
            >
              REALITY
            </motion.span>
          </span>
        </motion.h1>

        <motion.p
          style={{ y: y2 }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="text-xl md:text-2xl text-blue-100/70 max-w-2xl mx-auto font-light leading-relaxed"
        >
          Hi, I'm <span className="text-white font-medium">{PROFILE.name}</span>. I craft immersive digital experiences at the intersection of design, performance, and intelligence.
        </motion.p>
      </div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50"
      >
        <span className="text-xs uppercase tracking-[0.3em]">Scroll to Explore</span>
      </motion.div>
    </section>
  );
}
