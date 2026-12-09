import { Container } from './styles';
import portrait from '../../assets/portrait.webp';

export function About() {
  return (
    <Container id="about" aria-labelledby="about-title">
      <div className="about-text">
        <h2 id="about-title">A little about me</h2>
        <p className="bio">I’m a full-stack developer with an integrated M.Sc. in Decision and Computing Sciences from Coimbatore Institute of Technology. I build web applications, connect AI and retrieval systems to real workflows, and develop cloud backends.</p>
        <div className="info-card">
          <h3>Education</h3>
          <h4>M.Sc. Decision and Computing Sciences</h4>
          <p className="meta">Coimbatore Institute of Technology · 2021–2026 · Completed</p>
          <div className="cgpa-badge"><span>CGPA:</span> <strong>8.63 / 10</strong></div>
        </div>
        <div className="info-card">
          <h3>Leadership & achievements</h3>
          <div className="activity-item">
            <h4>Placement Coordinator</h4>
            <p className="meta">2025–2026</p>
            <p>Facilitated high-volume recruitment drives and coordinated between hiring partners and the department.</p>
          </div>
          <ul className="achievements-list">
            <li className="achievement-pill"><strong className="pill-badge">Top 10 finalist</strong><span>Hyperverge & SenseAI Hackathon (2025) — real-time multilingual AI feedback</span></li>
            <li className="achievement-pill"><strong className="pill-badge">Selected</strong><span>redBus Data Decode Hackathon (2025) — 15-day demand forecasting ML</span></li>
            <li className="achievement-pill"><strong className="pill-badge">Certified</strong><span>Lean Six Sigma Yellow Belt — Grant Thornton (Pragyan 23)</span></li>
          </ul>
        </div>
      </div>
      <div className="about-image">
        <div className="image-wrapper"><img src={portrait} width={840} height={982} alt="Karthik Krishna" loading="lazy" decoding="async" /></div>
      </div>
    </Container>
  );
}
