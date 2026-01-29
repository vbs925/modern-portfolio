import React from 'react';
import { FaGithub, FaExternalLinkAlt, FaFolder } from 'react-icons/fa';
import { motion } from 'framer-motion';
import './ProjectCard.css';

const ProjectCard = ({ project, index }) => {
    return (
        <motion.div
            className="project-card"
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            viewport={{ once: true }}
        >
            <div className="card-header">
                <div className="folder">
                    <FaFolder size={40} className="accent" />
                </div>
                <div className="links">
                    {project.github && (
                        <a href={project.github} target="_blank" rel="noreferrer">
                            <FaGithub size={20} />
                        </a>
                    )}
                    {project.external && (
                        <a href={project.external} target="_blank" rel="noreferrer">
                            <FaExternalLinkAlt size={20} />
                        </a>
                    )}
                </div>
            </div>
            <div className="card-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
            </div>
            <div className="card-footer">
                <ul className="project-tech-list mono">
                    {project.tech.map((tech, i) => (
                        <li key={i}>{tech}</li>
                    ))}
                </ul>
            </div>
        </motion.div>
    );
};

export default ProjectCard;
