import React from 'react';
import { motion } from 'framer-motion';
import profileImg from '../assets/profile.png';

const Home = () => {
    return (
        <section id="home" className="section container min-h-screen flex flex-col justify-center items-center md:items-start p-0 max-w-[1000px] mx-auto">
            <div className="flex flex-col md:flex-row items-center justify-between gap-[50px] w-full pt-[100px] md:pt-0">
                <div className="flex-1 max-w-[600px] flex flex-col items-start text-left">
                    <motion.h1
                        className="font-mono text-text-accent text-[16px] font-normal mb-[10px] ml-[4px]"
                        initial={{ y: 30, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 1 }}
                    >
                        Hi, my name is
                    </motion.h1>

                    <div className="relative inline-block mb-[10px]">
                        <motion.h2
                            className="font-signature text-text-primary text-[clamp(60px,10vw,120px)] leading-[1.1] pt-[20px] pb-[10px]"
                            initial={{ clipPath: 'polygon(0 0, 0 100%, 0 100%, 0 0)' }}
                            animate={{ clipPath: 'polygon(0 0, 0 100%, 100% 100%, 100% 0)' }}
                            transition={{ duration: 2.5, delay: 1.2, ease: "easeInOut" }}
                        >
                            Varun Bharadwaj.
                        </motion.h2>
                    </div>
                    <motion.h3
                        className="text-[30px] md:text-[50px] font-bold text-[#a8b2d1] mt-[10px] leading-[0.9]"
                        initial={{ y: 30, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 1.2 }}
                    >
                        I build things for the web.
                    </motion.h3>
                    <motion.p
                        className="mt-[20px] max-w-[540px] text-[20px] text-text-secondary leading-relaxed"
                        initial={{ y: 30, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 1.3 }}
                    >
                        I'm a software engineer specializing in building (and occasionally designing) exceptional digital experiences. Currently, I'm focused on building accessible, human-centered products.
                    </motion.p>
                    <motion.div
                        initial={{ y: 30, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 1.4 }}
                    >
                        <a href="#projects" className="button-outline inline-block mt-[50px]">
                            Check out my work!
                        </a>
                    </motion.div>
                </div>

                <motion.div
                    className="flex-none w-[200px] md:w-[300px] relative z-10 mt-[50px] md:mt-0"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1.5, duration: 0.8 }}
                >
                    <div className="group relative w-full rounded-[4px] overflow-hidden shadow-[0_10px_30px_-15px_rgba(100,255,218,0.2)] border-2 border-text-accent hover:-translate-y-[5px] hover:shadow-[0_20px_30px_-15px_rgba(100,255,218,0.2)] transition-all duration-300 ease-in-out">
                        <img
                            src={profileImg}
                            alt="Varun Bharadwaj"
                            className="w-full h-auto block grayscale contrast-125 transition-all duration-300 ease-in-out group-hover:grayscale-0 group-hover:filter-none"
                        />
                    </div>
                </motion.div>
            </div>

            <motion.div
                className="absolute bottom-[40px] left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-[10px] cursor-pointer"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, y: [0, 10, 0] }}
                transition={{ delay: 2.5, duration: 1.5, repeat: Infinity, opacity: { duration: 1, delay: 2.5 } }}
                onClick={() => document.getElementById('about').scrollIntoView({ behavior: 'smooth' })}
            >
                <div className="w-[30px] h-[50px] border-2 border-text-secondary rounded-[15px] flex justify-center p-[5px]">
                    <motion.div
                        className="w-[4px] h-[8px] bg-text-accent rounded-full mb-auto"
                        animate={{ y: [0, 20, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity, repeatType: "loop" }}
                    />
                </div>
                <span className="text-text-secondary font-mono text-[12px]">Scroll Down</span>
            </motion.div>
        </section>
    );
};

export default Home;
