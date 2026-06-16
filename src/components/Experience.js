import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiAward, FiBookOpen, FiCode } from 'react-icons/fi';
import './Experience.css';

const experiences = [
  {
    icon: <FiCode />,
    title: 'Full-Stack Developer Intern',
    org: 'Irrahub Internship Program',
    year: '2020',
    type: 'internship',
    desc: "Developed 'Let's Vote' – a real-time voting application using ReactJS and Node.js as the final year group project. Gained hands-on experience with modern JavaScript frameworks and agile collaboration.",
    color: '#64ffda',
  },
  {
    icon: <FiAward />,
    title: 'Professional Web Development',
    org: 'Fairway Technology',
    year: '2020',
    type: 'course',
    desc: 'Completed an intensive professional web development course covering modern frontend and backend practices, project workflows, and industry standards.',
    color: '#00b4d8',
  },
  {
    icon: <FiAward />,
    title: 'Front-end Libraries Certification',
    org: 'freeCodeCamp',
    year: '2020',
    type: 'certification',
    desc: 'Earned a 300-hour Front-End Libraries Certification covering React, Redux, Bootstrap, jQuery, Sass, and more through project-based learning.',
    color: '#c792ea',
  },
  {
    icon: <FiBookOpen />,
    title: 'Web Basic Course',
    org: 'Logic Union',
    year: '2018',
    type: 'course',
    desc: 'Completed a foundational web development course covering HTML, CSS, JavaScript, and the basics of building responsive web pages.',
    color: '#ffd93d',
  },
];

export default function Experience() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="experience" className="experience-section" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="section-subtitle">{'// my journey'}</p>
          <h2 className="section-title">Experience & Training</h2>
        </motion.div>

        <div className="timeline">
          {experiences.map((exp, i) => (
            <motion.div
              key={exp.title}
              className="timeline-item"
              initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + i * 0.15 }}
            >
              <div className="timeline-connector">
                <motion.div
                  className="timeline-dot"
                  style={{ background: exp.color, boxShadow: `0 0 12px ${exp.color}` }}
                  initial={{ scale: 0 }}
                  animate={inView ? { scale: 1 } : {}}
                  transition={{ delay: 0.4 + i * 0.15, type: 'spring' }}
                />
              </div>

              <motion.div
                className="timeline-card"
                whileHover={{ scale: 1.02, borderColor: exp.color }}
              >
                <div className="tcard-header">
                  <span className="tcard-icon" style={{ color: exp.color }}>{exp.icon}</span>
                  <span className="tcard-type" style={{ color: exp.color }}>
                    {exp.type}
                  </span>
                  <span className="tcard-year">{exp.year}</span>
                </div>
                <h3 className="tcard-title">{exp.title}</h3>
                <p className="tcard-org">{exp.org}</p>
                <p className="tcard-desc">{exp.desc}</p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
