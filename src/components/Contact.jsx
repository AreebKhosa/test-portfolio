import { useState } from 'react';
import './Contact.css';
import useScrollAnimation from '../hooks/useScrollAnimation';

const socials = [
    { label: 'GitHub', href: 'https://github.com', icon: 'GH' },
    { label: 'LinkedIn', href: 'https://linkedin.com', icon: 'LI' },
    { label: 'Twitter', href: 'https://twitter.com', icon: 'TW' },
];

export default function Contact() {
    const [form, setForm] = useState({ name: '', email: '', message: '' });
    const [sent, setSent] = useState(false);

    const headingRef = useScrollAnimation();
    const formRef = useScrollAnimation();
    const socialRef = useScrollAnimation();

    const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

    const handleSubmit = e => {
        e.preventDefault();
        setSent(true);
        setForm({ name: '', email: '', message: '' });
    };

    return (
        <section id="contact" className="contact section">
            <div className="container">
                <div className="contact__inner">
                    <div className="anim-fade-up" ref={headingRef}>
                        <p className="section-label">Get in touch</p>
                        <h2 className="section-title">Contact</h2>
                        <div className="divider" />
                        <p className="contact__subtitle">
                            Have a project in mind or just want to say hi? My inbox is always open.
                        </p>
                    </div>

                    <div className="anim-fade-up anim-delay-2" ref={formRef}>
                        {sent ? (
                            <div className="contact__success">
                                ✓ Message sent! I&apos;ll get back to you soon.
                            </div>
                        ) : (
                            <form className="contact__form" onSubmit={handleSubmit}>
                                <div className="form-row">
                                    <div className="form-group">
                                        <label htmlFor="name">Name</label>
                                        <input
                                            id="name"
                                            name="name"
                                            type="text"
                                            placeholder="Your name"
                                            value={form.name}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label htmlFor="email">Email</label>
                                        <input
                                            id="email"
                                            name="email"
                                            type="email"
                                            placeholder="your@email.com"
                                            value={form.email}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                </div>
                                <div className="form-group">
                                    <label htmlFor="message">Message</label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        rows={5}
                                        placeholder="Tell me about your project..."
                                        value={form.message}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <button type="submit" className="btn btn-solid contact__submit">
                                    Send Message
                                </button>
                            </form>
                        )}
                    </div>

                    <div className="contact__socials anim-fade-up anim-delay-3" ref={socialRef}>
                        {socials.map(s => (
                            <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="social-link" title={s.label}>
                                <span className="social-link__icon">{s.icon}</span>
                                <span className="social-link__label">{s.label}</span>
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
