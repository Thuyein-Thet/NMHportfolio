import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import './Skills.css';

const skillGroups = [
  {
    category: 'Frontend',
    color: '#64ffda',
    skills: [
      { name: 'HTML / CSS', level: 95 },
      { name: 'JavaScript', level: 88 },
      { name: 'ReactJS', level: 85 },
      { name: 'Bootstrap 5', level: 90 },
      { name: 'jQuery', level: 80 },
    ],
  },
  {
    category: 'Backend',
    color: '#00b4d8',
    skills: [
      { name: 'PHP', level: 82 },
      { name: 'Laravel', level: 80 },
      { name: 'Node.js', level: 78 },
      { name: 'MySQL', level: 85 },
    ],
  },
  {
    category: 'Tools & Others',
    color: '#c792ea',
    skills: [
      { name: 'Git / GitHub', level: 80 },
      { name: 'Google Tools', level: 90 },
      { name: 'Office Suite', level: 92 },
      { name: 'REST APIs', level: 78 },
    ],
  },
];

const techTags = [
  'HTML5', 'CSS3', 'JavaScript', 'ReactJS', 'Node.js',
  'PHP', 'Laravel', 'MySQL', 'Bootstrap', 'jQuery',
  'Git', 'REST API', 'Responsive Design', 'UI/UX',
];

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="skills" className="skills-section" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="section-subtitle">{'// what I work with'}</p>
          <h2 className="section-title">Skills & Technologies</h2>
        </motion.div>

        <div className="skills-grid">
          {skillGroups.map((group, gi) => (
            <motion.div
              key={group.category}
              className="skill-group"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + gi * 0.15 }}
            >
              <h3 className="group-title" style={{ color: group.color }}>
                {group.category}
              </h3>
              <div className="skill-bars">
                {group.skills.map((skill, si) => (
                  <div key={skill.name} className="skill-bar-item">
                    <div className="skill-bar-header">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-level" style={{ color: group.color }}>
                        {skill.level}%
                      </span>
                    </div>
                    <div className="skill-track">
                      <motion.div
                        className="skill-fill"
                        style={{ background: group.color }}
                        initial={{ width: 0 }}
                        animate={inView ? { width: `${skill.level}%` } : {}}
                        transition={{ duration: 1, delay: 0.5 + gi * 0.15 + si * 0.1, ease: 'easeOut' }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="tech-tags"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 1 }}
        >
          <p className="tags-label">Tech I've worked with:</p>
          <div className="tags-wrap">
            {techTags.map((tag, i) => (
              <motion.span
                key={tag}
                className="tech-tag"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 1 + i * 0.06 }}
                whileHover={{ scale: 1.1, borderColor: 'var(--primary)' }}
              >
                {tag}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
