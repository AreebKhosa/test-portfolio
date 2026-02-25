import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';

function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <footer style={{
        borderTop: '1px solid #e5e5e5',
        padding: '1.5rem 0',
        textAlign: 'center',
        fontSize: '0.82rem',
        color: '#888',
        background: '#f9f9f9',
      }}>
        © {new Date().getFullYear()} Areeb. Designed &amp; built with React.
      </footer>
    </div>
  );
}

export default App;
