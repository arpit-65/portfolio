const projects = [
  {
    title: 'E-Commerce Dashboard',
    category: 'Web Design',
    description: 'A modern dashboard interface with real-time analytics and beautiful data visualization.',
    gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    large: true,
    icon: <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1"><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 9h18" /><path d="M9 21V9" /></svg>,
  },
  {
    title: 'Fitness Tracker',
    category: 'Mobile App',
    description: 'Health & fitness app with personalized workout plans.',
    gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    large: false,
    icon: <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1"><rect x="5" y="2" width="14" height="20" rx="2" /><line x1="12" y1="18" x2="12.01" y2="18" /></svg>,
  },
  {
    title: 'Brand Refresh',
    category: 'Branding',
    description: 'Complete brand identity redesign for a tech startup.',
    gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    large: false,
    icon: <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1"><path d="M12 2L2 7l10 5 10-5-10-5z" /><path d="M2 17l10 5 10-5" /><path d="M2 12l10 5 10-5" /></svg>,
  },
  {
    title: 'SaaS Platform',
    category: 'Landing Page',
    description: 'High-converting landing page with micro-animations and stunning visuals.',
    gradient: 'linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)',
    large: true,
    icon: <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1"><circle cx="12" cy="12" r="10" /><polygon points="10 8 16 12 10 16 10 8" /></svg>,
  },
];

export default function Portfolio() {
  return (
    <section className="portfolio section" id="portfolio">
      <div className="container">
        <div className="sectionHeader animateItem">
          <span className="sectionTag">My Work</span>
          <h2 className="sectionTitle">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <p className="sectionSubtitle">
            A selection of my recent creative work
          </p>
        </div>

        <div className="portfolioGrid">
          {projects.map((project) => (
            <div
              key={project.title}
              className={`portfolioItem animateItem ${project.large ? 'portfolioItemLarge' : ''}`}
            >
              <div className="portfolioItemInner">
                <div
                  className="portfolioItemImage"
                  style={{ background: project.gradient }}
                >
                  <div className="portfolioItemPlaceholder">
                    {project.icon}
                  </div>
                </div>
                <div className="portfolioItemOverlay">
                  <div className="portfolioItemContent">
                    <span className="portfolioItemCategory">
                      {project.category}
                    </span>
                    <h3 className="portfolioItemTitle">{project.title}</h3>
                    <p className="portfolioItemDesc">{project.description}</p>
                    <a href="#" className="portfolioItemLink">
                      View Project
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M7 17L17 7M17 7H7M17 7V17" /></svg>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
