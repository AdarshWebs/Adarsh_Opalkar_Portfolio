
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { EXPERIENCE, EDUCATION } from "../data/constants";

const ExperienceCard = ({ data, index, isEducation = false }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["0 1", "1.2 1"]
  });

  const opacity = useTransform(scrollYProgress, [0, 1], [0.5, 1]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.9, 1]);
  const x = useTransform(scrollYProgress, [0, 1], [index % 2 === 0 ? -20 : 20, 0]);

  return (
    <motion.div
      ref={ref}
      style={{ opacity, scale, x }}
      className={`flex flex-col ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} gap-8 md:gap-16 items-center mb-24 relative`}
    >
      {/* Center Node */}
      <div className="absolute left-1/2 top-0 -translate-x-1/2 w-4 h-4 rounded-full bg-[#050510] border-2 border-blue-500 z-20 shadow-[0_0_15px_rgba(59,130,246,0.8)]">
        <div className="absolute inset-0 bg-blue-500 rounded-full animate-ping opacity-20" />
      </div>

      {/* Date Badge */}
      <div className={`w-full md:w-1/2 flex justify-center md:justify-${index % 2 === 0 ? "end" : "start"}`}>
        <div className="px-6 py-2 rounded-full border border-blue-500/20 bg-blue-500/5 backdrop-blur-md">
          <span className="font-mono text-blue-300 font-bold tracking-wider">{data.period}</span>
        </div>
      </div>

      {/* Card Content */}
      <div className="w-full md:w-1/2">
        <div className="group relative p-1 rounded-2xl bg-gradient-to-b from-white/10 to-transparent hover:from-blue-500/30 transition-all duration-500">
          <div className="relative bg-[#0a0a12] p-8 rounded-xl border border-white/5 overflow-hidden">

            {/* Shimmer Effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent translate-x-[-100%] group-hover:animate-[shimmer_2s_infinite] pointer-events-none" />

            <h3 className="text-2xl font-bold text-white mb-1 group-hover:text-blue-400 transition-colors">
              {isEducation ? data.degree : data.role}
            </h3>
            <h4 className="text-lg text-gray-400 mb-6 flex items-center gap-2">
              {isEducation && <span className="p-1 bg-purple-500/20 rounded text-purple-300 text-xs">EDU</span>}
              {isEducation ? data.institution : data.company}
            </h4>

            {!isEducation && (
              <ul className="space-y-3">
                {data.points.map((point, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-gray-400 font-light">
                    <span className="mt-1.5 w-1 h-1 rounded-full bg-blue-500 shrink-0" />
                    {point}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default function Experience() {
  return (
    <section id="experience" className="py-32 bg-[#050510] relative text-white overflow-hidden">

      {/* Central Laser Beam */}
      <div className="absolute left-1/2 top-0 -translate-x-1/2 w-[2px] h-full bg-gradient-to-b from-transparent via-blue-900 to-transparent opacity-50 shadow-[0_0_20px_rgba(59,130,246,0.3)]" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center text-5xl md:text-6xl font-bold mb-32"
        >
          Professional <span className="gemini-gradient-text">Experience</span>
        </motion.h2>

        <div className="relative">
          {/* Work */}
          <div className="mb-32">
            <div className="text-center mb-16">
              <span className="inline-block px-4 py-1 rounded-full border border-blue-500/30 text-blue-300 text-sm tracking-[0.3em] bg-blue-900/10">EXPERIENCE</span>
            </div>
            {EXPERIENCE.map((exp, index) => (
              <ExperienceCard key={index} data={exp} index={index} />
            ))}
          </div>

          {/* Education */}
          <div>
            <div className="text-center mb-16">
              <span className="inline-block px-4 py-1 rounded-full border border-purple-500/30 text-purple-300 text-sm tracking-[0.3em] bg-purple-900/10">EDUCATION</span>
            </div>
            {EDUCATION.map((edu, index) => (
              <ExperienceCard key={index} data={edu} index={index} isEducation={true} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
