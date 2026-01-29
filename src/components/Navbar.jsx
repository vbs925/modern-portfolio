import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaBars, FaTimes } from 'react-icons/fa';

const Navbar = () => {
  const [nav, setNav] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const [visible, setVisible] = useState(true);
  const [prevScrollPos, setPrevScrollPos] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollPos = window.pageYOffset;
      const visible = prevScrollPos > currentScrollPos || currentScrollPos < 50;

      setVisible(visible);
      setPrevScrollPos(currentScrollPos);
      setScrolled(currentScrollPos > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [prevScrollPos]);

  const handleClick = () => setNav(!nav);

  const links = [
    { id: 1, text: 'About', href: '#about' },
    { id: 3, text: 'Work', href: '#projects' },
    { id: 4, text: 'Contact', href: '#contact' },
  ];

  return (
    <motion.nav
      className={`fixed w-full h-[var(--nav-height)] flex justify-center items-center bg-[#0a192f]/90 backdrop-blur-[10px] z-[999] transition-all duration-300 px-[40px] top-0 border-b border-white/5 ${scrolled ? 'shadow-[0_10px_30px_-10px_rgba(2,12,27,0.7)] h-[70px]' : ''} ${!visible ? '-translate-y-full' : ''}`}
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.2 }}
    >
      <div className="flex justify-between items-center w-full max-w-[1400px]">
        <a href="/" className="text-[1.5rem] font-bold z-[1000] font-mono text-text-accent">
          &lt;VB /&gt;
        </a>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-[15px] font-mono list-none">
          {links.map(({ id, text, href }, index) => (
            <motion.li
              key={id}
              className="relative"
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 + index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <a
                href={href}
                className="flex items-center gap-[5px] px-[16px] py-[10px] rounded-[4px] text-text-secondary text-[13px] font-medium transition-all duration-300 hover:bg-text-accent/10 hover:text-text-accent border border-transparent hover:border-text-accent"
              >
                <span className="text-text-accent">0{index + 1}.</span> {text}
              </a>
            </motion.li>
          ))}
          <motion.li
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.7 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="px-[20px] py-[10px] ml-[10px] rounded-[4px] border border-text-accent text-text-accent text-[13px] font-medium transition-all duration-300 hover:bg-text-accent/10">
              Resume
            </a>
          </motion.li>
        </ul>

        {/* Mobile Hamburger */}
        <div className="md:hidden z-[1000] cursor-pointer text-text-accent" onClick={handleClick}>
          {nav ? <FaTimes size={30} /> : <FaBars size={30} />}
        </div>

        {/* Mobile Menu */}
        <div className={`fixed top-0 left-0 w-full h-screen bg-[#112240] flex flex-col justify-center items-center transform transition-transform duration-300 ease-in-out z-[998] ${nav ? 'translate-x-0' : 'translate-x-full'}`}>
          <ul className="font-mono list-none text-center">
            {links.map(({ id, text, href }) => (
              <li key={id} className="my-[20px] text-[1.5rem]">
                <a href={href} onClick={handleClick} className="text-text-secondary hover:text-text-accent transition-colors">
                  <span className="text-text-accent">0{id}.</span> {text}
                </a>
              </li>
            ))}
            <li className="mt-[20px]">
              <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="inline-block px-[50px] py-[15px] border border-text-accent text-text-accent rounded-[4px] text-[1.2rem] hover:bg-text-accent/10 transition-all" onClick={handleClick}>Resume</a>
            </li>
          </ul>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
