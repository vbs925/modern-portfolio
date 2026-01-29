import React from 'react';
import { FaExternalLinkAlt, FaDownload, FaAward } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { certificates } from '../data/portfolio';

const Certificates = () => {

    return (
        <section id="certificates" className="section container">
            <h2 className="flex items-center relative gap-[20px] text-[26px] md:text-[32px] font-bold font-sans text-text-primary mb-[40px] w-full whitespace-nowrap after:content-[''] after:block after:h-[1px] after:bg-bg-tertiary after:w-[300px] after:relative after:top-[2px]">
                <span className="font-mono text-text-accent text-[20px] font-normal mr-[10px]">02.</span> Certificates
            </h2>
            <div className="grid grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-[20px] mt-[20px]">
                {certificates.map((cert, i) => (
                    <motion.div
                        key={i}
                        className="group flex flex-col h-full bg-bg-secondary p-[20px] rounded-[8px] transition-all duration-300 border border-transparent hover:-translate-y-[5px] hover:border-text-accent hover:shadow-[0_10px_30px_-15px_rgba(2,12,27,0.7)] hover:bg-[#1d2d50]"
                        initial={{ opacity: 0, y: 50, scale: 0.9 }}
                        whileInView={{ opacity: 1, y: 0, scale: 1 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ duration: 0.5, delay: i * 0.1 }}
                    >
                        {cert.image ? (
                            <div className="w-full h-[160px] overflow-hidden rounded-[4px] mb-[15px] bg-bg-primary">
                                <img
                                    src={cert.image}
                                    alt={cert.title}
                                    className="w-full h-full object-cover transition-all duration-300 group-hover:scale-105"
                                />
                            </div>
                        ) : (
                            <div className="w-full h-[120px] bg-text-accent/5 flex items-center justify-center rounded-[4px] border border-dashed border-text-accent mb-[15px]">
                                <FaAward size={40} className="text-text-accent" />
                            </div>
                        )}
                        <div className="flex-1 flex flex-col">
                            <div className="mb-[10px]">
                                <h3 className="text-[1.1rem] text-[#ccd6f6] m-0 mb-[5px] leading-[1.3] transition-all duration-300 group-hover:translate-x-[5px] group-hover:text-text-accent">{cert.title}</h3>
                                <div className="flex items-center justify-between">
                                    <span className="text-[0.8rem] text-text-secondary font-mono">{cert.date}</span>
                                </div>
                            </div>
                            <p className="text-[0.9rem] m-0 mb-[15px] text-text-accent font-mono">@{cert.issuer}</p>
                            <div className="flex gap-[15px] mt-auto pt-[15px] border-t border-white/10">
                                {cert.link && (
                                    <a href={cert.link} target="_blank" rel="noreferrer" className="flex items-center gap-[6px] text-[0.8rem] text-text-secondary transition-all duration-300 bg-transparent border-0 cursor-pointer font-mono p-0 no-underline hover:text-text-accent">
                                        Verify <FaExternalLinkAlt size={12} />
                                    </a>
                                )}
                                <button className="flex items-center gap-[6px] text-[0.8rem] text-text-secondary transition-all duration-300 bg-transparent border-0 cursor-pointer font-mono p-0 hover:text-text-accent" onClick={() => window.open(cert.link, '_blank')}>
                                    Download <FaDownload size={12} />
                                </button>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default Certificates;
