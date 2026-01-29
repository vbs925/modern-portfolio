import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaInstagram } from 'react-icons/fa';
import { emailConfig } from '../data/config';

const SocialLinks = () => {
    return (
        <>
            <div className="fixed bottom-0 z-10 text-text-primary left-[40px] right-auto hidden md:block">
                <ul className="flex flex-col gap-[20px] list-none items-center after:content-[''] after:block after:w-[1px] after:h-[90px] after:mx-auto after:bg-text-primary after:mt-[20px]">
                    <motion.li
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 1.5 }}
                    >
                        <a href="https://github.com/vbs925" target="_blank" rel="noreferrer" className="p-[10px] inline-block transition-all duration-200 ease hover:text-text-accent hover:-translate-y-[3px]"><FaGithub size={20} /></a>
                    </motion.li>
                    <motion.li
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 1.6 }}
                    >
                        <a href="https://www.linkedin.com/in/varun-bharadwaj-s-75a981258/?isSelfProfile=true" target="_blank" rel="noreferrer" className="p-[10px] inline-block transition-all duration-200 ease hover:text-text-accent hover:-translate-y-[3px]"><FaLinkedin size={20} /></a>
                    </motion.li>
                    <motion.li
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 1.7 }}
                    >

                        <a href="https://www.instagram.com/_vbs_004/" target="_blank" rel="noreferrer" className="p-[10px] inline-block transition-all duration-200 ease hover:text-text-accent hover:-translate-y-[3px]"><FaInstagram size={20} /></a>
                    </motion.li>
                </ul>
            </div>

            <div className="fixed bottom-0 z-10 text-text-primary left-auto right-[40px] hidden md:block">
                <div className="flex flex-col items-center after:content-[''] after:block after:w-[1px] after:h-[90px] after:mx-auto after:bg-text-primary">
                    <motion.a
                        href={`mailto:${emailConfig.email}`}
                        className="email-link font-mono text-[12px] tracking-[0.1em] mb-[20px] [writing-mode:vertical-rl] hover:text-text-accent hover:-translate-y-[3px] transition-all duration-200 ease"
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 1.9 }}
                    >
                        {emailConfig.email}
                    </motion.a>
                </div>
            </div>
        </>
    );
};

export default SocialLinks;
