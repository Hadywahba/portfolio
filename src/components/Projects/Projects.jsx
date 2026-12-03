import { useState } from 'react';
import { FaExternalLinkAlt, FaGithub } from 'react-icons/fa';
import {
  LefticonVarient,
  LeftVarient,
  righticonVarient,
} from '../../animation/projectAnimation';
import { motion, AnimatePresence } from 'framer-motion';
import { projects, backendProjects } from '../../Constant/projects';

const frontendTechs = ['All', 'Next.js', 'React.js', 'TypeScript', 'JavaScript'];

const categoryTabs = ['Frontend', 'Backend'];

function ProjectCard({ project }) {
  const [mobileActive, setMobileActive] = useState(false);

  const handleCardClick = () => {
    // On touch devices, first tap activates overlay; links work normally after that
    if (!mobileActive) {
      setMobileActive(true);
    }
  };

  const handleBlur = () => {
    setMobileActive(false);
  };

  return (
    <motion.div
      key={project.id}
      layout
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      transition={{ duration: 0.4 }}
      className="max-w-sm overflow-hidden rounded-xl border-2 border-slate-200 bg-white shadow-2xl dark:border-none dark:border-gray-700 dark:bg-gray-800"
      onClick={handleCardClick}
      onBlur={handleBlur}
      tabIndex={0}
    >
      <div className="relative">
        <img
          className="h-[200px] w-full rounded-t-xl object-cover"
          src={project.icon}
          alt={project.label}
        />
        <motion.div
          variants={LeftVarient}
          initial="initial"
          whileHover="hover"
          className={`absolute inset-0 flex items-center justify-center gap-4 bg-slate-300/80 text-4xl text-black transition-opacity duration-300 ${
            mobileActive ? 'opacity-100' : 'opacity-0 sm:opacity-0 sm:hover:opacity-100'
          }`}
        >
          <motion.div variants={righticonVarient}>
            <a
              href={project.link}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
            >
              <FaExternalLinkAlt />
            </a>
          </motion.div>
          {project.repo && (
            <motion.div variants={LefticonVarient}>
              <a
                href={project.repo}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => e.stopPropagation()}
              >
                <FaGithub />
              </a>
            </motion.div>
          )}
        </motion.div>
      </div>

      <div className="p-5">
        <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
          {project.label}
        </h5>
        <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">
          {project.text}
        </p>
        <div className="flex flex-wrap gap-2">
          {project.tech.map((tech) => (
            <span
              key={tech}
              className="rounded-full bg-gray-200 px-3 py-1 text-sm text-gray-700 dark:bg-gray-700 dark:text-gray-200"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const [category, setCategory] = useState('Frontend');
  const [activeTech, setActiveTech] = useState('All');

  const filteredFrontend =
    activeTech === 'All'
      ? projects
      : projects.filter((p) =>
          p.tech.some((t) => t.toLowerCase() === activeTech.toLowerCase()),
        );

  return (
    <div className="container my-20 px-4" id="projects">
      <div className="top-title mb-16">
        <h2 className="text-primary mx-auto w-fit cursor-pointer text-center text-4xl font-bold dark:text-[#ADFF2F]">
          Projects
        </h2>
      </div>

      {/* Category Tabs: Frontend / Backend */}
      <div className="mb-8 flex justify-center gap-4">
        {categoryTabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setCategory(tab)}
            className={`rounded-full px-7 py-2 text-base font-bold transition-all duration-300 ${
              category === tab
                ? 'bg-text-dark-color text-white dark:bg-text-color dark:text-black'
                : 'bg-slate-200 text-gray-700 hover:bg-text-dark-color hover:text-white dark:bg-slate-700 dark:text-gray-200 dark:hover:bg-text-color dark:hover:text-black'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Frontend Section */}
      {category === 'Frontend' && (
        <>
          {/* Tech Filter Buttons */}
          <div className="mb-12 flex flex-wrap justify-center gap-3">
            {frontendTechs.map((tech) => (
              <button
                key={tech}
                onClick={() => setActiveTech(tech)}
                className={`rounded-full px-5 py-2 text-sm font-semibold transition-all duration-300 ${
                  activeTech === tech
                    ? 'bg-text-dark-color text-white dark:bg-text-color dark:text-black'
                    : 'bg-slate-200 text-gray-700 hover:bg-text-dark-color hover:text-white dark:bg-slate-700 dark:text-gray-200 dark:hover:bg-text-color dark:hover:text-black'
                }`}
              >
                {tech}
              </button>
            ))}
          </div>

          <div className="mx-auto grid grid-cols-1 justify-items-center gap-12 sm:grid-cols-2 xl:grid-cols-4">
            <AnimatePresence>
              {filteredFrontend.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </AnimatePresence>
          </div>
        </>
      )}

      {/* Backend Section */}
      {category === 'Backend' && (
        <div className="flex flex-col items-center justify-center py-24 text-center">
          {backendProjects.length === 0 ? (
            <>
              <div className="mb-6 text-6xl">🚀</div>
              <h3 className="mb-3 text-2xl font-bold text-gray-800 dark:text-white">
                Coming Soon
              </h3>
              <p className="max-w-md text-gray-500 dark:text-gray-400">
                Backend projects are on the way. Check back in a couple of weeks!
              </p>
            </>
          ) : (
            <div className="mx-auto grid grid-cols-1 justify-items-center gap-12 sm:grid-cols-2 xl:grid-cols-4">
              <AnimatePresence>
                {backendProjects.map((project) => (
                  <ProjectCard key={project.id} project={project} />
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
