import { useEffect } from 'react';

import { useSelector } from 'react-redux';

import NavBar from './components/Navbar';

import Hero from './components/Hero';

import Projects from './components/Projects';

import Contact from './components/Contacts';

import About from './components/About';
import Footer from './components/Footer';

function App() {

  const darkMode = useSelector((state) => state.theme.darkMode);

  useEffect(() => {

    if (darkMode) {

      document.documentElement.classList.add('dark');

    } else {

      document.documentElement.classList.remove('dark');

    }

  }, [darkMode]);

  return (

    <div className="min-h-screen bg-white dark:bg-gray-950 text-black dark:text-white transition-colors duration-300">

      <NavBar />

      <Hero />

   

      <Projects />

      <Contact />
      <About/>
      <Footer />

    </div>

  );

}

export default App;