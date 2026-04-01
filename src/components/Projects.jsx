import { motion } from "framer-motion";

const projects = [

  {

    title: "Project 1",

    desc: "E-commerce website built with React and Tailwind",

    tech: ["React", "Tailwind", "Redux"],

    link: "#"

  },

  {

    title: "Project 2",

    desc: "Task management app with drag and drop functionality",

    tech: ["React", "TypeScript", "Framer Motion"],

    link: "#"

  },

  {

    title: "Project 3",

    desc: "Real-time chat application using Firebase",

    tech: ["React", "Firebase", "Tailwind"],

    link: "#"

  }

];

export default function Projects() {

  return (

    <section className="py-20 bg-white dark:bg-gray-950">

      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center mb-12">Featured Projects</h2>

        

        <div className="grid md:grid-cols-3 gap-8">

          {projects.map((project, index) => (

            <motion.div

              key={index}

              initial={{ opacity: 0, y: 50 }}

              whileInView={{ opacity: 1, y: 0 }}

              transition={{ delay: index * 0.1 }}

              className="bg-gray-50 dark:bg-gray-900 p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300"

            >

              <div className="h-48 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl mb-6"></div>

              

              <h3 className="text-2xl font-semibold mb-3">{project.title}</h3>

              <p className="text-gray-600 dark:text-gray-400 mb-6">{project.desc}</p>

              

              <div className="flex flex-wrap gap-2 mb-6">

                {project.tech.map((t) => (

                  <span key={t} className="text-xs px-3 py-1 bg-cyan-100 dark:bg-cyan-950 text-cyan-700 dark:text-cyan-300 rounded-full">

                    {t}

                  </span>

                ))}

              </div>

              <a href={project.link} className="text-cyan-600 font-medium hover:underline">

                View Project →

              </a>

            </motion.div>

          ))}

        </div>

      </div>

    </section>

  );

}