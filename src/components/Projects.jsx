
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { PROJECTS } from "../data/constants";

function ProjectCard({ project, index }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["17.5deg", "-17.5deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-17.5deg", "17.5deg"]);

  const handleMouseMove = (e) => {
    const rect = e.target.getBoundingClientRect();

    const width = rect.width;
    const height = rect.height;

    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;

    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateY,
        rotateX,
        transformStyle: "preserve-3d",
      }}
      className="relative h-[500px] w-full rounded-xl bg-gradient-to-br from-white/10 to-white/0 border border-white/10 p-6 md:p-8 cursor-pointer group perspective-1000"
    >
      {/* Neon Glow Hover Effect */}
      <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl -z-10" />

      <div style={{ transform: "translateZ(50px)" }} className="relative h-full flex flex-col z-20">
        {/* Header */}
        <div className="flex justify-between items-start mb-6">
          <div>
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-purple-500 transition-all">
              {project.title}
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.tech.map(t => (
                <span key={t} className="text-xs font-mono px-2 py-1 rounded-full bg-blue-500/10 text-blue-300 border border-blue-500/20">
                  {t}
                </span>
              ))}
            </div>
          </div>
          <div className="text-5xl font-bold text-white/5 opacity-50 group-hover:opacity-100 transition-opacity">
            0{index + 1}
          </div>
        </div>

        {/* Description Area */}
        <div className="flex-grow flex items-center justify-center relative overflow-hidden rounded-lg bg-black/20 border border-white/5 p-6 mb-6 group-hover:border-blue-500/30 transition-colors">
          <div className="absolute inset-0 bg-grid-white/[0.02] [mask-image:linear-gradient(to_bottom,transparent,black,transparent)]" />
          <p className="text-gray-300 text-lg leading-relaxed relative z-10 text-center max-w-md">
            {project.description}
          </p>
        </div>

        {/* Links */}
        <div className="grid grid-cols-2 gap-4">
          <a
            href={project.links.demo}
            target="_blank"
            className="flex items-center justify-center gap-2 py-3 rounded-lg bg-white/10 hover:bg-white/20 text-white font-medium transition-all"
          >
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            Live Deploy
          </a>
          <a
            href={project.links.github}
            target="_blank"
            className="flex items-center justify-center gap-2 py-3 rounded-lg border border-white/10 hover:border-white/30 text-white font-medium transition-all"
          >
            Source Code
          </a>
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="py-32 bg-[#050510] relative perspective-2000">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-center mb-20"
        >
          <h2 className="text-6xl md:text-7xl font-bold mb-4">
            Key <span className="gemini-gradient-text">Projects</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Hover over the cards to interact. Built for performance and scale.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {PROJECTS.map((project, index) => (
            <ProjectCard key={index} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
