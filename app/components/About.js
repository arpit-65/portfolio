'use client';

import { useEffect, useRef } from 'react';

const skills = [
  { name: 'UI/UX Design', percent: 92 },
  { name: 'Frontend Development', percent: 88 },
  { name: 'React / Next.js', percent: 85 },
  { name: 'Node.js / Backend', percent: 78 },
  { name: 'Motion / Animation', percent: 80 },
];

const info = [
  { label: 'Name', value: 'Arpit' },
  { label: 'Email', value: 'arpit@email.com' },
  { label: 'Location', value: 'India' },
  { label: 'Experience', value: '5+ Years' },
];

export default function About() {
  const skillsRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const bars = skillsRef.current?.querySelectorAll('[data-progress]');
            bars?.forEach((bar) => {
              bar.style.width = bar.getAttribute('data-progress') + '%';
            });

            // Add animated class to animate items
            entry.target.querySelectorAll('.animateItem').forEach((el) => {
              el.classList.add('animated');
            });
          }
        });
      },
      { threshold: 0.2 }
    );

    const section = document.getElementById('about');
    if (section) observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="about section" id="about">
      <div className="container">
        <div className="sectionHeader animateItem">
          <span className="sectionTag">About Me</span>
          <h2 className="sectionTitle">
            Turning Complex Problems Into{' '}
            <span className="text-gradient">Simple Designs</span>
          </h2>
        </div>

        <div className="aboutGrid">
          <div className="aboutContent animateItem">
            <p className="aboutText">
              I&apos;m a passionate creative developer with over 5 years of
              experience in building digital products. I specialize in creating
              beautiful, functional, and user-centered digital experiences.
            </p>
            <p className="aboutText">
              My approach combines clean code with stunning visuals to deliver
              websites and applications that not only look amazing but perform
              flawlessly. Every pixel matters, and every line of code serves a
              purpose.
            </p>

            <div className="aboutInfoGrid">
              {info.map((item) => (
                <div key={item.label} className="aboutInfoItem">
                  <span className="aboutInfoLabel">{item.label}</span>
                  <span className="aboutInfoValue">{item.value}</span>
                </div>
              ))}
            </div>

            <a href="#contact" className="btn btnPrimary">
              <span>Download CV</span>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" /></svg>
            </a>
          </div>

          <div className="aboutSkills animateItem" ref={skillsRef}>
            <h3 className="aboutSkillsTitle">My Skills</h3>
            <div className="skillsList">
              {skills.map((skill) => (
                <div key={skill.name} className="skillItem">
                  <div className="skillHeader">
                    <span className="skillName">{skill.name}</span>
                    <span className="skillPercent">{skill.percent}%</span>
                  </div>
                  <div className="skillBar">
                    <div
                      className="skillProgress"
                      data-progress={skill.percent}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
