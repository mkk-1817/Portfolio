import styled from 'styled-components';

export const Container = styled.section`
  margin-top: 2rem; padding: 8rem 0; border-top: 1px solid var(--border);
  display: grid; grid-template-columns: minmax(0, 1.15fr) minmax(26rem, .85fr); gap: clamp(3rem, 7vw, 8rem); align-items: start;
  .about-text h2 { margin-bottom: 2rem; font-size: clamp(3.4rem, 5vw, 5rem); }
  .bio { max-width: 70rem; margin-bottom: 3rem; color: var(--text-secondary); font-size: 1.7rem; line-height: 1.7; }
  .info-card { margin-bottom: 1.5rem; padding: 2rem 0; border-top: 1px solid var(--border); }
  .info-card h3 { margin-bottom: 1rem; font-size: 1.8rem; }
  .info-card h4 { margin-bottom: .5rem; font-size: 1.6rem; }
  .info-card p.meta { margin-bottom: .8rem; color: var(--text-secondary); font-size: 1.4rem; }
  .info-card p { color: var(--text-secondary); font-size: 1.5rem; line-height: 1.6; }
  .cgpa-badge { display: inline-flex; gap: .7rem; align-items: center; color: var(--text-secondary); font-size: 1.4rem; }
  .cgpa-badge strong { color: var(--accent); }
  .activity-item { margin-bottom: 1.6rem; }
  .achievements-list { display: grid; gap: 1rem; margin-top: 1.5rem; }
  .achievement-pill { display: flex; align-items: flex-start; gap: 1rem; color: var(--text-secondary); font-size: 1.4rem; line-height: 1.5; }
  .pill-badge { flex: 0 0 auto; color: var(--accent); font-size: 1.2rem; font-weight: 600; }
  .about-image { position: sticky; top: 10rem; display: flex; justify-content: center; padding-top: 1rem; }
  .image-wrapper { width: min(100%, 38rem); overflow: hidden; border-radius: .8rem; background: var(--surface-muted); }
  .image-wrapper img { display: block; width: 100%; height: auto; }
  @media (max-width: 850px) {
    padding: 6rem 0; grid-template-columns: 1fr; gap: 3rem;
    .about-image { position: static; grid-row: 1; justify-content: flex-start; }
    .image-wrapper { width: min(72%, 30rem); }
  }
`;
