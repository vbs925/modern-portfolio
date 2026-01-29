import realEstateImg from '../assets/real-estate.png';
import lungcancer from '../assets/lung-cancer.png';
import chatAppImg from '../assets/chat-app.png';
import infosys from '../assets/app.jpg';
import udemy from '../assets/DSA.jpg';
import udemy2 from '../assets/Genai.jpg';

export const projects = [
    {
        title: "Real Estate",
        description: "A premium frontend website for a luxury real estate agency. Features a responsive grid layout for property listings, high-impact hero sections, and elegant typography. Built with clean HTML, CSS, and vanilla JavaScript for optimal performance.",
        tech: ["HTML5", "CSS3", "JavaScript", "TailWind CSS"],
        github: "https://github.com/vbs925/real-estate-",
        // REPLACE IMAGE: To change the image, upload your image to 'src/assets/' and import it above, then change the variable here.
        image: realEstateImg
    },
    {
        title: "Real-Time Chat Application",
        description: "A full-stack messaging platform featuring real-time communication using Socket.io. Includes user authentication, persistent message storage, and a responsive UI that works seamlessly across devices.",
        tech: ["React.js", "Node.js", "Socket.io", "MongoDB", "Express"],
        github: "https://github.com/vbs925/chatapp",
        external: "https://chatapp-opal-theta.vercel.app/",
        image: chatAppImg
    },
    {
        title: "Lung Cancer Detection",
        description: "Developed a deep learning–based system using CNNs to classify lung CT scan images into malignant and normal cases, enabling early and accurate cancer detection through automated medical image analysis.",
        tech: ["Python", "Gen AI", "Tensor Flow", "CNN", "OpenCV"],
        github: "https://github.com/vbs925/lungcancer",
        image: lungcancer
    }
];

export const certificates = [
    {
        title: "Generative AI for Beginners",
        issuer: "Udemy",
        date: "2026",
        // PDF Link or Image Link
        link: "https://drive.google.com/file/d/14QSrylBg4VGIqoYHOlxgvh5uzSMYteUy/view?usp=sharing",
        // Optional: Custom image for the certificate. If not provided, it can be styled with CSS or a default icon.
        // import certImage from '../assets/your-cert.png'; logic same as projects
        image: udemy2
    },
    {
        title: "Mastering DSA using C and C++",
        issuer: "Udemy",
        date: "2024",
        link: "https://drive.google.com/file/d/14QSrylBg4VGIqoYHOlxgvh5uzSMYteUy/view?usp=sharing",
        image: udemy
    },
    {
        title: "Applied generative AI certification",
        issuer: "Infosys Springboard",
        date: "2024",
        link: "https://drive.google.com/file/d/1Hlz1Prws46Wnd3IdN18TW4dbW-4gsljL/view?usp=sharing",
        image: infosys
    }
];
