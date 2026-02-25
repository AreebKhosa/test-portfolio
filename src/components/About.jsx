import './About.css';
import useScrollAnimation from '../hooks/useScrollAnimation';

const highlights = [
    { label: 'Experience', value: '2+ Years' },
    { label: 'Projects', value: '10+' },
    { label: 'Location', value: 'Pakistan' },
];

export default function About() {
    const textRef = useScrollAnimation();
    const imageRef = useScrollAnimation();
    const statsRef = useScrollAnimation();

    return (
        <section id="about" className="about section">
            <div className="about__inner container">
                <div className="about__text anim-fade-left" ref={textRef}>
                    <p className="section-label">About Me</p>
                    <h2 className="section-title">Passionate about building useful software</h2>
                    <div className="divider" />

                    <p>
                        I&apos;m Areeb, a web developer and automation engineer with a background in
                        Statistics. I specialize in building websites with React, backend APIs with Express,
                        and automating repetitive tasks with Python.
                    </p>
                    <p style={{ marginTop: '1rem' }}>
                        I enjoy creating clean, functional tools that solve real problems — from web scrapers
                        and email campaigns to full React web apps. Currently open to freelance projects and
                        new opportunities.
                    </p>

                    <div className="about__highlights anim-stagger" ref={statsRef}>
                        {highlights.map(h => (
                            <div key={h.label} className="about__highlight">
                                <span className="about__highlight-value">{h.value}</span>
                                <span className="about__highlight-label">{h.label}</span>
                            </div>
                        ))}
                    </div>

                </div>

                <div className="about__image anim-fade-right" ref={imageRef}>
                    <div className="about__education">
                        <h3>Education</h3>
                        <div className="about__edu-item">
                            <span className="about__edu-degree">B.S. Statistics</span>
                            <span className="about__edu-school">University — In Progress / Completed</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
