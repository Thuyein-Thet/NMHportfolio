import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import { FiArrowDown, FiGithub, FiMail, FiPhone } from 'react-icons/fi';
import './Hero.css';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: 'easeOut' },
});

export default function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="hero-bg">
        <div className="grid-lines" />
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="floating-orb"
            style={{
              left: `${10 + i * 16}%`,
              top: `${20 + (i % 3) * 25}%`,
              width: `${60 + i * 20}px`,
              height: `${60 + i * 20}px`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.08, 0.18, 0.08],
            }}
            transition={{
              duration: 4 + i,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: i * 0.5,
            }}
          />
        ))}
      </div>

      <div className="container hero-content">
        <motion.p className="hero-greeting" {...fadeUp(0.2)}>
          Hi, my name is
        </motion.p>

        <motion.h1 className="hero-name" {...fadeUp(0.4)}>
          Naing Min Htet
        </motion.h1>

        <motion.h2 className="hero-title" {...fadeUp(0.6)}>
          Full-Stack Web Developer
        </motion.h2>

        <motion.p className="hero-desc" {...fadeUp(0.8)}>
          A passionate Software Engineer from Yangon, Myanmar, specializing in building
          exceptional digital experiences with modern web technologies including{' '}
          <span className="highlight">React</span>,{' '}
          <span className="highlight">Node.js</span>, and{' '}
          <span className="highlight">Laravel</span>.
        </motion.p>

        <motion.div className="hero-actions" {...fadeUp(1.0)}>
          <Link to="projects" smooth duration={500} offset={-70} className="btn-primary">
            View My Work
          </Link>
          <a href="mailto:naingminhtet.dmy97@gmail.com" className="btn-secondary">
            Get In Touch
          </a>
        </motion.div>

        <motion.div className="hero-socials" {...fadeUp(1.2)}>
          <a href="mailto:naingminhtet.dmy97@gmail.com" className="social-link" title="Email">
            <FiMail />
          </a>
          <a href="tel:+959775150650" className="social-link" title="Phone">
            <FiPhone />
          </a>
          <a href="https://github.com" target="_blank" rel="noreferrer" className="social-link" title="GitHub">
            <FiGithub />
          </a>
        </motion.div>
      </div>

      <motion.div
        className="scroll-hint"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <Link to="about" smooth duration={500} offset={-70}>
          <FiArrowDown />
        </Link>
      </motion.div>
    </section>
  );
}
