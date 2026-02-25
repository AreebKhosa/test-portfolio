import './Skills.css';
import useScrollAnimation from '../hooks/useScrollAnimation';

const categories = [
    {
        name: 'Development',
        icon: '⚡',
        skills: ['React', 'Express.js', 'Python', 'SQL'],
    },
    {
        name: 'Automation & Data',
        icon: '🤖',
        skills: ['Web Automation', 'Statistics', 'Excel / Data Analysis'],
    },
];

export default function Skills() {
    const headingRef = useScrollAnimation();
    const gridRef = useScrollAnimation();
    const badgeRef = useScrollAnimation();

    return (
        <section id="skills" className="skills section">
            <div className="container">
                <div className="anim-fade-up" ref={headingRef}>
                    <p className="section-label">What I know</p>
                    <h2 className="section-title">Skills</h2>
                    <div className="divider" />
                </div>

                <div className="skills__grid anim-stagger" ref={gridRef}>
                    {categories.map(cat => (
                        <div key={cat.name} className="skills__card">
                            <div className="skills__card-header">
                                <span className="skills__icon">{cat.icon}</span>
                                <h3 className="skills__category">{cat.name}</h3>
                            </div>
                            <ul className="skills__list">
                                {cat.skills.map(skill => (
                                    <li key={skill} className="skills__item">
                                        <span className="skills__check">✓</span>
                                        {skill}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                <div className="skills__badges anim-fade-up" ref={badgeRef}>
                    {['React', 'Express', 'SQL', 'Python', 'Automation', 'Statistics', 'Excel'].map(b => (
                        <span key={b} className="skills__badge">{b}</span>
                    ))}
                </div>
            </div>
        </section>
    );
}
