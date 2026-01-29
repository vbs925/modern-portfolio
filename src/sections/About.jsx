import React from 'react';
import { motion } from 'framer-motion';
import profileImg from '../assets/ai_avatar.png';

const About = () => {
    const skills = [
        "JavaScript (ES6+)",
        "React",
        "Node.js",
        "Python",
        "Tailwind CSS",
        "SQL",
        "Git",
        "Framer Motion"
    ];

    const [text, setText] = React.useState('');
    const fullText = "Hello! My name is Varun and I enjoy creating things that live on the internet. My interest in web development started back in 2020 when I decided to try editing custom Tumblr themes — turns out hacking together HTML & CSS is pretty fun!";

    React.useEffect(() => {
        let index = 0;
        const intervalId = setInterval(() => {
            setText(fullText.slice(0, index));
            index++;
            if (index > fullText.length) {
                clearInterval(intervalId);
            }
        }, 30); // Adjust typing speed here

        return () => clearInterval(intervalId);
    }, []);

    return (
        <section id="about" className="section container max-w-[900px]">
            <h2 className="flex items-center relative gap-[20px] text-[26px] md:text-[32px] font-bold font-sans text-text-primary mb-[40px] w-full whitespace-nowrap after:content-[''] after:block after:h-[1px] after:bg-bg-tertiary after:w-[300px] after:relative after:top-[2px]">
                <span className="font-mono text-text-accent text-[20px] font-normal mr-[10px]">01.</span> About Me
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-[3fr_2fr] gap-[50px]">
                <div className="text-text-secondary text-[18px] leading-[1.6]">
                    <div className="mb-[15px] min-h-[100px]">
                        <p>{text}<span className="inline-block animate-pulse text-text-accent">|</span></p>
                    </div>
                    <p className="mb-[15px]">
                        Fast-forward to today, and I've had the privilege of building software for a variety of clients. My main focus these days is building accessible, inclusive products and digital experiences.
                    </p>
                    <p className="mb-[15px]">Here are a few technologies I've been working with recently:</p>
                    <ul className="grid grid-cols-2 gap-[0_10px] mt-[20px] overflow-hidden list-none p-0 font-mono text-[14px]">
                        {skills.map((skill, i) => (
                            <li key={i} className="relative mb-[10px] pl-[20px] before:content-['▹'] before:absolute before:left-0 before:text-text-accent transition-all duration-200 hover:text-text-accent hover:translate-x-[5px]">
                                {skill}
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="relative max-w-[300px] mx-auto md:mx-0 w-[70%] md:w-full mt-[50px] md:mt-[10px]">
                    <div className="group relative w-full rounded-[4px] bg-text-accent hover:bg-transparent transition-all duration-200 ease-in-out cursor-pointer after:content-[''] after:block after:absolute after:w-full after:h-full after:rounded-[4px] after:border-[2px] after:border-text-accent after:top-[20px] after:left-[20px] after:z-[-1] after:transition-all after:duration-200 after:ease-in-out hover:after:top-[15px] hover:after:left-[15px]">
                        <img
                            src={profileImg}
                            alt="Profile"
                            className="relative block w-full h-auto rounded-[4px] mix-blend-multiply grayscale contrast-100 transition-all duration-200 ease-in-out group-hover:mix-blend-normal group-hover:filter-none group-hover:grayscale-0"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
