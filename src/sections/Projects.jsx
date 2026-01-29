import React from 'react';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { projects } from '../data/portfolio';

const Projects = () => {
    return (
        <section id="projects" className="section container">
            <h2 className="flex items-center relative gap-[20px] text-[26px] md:text-[32px] font-bold font-sans text-text-primary mb-[40px] w-full whitespace-nowrap after:content-[''] after:block after:h-[1px] after:bg-bg-tertiary after:w-[300px] after:relative after:top-[2px]">
                <span className="font-mono text-text-accent text-[20px] font-normal mr-[10px]">03.</span> Some Things I've Built
            </h2>
            <div className="flex flex-col gap-[100px] mt-[50px]">
                {projects.map((project, index) => (
                    <motion.div
                        className={`relative grid grid-cols-12 items-center gap-[10px] ${index % 2 !== 0 ? 'md:[&>.project-content]:col-start-1 md:[&>.project-content]:col-end-7 md:[&>.project-content]:text-left md:[&>.project-image]:col-start-7 md:[&>.project-image]:col-end-[-1] md:[&>.project-content_.project-tech-list]:justify-start md:[&>.project-content_.project-links]:justify-start' : ''}`}
                        key={index}
                        initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
                        viewport={{ once: true, margin: "-100px" }}
                    >
                        {/* Project Image */}
                        <div className={`project-image col-span-12 md:col-span-6 ${index % 2 !== 0 ? 'md:col-start-7' : 'md:col-start-1'} row-start-1 relative rounded-[4px] overflow-hidden shadow-[0_10px_30px_-15px_rgba(2,12,27,0.7)] cursor-pointer h-full group z-[1] md:opacity-100 opacity-25 hover:shadow-none hover:opacity-100 transition-all duration-300`}>
                            <a href={project.external} target="_blank" rel="noreferrer" className="block w-full h-full">
                                <div className="absolute top-0 left-0 w-full h-full bg-bg-primary/40 md:bg-text-accent/20 mix-blend-screen z-[1] transition-all duration-300 md:group-hover:bg-transparent hidden md:block"></div>
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover transition-all duration-300 md:grayscale md:contrast-100 md:brightness-90 md:group-hover:grayscale-0 md:group-hover:filter-none"
                                />
                            </a>
                        </div>

                        {/* Project Content */}
                        <div className={`project-content col-span-12 md:col-span-6 ${index % 2 !== 0 ? 'md:col-start-1' : 'md:col-start-7'} row-start-1 text-left md:text-right z-[2] px-[40px] py-[30px] md:p-0 flex flex-col justify-center h-full md:block bg-bg-secondary/90 md:bg-transparent backdrop-blur-[10px] md:backdrop-blur-none pointer-events-none [&_*]:pointer-events-auto`}>
                            <p className="font-mono text-text-accent text-[13px] my-[10px]">Featured Project</p>
                            <h3 className="text-[28px] font-bold text-text-primary mb-[20px] hover:text-text-accent transition-colors"><a href={project.external}>{project.title}</a></h3>

                            <div className="bg-transparent md:bg-bg-secondary text-text-secondary md:p-[25px] rounded-[4px] md:shadow-[0_10px_30px_-15px_rgba(2,12,27,0.7)] text-[16px] leading-[1.6] mb-[20px]">
                                <p>{project.description}</p>
                            </div>

                            <ul className="project-tech-list flex flex-wrap md:justify-end gap-x-[20px] gap-y-[5px] list-none mb-[10px] text-text-secondary font-mono text-[13px]">
                                {project.tech.map((tech, i) => (
                                    <li key={i}>{tech}</li>
                                ))}
                            </ul>

                            <div className="project-links flex md:justify-end gap-[20px] text-text-primary mt-[20px]">
                                <a href={project.github} target="_blank" rel="noreferrer" className="hover:text-text-accent transition-colors"><FaGithub size={22} /></a>
                                <a href={project.external} target="_blank" rel="noreferrer" className="hover:text-text-accent transition-colors"><FaExternalLinkAlt size={22} /></a>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default Projects;
