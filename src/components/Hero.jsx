import './Hero.css';
import useScrollAnimation from '../hooks/useScrollAnimation';
import heroImg from '../assets/cv.jpeg';

export default function Hero() {
    const contentRef = useScrollAnimation({ threshold: 0.05 });
    const imageRef = useScrollAnimation({ threshold: 0.05 });

    return (
        <section id="hero" className="hero section">
            <div className="hero__inner container">
                <div className="hero__content anim-fade-left" ref={contentRef}>
                    <p className="section-label">Hello, I&apos;m</p>
                    <h1 className="hero__name">Areeb</h1>
                    <p className="hero__tagline">Web Developer &amp; Automation Engineer</p>
                    <p className="hero__bio">
                        I build clean, functional web applications and automation tools that
                        solve real problems. Passionate about Python, React, and data-driven solutions.
                    </p>
                    <div className="hero__actions">
                        <a href="#projects" className="btn btn-solid">View Work</a>
                        <a href="#contact" className="btn btn-outline">Contact Me</a>
                    </div>
                </div>

                <div className="hero__image-wrap anim-fade-right" ref={imageRef}>
                    <div className="hero__avatar">
                        <img src={heroImg} alt="Areeb" />
                        <div className="hero__avatar-ring" />
                    </div>
                    <div className="hero__image-dots" />
                </div>
            </div>
        </section>
    );
}
