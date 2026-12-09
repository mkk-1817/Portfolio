import { Container } from './styles';
import Illustration from '../../assets/hero-illustration.webp';
import Resume from '../../assets/Karthik_Krishna_M_Resume.pdf';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { NavHashLink } from 'react-router-hash-link';
import linkedin from '../../assets/linkedin.svg';
import githubIcon from '../../assets/github.svg';
import whatsapp from '../../assets/whatsapp.svg';
import instagram from '../../assets/instagram.svg';

export function Hero() {
  const reducedMotion = useReducedMotion();
  const phoneNumber = process.env.REACT_APP_PHONE_NUMBER || '+919092723034';
  const whatsappUrl = `https://api.whatsapp.com/send/?phone=${encodeURIComponent(phoneNumber)}&text=Hello%20Karthik%2C%20I%20found%20your%20portfolio.`;

  return (
    <Container id="home" aria-labelledby="hero-title">
      <div className="hero-text">
        <p className="eyebrow"><span /> Software engineer · freelance projects</p>
        <h1 id="hero-title">Karthik Krishna M</h1>
        <p className="description">Alongside my software engineering role, I take on freelance projects for startups and small businesses, building web apps, data tools, and practical AI features from first version through deployment.</p>
        <div className="primary-actions">
          <NavHashLink smooth={!reducedMotion} to="#project" className="button primary">Explore selected work <span aria-hidden="true">↘</span></NavHashLink>
          <NavHashLink smooth={!reducedMotion} to="#contact" className="button secondary">Let’s talk</NavHashLink>
          <a href={Resume} download="Karthik_Krishna_M_Resume.pdf" className="resume-link">Download résumé <span aria-hidden="true">↓</span></a>
        </div>
        <div className="proof-points" aria-label="Selected results">
          <div><strong>40%</strong><span>faster demo preparation</span></div>
          <div><strong>35%</strong><span>faster API response times</span></div>
        </div>
        <div className="social-media" aria-label="Social profiles">
          <a href="https://www.linkedin.com/in/karthik-krishna-m/" target="_blank" rel="noreferrer" aria-label="LinkedIn (opens in a new tab)"><img src={linkedin} alt="" /></a>
          <a href="https://github.com/mkk-1817/" target="_blank" rel="noreferrer" aria-label="GitHub (opens in a new tab)"><img src={githubIcon} alt="" /></a>
          <a href={whatsappUrl} target="_blank" rel="noreferrer" aria-label="WhatsApp (opens in a new tab)"><img src={whatsapp} alt="" /></a>
          <a href="https://www.instagram.com/_karthi18_" target="_blank" rel="noreferrer" aria-label="Instagram (opens in a new tab)"><img src={instagram} alt="" /></a>
        </div>
      </div>
      <div className="hero-image" aria-hidden="true">
        <img src={Illustration} width={1000} height={1000} alt="" fetchPriority="high" decoding="async" />
        <span className="image-caption">Code · data · product</span>
      </div>
    </Container>
  );
}
