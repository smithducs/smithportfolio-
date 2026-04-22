import { useDarkMode } from './hooks/useDarkMode';
import Navbar      from './components/Navbar';
import Hero        from './components/Hero';
import About       from './components/About';
import Experience  from './components/Experience';
import Skills      from './components/Skills';
import GearTools   from './components/GearTools';
import Projects    from './components/Projects';
import Photography from './components/Photography';
import Contact     from './components/Contact';
import Footer      from './components/Footer';

function App() {
  const { isDark, toggle } = useDarkMode();

  return (
    <div className="bg-pearl dark:bg-dm-bg min-h-screen transition-colors duration-300">
      <Navbar isDark={isDark} toggleDark={toggle} />
      <main>
        <Hero />
        <About />
        <Experience />
        <Skills />
        <GearTools />
        <Projects />
        <Photography />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
