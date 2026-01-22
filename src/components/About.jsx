
import { motion } from "framer-motion";
import { PROFILE, ACHIEVEMENTS, PROJECTS } from "../data/constants";

export default function About() {
  return (
    <section id="about" className="py-32 bg-[#050510] relative overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-16 items-center">

          {/* Visual/Image Side - Abstract "Core" */}
          <div className="relative">
            <div className="relative w-full aspect-square max-w-[400px] mx-auto">
              {/* Orb Animation */}
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-500 to-purple-500 rounded-full opacity-20 animate-pulse-glow blur-3xl" />
              <div className="absolute inset-10 bg-[#0a0a12] rounded-full border border-white/10 flex items-center justify-center overflow-hidden gemini-card">
                <div className="text-center">
                  <motion.span
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="text-6xl font-bold gemini-gradient-text block"
                  >
                    DSA
                  </motion.span>
                  <span className="text-xs tracking-[0.3em] text-blue-300/50 mt-2 block">PROFILE</span>
                </div>
              </div>

              {/* Orbital Rings */}
              <div className="absolute inset-0 border border-white/5 rounded-full animate-[spin_10s_linear_infinite]" />
              <div className="absolute inset-4 border border-white/5 rounded-full animate-[spin_15s_linear_infinite_reverse]" />
            </div>
          </div>

          {/* Text/HUD Side */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <div className="h-[1px] w-10 bg-blue-500" />
                  <span className="text-blue-400 text-sm tracking-widest uppercase">Overview</span>
                </div>
                <h2 className="text-5xl font-bold text-white mb-6">
                  Professional <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-600">
                    Summary
                  </span>
                </h2>
                <p className="text-lg text-gray-400 leading-relaxed font-light">
                  {PROFILE.summary}
                </p>
              </div>

              {/* Stats HUD */}
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-white/5 border border-white/10 rounded-lg backdrop-blur-sm hover:bg-white/10 transition-colors">
                  <h3 className="text-3xl font-bold text-white mb-1">700+</h3>
                  <p className="text-xs text-gray-400 uppercase tracking-wider">DS Problems Solved</p>
                </div>
                <div className="p-4 bg-white/5 border border-white/10 rounded-lg backdrop-blur-sm hover:bg-white/10 transition-colors">
                  <h3 className="text-3xl font-bold text-white mb-1">{PROJECTS.length}+</h3>
                  <p className="text-xs text-gray-400 uppercase tracking-wider">Key Projects</p>
                </div>
              </div>

              {/* Achievements List */}
              <div className="border-t border-white/10 pt-6">
                <h4 className="text-white font-semibold mb-4 flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  Achievements
                </h4>
                <ul className="space-y-3">
                  {ACHIEVEMENTS.map((achievement, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-gray-400">
                      <svg className="w-4 h-4 text-blue-500 mt-1 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                      {achievement}
                    </li>
                  ))}
                </ul>
              </div>

            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
