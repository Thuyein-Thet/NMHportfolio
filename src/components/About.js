import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { FiMapPin, FiMail, FiPhone, FiUser } from 'react-icons/fi';
import './About.css';

const info = [
  { icon: <FiUser />, label: 'Name', value: 'Naing Min Htet' },
  { icon: <FiMapPin />, label: 'Location', value: 'Jakarta, Indonesia' },
  { icon: <FiMail />, label: 'Email', value: 'naingminhtet.dmy97@gmail.com' },
  { icon: <FiPhone />, label: 'Phone', value: '+959 775 150 650, +6282264684109' },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className="about-section" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="section-subtitle">{'// who I am'}</p>
          <h2 className="section-title">About Me</h2>
        </motion.div>

        <div className="about-grid">
          <motion.div
            className="about-text"
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="terminal-card">
              <div className="terminal-header">
                <span className="dot red" />
                <span className="dot yellow" />
                <span className="dot green" />
                <span className="terminal-title">about.js</span>
              </div>
              <div className="terminal-body">
                <p><span className="kw">const</span> <span className="var">developer</span> = {'{'}</p>
                <p className="indent"><span className="key">name</span>: <span className="str">"Naing Min Htet"</span>,</p>
                <p className="indent"><span className="key">role</span>: <span className="str">"Full-Stack Web Developer"</span>,</p>
                <p className="indent"><span className="key">education</span>: <span className="str">"B.C.Sc (Software Engineering)"</span>,</p>
                <p className="indent"><span className="key">university</span>: <span className="str">"UCSY, Yangon"</span>,</p>
                <p className="indent"><span className="key">passion</span>: <span className="str">"Building great web apps"</span>,</p>
                <p className="indent"><span className="key">languages</span>: [<span className="str">"Burmese"</span>, <span className="str">"English"</span>],</p>
                <p>{'}'};</p>
              </div>
            </div>

            <p className="about-bio">
              I'm a Software Engineering graduate from the University of Computer Studies, Yangon.
              I love crafting clean, efficient code and turning ideas into real-world web applications.
              With hands-on experience across front-end and back-end technologies, I thrive on building
              products that are both functional and delightful to use.
            </p>
            <p className="about-bio">
              I've completed professional web development training at Fairway Technology and
              participated in the Irrahub Internship Program, where I built production-ready
              applications using React and Node.js.
            </p>
          </motion.div>

          <motion.div
            className="about-info"
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            <div className="info-cards">
              {info.map((item, i) => (
                <motion.div
                  key={item.label}
                  className="info-card"
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.5 + i * 0.1 }}
                >
                  <span className="info-icon">{item.icon}</span>
                  <div>
                    <p className="info-label">{item.label}</p>
                    <p className="info-value">{item.value}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="education-card">
              <h3 className="edu-title">Education</h3>
              <div className="edu-item">
                <div className="edu-dot" />
                <div>
                  <p className="edu-degree">B.C.Sc – Software Engineering</p>
                  <p className="edu-school">University of Computer Studies, Yangon</p>
                  <p className="edu-year">Expected 2021</p>
                </div>
              </div>
              <div className="edu-item">
                <div className="edu-dot" />
                <div>
                  <p className="edu-degree">High School Certificate</p>
                  <p className="edu-school">Distinction in Biology</p>
                  <p className="edu-year">2014</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
