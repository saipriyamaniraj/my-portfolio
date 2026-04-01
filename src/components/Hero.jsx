import { motion } from "framer-motion";

export default function Hero() {

  return (

    <section 

      id="hero"

      className="min-h-screen flex flex-col justify-center items-center text-center relative overflow-hidden bg-gradient-to-br from-gray-500 to-white dark:from-gray-950 dark:to-gray-900"

    >

      {/* Optional subtle background decoration */}

      <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] dark:bg-[radial-gradient(#374151_1px,transparent_1px)] bg-[length:30px_30px] opacity-40"></div>

      <div className="relative z-10 px-6 max-w-4xl mx-auto">

        {/* Greeting */}

        <motion.p

          initial={{ opacity: 0, y: 30 }}

          animate={{ opacity: 1, y: 0 }}

          transition={{ duration: 0.6 }}

          className="text-cyan-600 dark:text-cyan-400 font-medium tracking-widest text-sm mb-4"

        >

          HELLO THERE 

        </motion.p>

        {/* Main Heading */}

        <motion.h1

          initial={{ opacity: 0, y: 40 }}

          animate={{ opacity: 1, y: 0 }}

          transition={{ duration: 0.8, delay: 0.1 }}

          className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6 text-gray-900 dark:text-white"

        >

          Hi, I'm <span className="text-cyan-600">Richu Ajith</span>

        </motion.h1>

        {/* Subtitle */}

        <motion.p

          initial={{ opacity: 0, y: 30 }}

          animate={{ opacity: 1, y: 0 }}

          transition={{ duration: 0.8, delay: 0.3 }}

          className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-10"

        >

          Frontend Developer crafting beautiful, interactive, and responsive web experiences 

          with <span className="font-medium text-cyan-600">React</span> &amp; modern technologies.

        </motion.p>

        {/* Call to Action Buttons */}

        <motion.div

          initial={{ opacity: 0, y: 40 }}

          animate={{ opacity: 1, y: 0 }}

          transition={{ duration: 0.8, delay: 0.5 }}

          className="flex flex-col sm:flex-row gap-4 justify-center items-center"

        >

          <a

            href="#projects"

            className="px-8 py-4 bg-cyan-600 hover:bg-cyan-700 text-white font-semibold rounded-2xl transition-all duration-300 flex items-center gap-2 text-lg"

          >

            View My Projects

            <span>→</span>

          </a>

          <a

            href="#contact"

            className="px-8 py-4 border-2 border-gray-800 dark:border-white hover:bg-gray-900 hover:text-white dark:hover:bg-white dark:hover:text-gray-900 font-semibold rounded-2xl transition-all duration-300 text-lg"

          >

            Get In Touch

          </a>

        </motion.div>

        {/* Scroll Indicator */}

        <motion.div

          initial={{ opacity: 0 }}

          animate={{ opacity: 1 }}

          transition={{ delay: 1.2 }}

          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center"

        >

          <p className="text-xs text-gray-500 dark:text-gray-400 mb-2 tracking-widest">SCROLL TO EXPLORE</p>

          <div className="w-5 h-9 border-2 border-gray-400 dark:border-gray-500 rounded-full flex justify-center pt-2">

            <motion.div

              animate={{ y: [0, 12, 0] }}

              transition={{ duration: 1.8, repeat: Infinity }}

              className="w-1 h-1 bg-gray-400 dark:bg-gray-500 rounded-full"

            />

          </div>

        </motion.div>

      </div>

    </section>

  );

}