
import { motion } from "framer-motion";
import { TECHNICAL_SKILLS } from "../data/constants";

export default function Skills() {
  const categories = Object.entries(TECHNICAL_SKILLS);

  return (
    <section id="skills" className="py-32 bg-[#050510] relative overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(14,165,233,0.05),transparent_50%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            Technical <span className="gemini-gradient-text">Skills</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            A comprehensive arsenal of tools and technologies mastered for building scalable solutions.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map(([category, skills], index) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative p-1 rounded-2xl bg-gradient-to-br from-white/10 to-white/5 hover:from-blue-500/20 hover:to-purple-500/20 transition-all duration-500"
            >
              <div className="absolute inset-0 bg-white/5 blur-xl opacity-0 group-hover:opacity-20 transition-opacity" />

              <div className="relative h-full bg-[#0a0a12] p-8 rounded-xl overflow-hidden">
                {/* Decorator Line */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-purple-500 opacity-50" />

                <h3 className="text-xl font-bold text-white mb-6 capitalize flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                  {category.replace(/_/g, " ")}
                </h3>

                <div className="flex flex-wrap gap-3">
                  {skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-sm text-gray-300 group-hover:border-blue-500/30 group-hover:text-white transition-colors cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
