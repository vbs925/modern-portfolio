import React, { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { emailConfig } from '../data/config';
import ViewCounter from '../components/ViewCounter';

const Contact = () => {
    const form = useRef();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });
    const [status, setStatus] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setStatus('sending');

        emailjs.sendForm(
            emailConfig.serviceId,
            emailConfig.templateId,
            form.current,
            emailConfig.publicKey
        )
            .then((result) => {
                console.log(result.text);
                setStatus('success');
                setFormData({ name: '', email: '', message: '' });
                setTimeout(() => setStatus(''), 5000);
            }, (error) => {
                console.log(error.text);
                setStatus('error');
            });
    };

    return (
        <section id="contact" className="section container text-center max-w-[600px] mx-auto flex flex-col items-center justify-center">
            <p className="font-mono text-text-accent mb-[20px]">04. What's Next?</p>
            <h2 className="title text-[40px] md:text-[60px] font-bold text-text-primary m-0 mb-[10px] leading-[1.1]">Get In Touch</h2>
            <p className="text-text-secondary text-[20px] leading-[1.5] mb-[50px]">
                Have a question or want to work together? Drop me a message below!
            </p>

            <form className="w-full text-left" ref={form} onSubmit={handleSubmit}>
                <div className="mb-[20px]">
                    <input
                        type="text"
                        name="name"
                        placeholder="Name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full bg-bg-secondary border border-bg-tertiary rounded-[4px] p-[15px] text-[16px] text-text-primary transition-all duration-300 focus:outline-none focus:border-text-accent focus:bg-bg-tertiary font-mono"
                    />
                </div>
                <div className="mb-[20px]">
                    <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full bg-bg-secondary border border-bg-tertiary rounded-[4px] p-[15px] text-[16px] text-text-primary transition-all duration-300 focus:outline-none focus:border-text-accent focus:bg-bg-tertiary font-mono"
                    />
                </div>
                <div className="mb-[20px]">
                    <textarea
                        name="message"
                        placeholder="Message"
                        rows="5"
                        required
                        value={formData.message}
                        onChange={handleChange}
                        className="w-full bg-bg-secondary border border-bg-tertiary rounded-[4px] p-[15px] text-[16px] text-text-primary transition-all duration-300 focus:outline-none focus:border-text-accent focus:bg-bg-tertiary font-mono"
                    ></textarea>
                </div>
                <button type="submit" className="button-outline text-[14px] px-[1.75rem] py-[1.25rem] leading-[1] mt-[15px] w-full text-center" disabled={status === 'sending'}>
                    {status === 'sending' ? 'Sending...' : 'Send Message'}
                </button>
                {status === 'success' && <p className="mt-[20px] text-[14px] text-center text-text-accent font-mono">Message sent successfully!</p>}
                {status === 'error' && <p className="mt-[20px] text-[14px] text-center text-[#ff6b6b] font-mono">Failed to send. Please try again.</p>}
            </form>

            <div className="mt-[100px] text-[13px] text-text-secondary py-[20px] text-center font-mono">
                <p>Designed & Built by Varun Bharadwaj</p>
                <ViewCounter />
            </div>
        </section>
    );
};

export default Contact;
