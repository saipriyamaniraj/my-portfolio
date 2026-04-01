import { useSelector } from "react-redux";

export default function Footer() {

  const darkMode = useSelector((state) => state.theme.darkMode);

  const currentYear = new Date().getFullYear();

  return (

    <footer className="bg-white dark:bg-gray-950 border-t border-gray-200 dark:border-gray-800 py-16">

      <div className="max-w-5xl mx-auto px-6">

        <div className="grid md:grid-cols-3 gap-10">

          

          {/* Left: Brand & About */}

          <div>

            <h3 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">

              Richu Ajith

            </h3>

            <p className="text-gray-600 dark:text-gray-400 max-w-xs leading-relaxed">

              Passionate Frontend Developer building modern, responsive, and user-friendly web applications.

            </p>

          </div>

          {/* Center: Quick Links */}

          <div>

            <h4 className="font-semibold text-lg mb-4 text-gray-900 dark:text-white">

              Quick Links

            </h4>

            <div className="flex flex-col gap-3 text-gray-600 dark:text-gray-400">

              <a 

                href="#about" 

                className="hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors duration-200"

              >

                About Me

              </a>

              <a 

                href="#projects" 

                className="hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors duration-200"

              >

                Projects

              </a>

              <a 

                href="#contact" 

                className="hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors duration-200"

              >

                Contact

              </a>

            </div>

          </div>

          {/* Right: Social Links with Emoji Icons */}

          <div>

            <h4 className="font-semibold text-lg mb-4 text-gray-900 dark:text-white">

              Connect With Me

            </h4>

            

            <div className="flex gap-4">

              {/* GitHub */}

              <a

                href="https://github.com/richuajith"

                target="_blank"

                rel="noopener noreferrer"

                className="w-11 h-11 flex items-center justify-center text-3xl bg-gray-100 dark:bg-gray-900 hover:bg-cyan-100 dark:hover:bg-cyan-900 rounded-2xl transition-all duration-300 hover:scale-110"

                title="GitHub"

              >

                
👔



              </a>

              {/* LinkedIn */}

              <a

                href="https://linkedin.com/in/richuajith"

                target="_blank"

                rel="noopener noreferrer"

                className="w-11 h-11 flex items-center justify-center text-3xl bg-gray-100 dark:bg-gray-900 hover:bg-cyan-100 dark:hover:bg-cyan-900 rounded-2xl transition-all duration-300 hover:scale-110"

                title="LinkedIn"

              >

                💂

              </a>

              {/* WhatsApp */}

              <a

                href="https://wa.me/919876543210"  

                target="_blank"

                rel="noopener noreferrer"

                className="w-12 h-12 flex items-center justify-center text-3xl bg-gray-100 dark:bg-gray-900 hover:bg-cyan-100 dark:hover:bg-cyan-900 rounded-2xl transition-all duration-300 hover:scale-110 active:scale-95"

                title="WhatsApp"

              >
👹
                

              </a>

              {/* Twitter / X */}

              <a

                href="https://twitter.com/yourusername"   

                target="_blank"

                rel="noopener noreferrer"

                className="w-11 h-11 flex items-center justify-center text-3xl bg-gray-100 dark:bg-gray-900 hover:bg-cyan-100 dark:hover:bg-cyan-900 rounded-2xl transition-all duration-300 hover:scale-110"

                title="Twitter / X"

              >

                𝕏

              </a>

            </div>

            <p className="mt-8 text-sm text-gray-500 dark:text-gray-400 flex items-center justify-center gap-1">

              Built with  using React, Tailwind CSS & Redux

            </p>

          </div>

        </div>

        {/* Copyright Bar */}

        <div className="mt-16 pt-8 border-t border-gray-200 dark:border-gray-800 text-center">

          <p className="text-sm text-gray-500 dark:text-gray-400">

            © {currentYear} Richu Ajith. All rights reserved.

          </p>

        </div>

      </div>

    </footer>

  );

}