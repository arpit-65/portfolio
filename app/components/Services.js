const services = [
  {
    number: '01',
    title: 'UI/UX Design',
    description:
      'Creating intuitive and visually stunning user interfaces that deliver exceptional user experiences across all platforms.',
    tags: ['Figma', 'Prototyping', 'Research'],
    icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="3" width="18" height="18" rx="2" ry="2" /><circle cx="8.5" cy="8.5" r="1.5" /><polyline points="21 15 16 10 5 21" /></svg>
    ),
  },
  {
    number: '02',
    title: 'Web Development',
    description:
      'Building fast, responsive, and scalable web applications using modern frameworks and best coding practices.',
    tags: ['React', 'Next.js', 'Node.js'],
    icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /></svg>
    ),
  },
  {
    number: '03',
    title: 'Mobile Development',
    description:
      'Developing cross-platform mobile applications that deliver native-like performance and seamless user experiences.',
    tags: ['React Native', 'Flutter', 'iOS/Android'],
    icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="5" y="2" width="14" height="20" rx="2" ry="2" /><line x1="12" y1="18" x2="12.01" y2="18" /></svg>
    ),
  },
  {
    number: '04',
    title: 'Brand Identity',
    description:
      'Crafting unique brand identities that communicate your values and resonate with your target audience effectively.',
    tags: ['Logo Design', 'Branding', 'Guidelines'],
    icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 2L2 7l10 5 10-5-10-5z" /><path d="M2 17l10 5 10-5" /><path d="M2 12l10 5 10-5" /></svg>
    ),
  },
];

export default function Services() {
  return (
    <section className="section" id="services">
      <div className="container">
        <div className="sectionHeader animateItem">
          <span className="sectionTag">What I Do</span>
          <h2 className="sectionTitle">
            Services I <span className="text-gradient">Offer</span>
          </h2>
          <p className="sectionSubtitle">
            Crafting digital experiences from concept to launch
          </p>
        </div>

        <div className="servicesGrid">
          {services.map((service) => (
            <div key={service.number} className="serviceCard animateItem">
              <div className="serviceCardNumber">{service.number}</div>
              <div className="serviceCardIcon">{service.icon}</div>
              <h3 className="serviceCardTitle">{service.title}</h3>
              <p className="serviceCardDescription">{service.description}</p>
              <div className="serviceCardTags">
                {service.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
