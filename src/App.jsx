import React from 'react';
import Navbar from './components/Navbar';
import SocialLinks from './components/SocialLinks';
import Home from './sections/Home';
import About from './sections/About';
import Certificates from './sections/Certificates';
import Projects from './sections/Projects';
import Contact from './sections/Contact';

function App() {
  return (
    <div className="App">
      <Navbar />
      <SocialLinks />
      <main>
        <Home />
        <About />
        <Certificates />
        <Projects />
        <Contact />
      </main>
    </div>
  );
}

export default App;
