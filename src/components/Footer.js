import { FiCode, FiHeart } from 'react-icons/fi';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-logo">
          <FiCode /> NMH
        </div>
        <p className="footer-copy">
          Built with <FiHeart className="heart" /> by Naing Min Htet &mdash; Jakarta, Indonesia
        </p>
        <p className="footer-stack">
          React &bull; Framer Motion &bull; 2024
        </p>
      </div>
    </footer>
  );
}
