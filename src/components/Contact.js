import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiMail, FiPhone, FiMapPin, FiSend } from 'react-icons/fi';
import './Contact.css';

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="contact" className="contact-section" ref={ref}>
      <div className="container">
        <motion.div
          className="contact-inner"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className="section-subtitle">{"// let's connect"}</p>
          <h2 className="section-title">Get In Touch</h2>

          <p className="contact-intro">
            I'm currently open to new opportunities. Whether you have a project in mind,
            a question, or just want to say hi — my inbox is always open!
          </p>

          <div className="contact-grid">
            <motion.div
              className="contact-info"
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.3 }}
            >
              <div className="contact-detail">
                <span className="cd-icon"><FiMail /></span>
                <div>
                  <p className="cd-label">Email</p>
                  <a href="mailto:naingminhtet.dmy97@gmail.com" className="cd-value">
                    naingminhtet.dmy97@gmail.com
                  </a>
                </div>
              </div>

              <div className="contact-detail">
                <span className="cd-icon"><FiPhone /></span>
                <div>
                  <p className="cd-label">Phone</p>
                  <a href="tel:+959775150650" className="cd-value">
                    +959 775 150 650, +6282264684109
                  </a>
                </div>
              </div>

              <div className="contact-detail">
                <span className="cd-icon"><FiMapPin /></span>
                <div>
                  <p className="cd-label">Location</p>
                  <p className="cd-value">Jakarta, Indonesia</p>
                </div>
              </div>

              <motion.a
                href="mailto:naingminhtet.dmy97@gmail.com"
                className="cta-btn"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.98 }}
              >
                <FiSend /> Say Hello
              </motion.a>
            </motion.div>

            <motion.div
              className="contact-card-visual"
              initial={{ opacity: 0, x: 30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.5 }}
            >
              <div className="vcf-card">
                <div className="vcf-top">
                  <div className="vcf-avatar">NMH</div>
                  <div>
                    <p className="vcf-name">Naing Min Htet</p>
                    <p className="vcf-role">Full-Stack Web Developer</p>
                  </div>
                </div>
                <div className="vcf-divider" />
                <div className="vcf-detail">
                  <span className="vcf-key">university</span>
                  <span className="vcf-val">UCSY, Yangon</span>
                </div>
                <div className="vcf-detail">
                  <span className="vcf-key">stack</span>
                  <span className="vcf-val">React · Node · Laravel</span>
                </div>
                <div className="vcf-detail">
                  <span className="vcf-key">status</span>
                  <span className="vcf-val vcf-available">Available for work</span>
                </div>
                <div className="vcf-detail">
                  <span className="vcf-key">languages</span>
                  <span className="vcf-val">Burmese (native) · English</span>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
