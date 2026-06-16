import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiCode } from 'react-icons/fi';
import './Projects.css';

const projects = [
  {
    title: "Let's Vote",
    description:
      "A real-time online voting application built during the Irrahub Internship Program. Features user authentication, live vote counts, and a responsive dashboard.",
    tags: ['ReactJS', 'Node.js', 'MongoDB', 'REST API'],
    year: '2020',
    featured: true,
    color: '#64ffda',
  },
  {
    title: 'Hotel Management System',
    description:
      'A full-featured hotel management information system with room booking, guest management, and billing modules.',
    tags: ['Database', 'Software Engineering', 'PHP', 'MySQL'],
    year: '2019',
    featured: true,
    color: '#00b4d8',
  },
  {
    title: 'Online Book Store',
    description:
      'E-commerce style online bookstore with product listings, cart management, user accounts, and order tracking.',
    tags: ['PHP', 'MySQL', 'HTML/CSS', 'Bootstrap'],
    year: '2020',
    featured: false,
    color: '#c792ea',
  },
  {
    title: 'Blog Platform',
    description:
      'A full-featured blog built with the Laravel framework, including authentication, CRUD posts, comments, and admin panel.',
    tags: ['Laravel', 'PHP', 'MySQL', 'Blade'],
    year: '2020',
    featured: false,
    color: '#ff6b6b',
  },
  {
    title: 'Admin Dashboard UI',
    description:
      'Responsive admin dashboard UI template built with Bootstrap 5, featuring charts, tables, and a clean dark/light layout.',
    tags: ['Bootstrap 5', 'HTML/CSS', 'JavaScript', 'UI Design'],
    year: '2020',
    featured: false,
    color: '#ffd93d',
  },
  {
    title: 'Guitar Shop',
    description:
      'An interactive guitar shop website showcasing product pages, a shopping cart, and a clean landing page.',
    tags: ['HTML', 'CSS', 'JavaScript', 'jQuery'],
    year: '2017',
    featured: false,
    color: '#64ffda',
  },
];

function ProjectCard({ project, index, inView }) {
  return (
    <motion.div
      className={`project-card ${project.featured ? 'featured' : ''}`}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: 0.1 + index * 0.1 }}
      whileHover={{ y: -6 }}
    >
      <div className="card-top">
        <FiCode className="card-icon" style={{ color: project.color }} />
        <div className="card-links">
          <span className="card-year">{project.year}</span>
        </div>
      </div>

      <h3 className="card-title" style={{ '--accent': project.color }}>
        {project.title}
      </h3>

      <p className="card-desc">{project.description}</p>

      <div className="card-tags">
        {project.tags.map((tag) => (
          <span key={tag} className="card-tag" style={{ color: project.color, borderColor: `${project.color}30` }}>
            {tag}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="projects" className="projects-section" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="section-subtitle">{"// things I've built"}</p>
          <h2 className="section-title">Projects</h2>
        </motion.div>

        <div className="projects-grid">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  );
}
