import { HashLink } from 'react-router-hash-link';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { Container } from './styles';
import linkedin from '../../assets/linkedin.svg';
import githubIcon from '../../assets/github.svg';
import whatsapp from '../../assets/whatsapp.svg';
import instagramIcon from '../../assets/instagram.svg';

export function Footer() {
  const reducedMotion = useReducedMotion();
  const phone = process.env.REACT_APP_PHONE_NUMBER || '+919092723034';
  const whatsappUrl = `https://api.whatsapp.com/send/?phone=${encodeURIComponent(phone)}&text=Hello%20Karthik%2C%20I%20found%20your%20portfolio.`;
  return (
    <Container className="footer">
      <HashLink smooth={!reducedMotion} to="#home" className="logo">KK<span>.</span></HashLink>
      <p>© {new Date().getFullYear()} Karthik Krishna M. Built with React & TypeScript.</p>
      <div className="social-media" aria-label="Social profiles">
        <a href="https://www.linkedin.com/in/karthik-krishna-m/" target="_blank" rel="noreferrer" aria-label="LinkedIn (opens in a new tab)"><img src={linkedin} alt="" /></a>
        <a href="https://github.com/mkk-1817/" target="_blank" rel="noreferrer" aria-label="GitHub (opens in a new tab)"><img src={githubIcon} alt="" /></a>
        <a href={whatsappUrl} target="_blank" rel="noreferrer" aria-label="WhatsApp (opens in a new tab)"><img src={whatsapp} alt="" /></a>
        <a href="https://www.instagram.com/_karthi18_" target="_blank" rel="noreferrer" aria-label="Instagram (opens in a new tab)"><img src={instagramIcon} alt="" /></a>
      </div>
    </Container>
  );
}
