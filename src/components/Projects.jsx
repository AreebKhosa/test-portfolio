import './Projects.css';
import useScrollAnimation from '../hooks/useScrollAnimation';

const projects = [
    {
        title: 'Business Website Builder',
        description:
            'Designed and built professional multi-page business websites for clients, including responsive layouts, contact forms, and SEO optimization.',
        tech: ['HTML', 'CSS', 'JavaScript', 'React'],
        github: 'https://github.com',
        live: 'https://example.com',
        icon: '🌐',
    },
    {
        title: 'Web Automation Suite',
        description:
            'Built Python-based automation scripts for data scraping, form filling, and browser task automation. Handles thousands of records efficiently.',
        tech: ['Python', 'Playwright', 'BeautifulSoup', 'Pandas'],
        github: 'https://github.com',
        live: null,
        icon: '🤖',
    },
    {
        title: 'Email Sending Tool',
        description:
            'A bulk email sending tool with template support, personalization variables, scheduling, and delivery tracking — built for outreach campaigns.',
        tech: ['Python', 'SMTP', 'HTML Templates', 'CSV'],
        github: 'https://github.com',
        live: null,
        icon: '✉️',
    },
    {
        title: 'Hotel Website (React)',
        description:
            'A fully responsive hotel website built in React with room listings, booking inquiry form, image gallery, and smooth page navigation.',
        tech: ['React', 'CSS', 'React Router'],
        github: 'https://github.com',
        live: 'https://example.com',
        icon: '🏨',
    },
];

export default function Projects() {
    const headingRef = useScrollAnimation();
    const gridRef = useScrollAnimation();

    return (
        <section id="projects" className="projects section">
            <div className="container">
                <div className="anim-fade-up" ref={headingRef}>
                    <p className="section-label">What I&apos;ve built</p>
                    <h2 className="section-title">Projects</h2>
                    <div className="divider" />
                </div>

                <div className="projects__grid anim-stagger" ref={gridRef}>
                    {projects.map(project => (
                        <div key={project.title} className="project-card">
                            <div className="project-card__body">
                                <div className="project-card__top">
                                    <span className="project-card__icon">{project.icon}</span>
                                    <h3 className="project-card__title">{project.title}</h3>
                                </div>
                                <p className="project-card__desc">{project.description}</p>
                                <div className="project-card__tech">
                                    {project.tech.map(t => (
                                        <span key={t} className="project-card__tag">{t}</span>
                                    ))}
                                </div>
                            </div>

                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
