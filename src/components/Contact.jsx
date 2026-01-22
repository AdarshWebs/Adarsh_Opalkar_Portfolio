
import { motion } from "framer-motion";
import { PROFILE } from "../data/constants";

export default function Contact() {
  return (
    <section id="contact" className="min-h-screen flex items-center justify-center bg-[#050510] relative overflow-hidden py-24">
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(78,140,255,0.05)_0%,transparent_50%)]" />

      <div className="relative z-10 w-full max-w-4xl px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="gemini-card p-1 rounded-3xl"
        >
          <div className="bg-[#0a0a12] rounded-[22px] overflow-hidden relative p-12 md:p-20 text-center holographic-border">

            {/* Central Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-gradient-to-r from-blue-500/20 to-purple-500/20 blur-[80px] animate-pulse-glow" />

            <div className="relative z-10">
              <h2 className="text-5xl md:text-7xl font-bold mb-8 tracking-tighter">
                Ready to <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Collaborate?</span>
              </h2>

              <p className="text-xl text-blue-200/60 mb-12 max-w-lg mx-auto leading-relaxed">
                I'm currently accepting new freelance projects and full-time opportunities. Let's build something extraordinary.
              </p>

              <div className="flex flex-col sm:flex-row justify-center gap-6 flex-wrap">
                <a
                  href={`mailto:${PROFILE.contact.email}`}
                  className="px-10 py-4 rounded-full bg-blue-600 text-white font-bold text-lg hover:bg-blue-500 hover:shadow-[0_0_30px_rgba(37,99,235,0.4)] transition-all cursor-none"
                >
                  Send Email
                </a>
                <a
                  href={PROFILE.contact.linkedin}
                  target="_blank"
                  className="px-10 py-4 rounded-full bg-white/5 border border-white/10 text-white font-bold text-lg hover:bg-white/10 hover:border-white/20 transition-all cursor-none"
                >
                  LinkedIn
                </a>
                <a
                  href={PROFILE.contact.github}
                  target="_blank"
                  className="px-10 py-4 rounded-full bg-white/5 border border-white/10 text-white font-bold text-lg hover:bg-white/10 hover:border-white/20 transition-all cursor-none"
                >
                  GitHub
                </a>
                <a
                  href={PROFILE.contact.leetcode}
                  target="_blank"
                  className="px-10 py-4 rounded-full bg-white/5 border border-white/10 text-white font-bold text-lg hover:bg-white/10 hover:border-white/20 transition-all cursor-none"
                >
                  LeetCode
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        <footer className="mt-2 text-center text-xs text-blue-200/30">
          <p>DESIGNED & ENGINEERED BY ADARSH OPALKAR in 2026</p>
        </footer>
      </div>
    </section>
  );
}
