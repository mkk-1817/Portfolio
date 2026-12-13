import styled from 'styled-components';

export const Container = styled.section`
  min-height: min(82rem, 100svh); padding: 14rem 0 9rem;
  display: grid; grid-template-columns: minmax(0, 1.1fr) minmax(28rem, .9fr);
  align-items: center; gap: clamp(4rem, 8vw, 10rem);
  .hero-text { max-width: 70rem; }
  .eyebrow { display: flex; align-items: center; gap: 1rem; margin-bottom: 2rem; color: var(--text-secondary); font-size: 1.4rem; font-weight: 600; letter-spacing: .08em; text-transform: uppercase; }
  .eyebrow span { width: .8rem; height: .8rem; border-radius: 50%; background: var(--accent); }
  h1 { max-width: 78rem; margin-bottom: 2.4rem; font-size: clamp(4.4rem, 6.2vw, 7.6rem); line-height: 1.02; letter-spacing: -.065em; }
  .description { max-width: 58rem; color: var(--text-secondary); font-size: clamp(1.7rem, 2vw, 2rem); line-height: 1.65; }
  .primary-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 1rem; margin-top: 3rem; }
  .primary-actions .button { min-height: 4.8rem; }
  .primary-actions .button.primary { background: var(--accent); color: var(--accent-contrast); }
  .primary-actions .button.secondary { color: var(--text-primary); background: transparent; border-color: var(--border); }
  .primary-actions .button.secondary:hover, .resume-link:hover { border-color: var(--accent); color: var(--accent); }
  .resume-link { display: inline-flex; gap: .7rem; padding: 1rem .8rem; border: 1px solid transparent; color: var(--text-secondary); font-size: 1.4rem; }
  .proof-points { display: flex; flex-wrap: wrap; gap: 3rem; margin-top: 4.5rem; padding-top: 2.2rem; border-top: 1px solid var(--border); }
  .proof-points div { display: flex; align-items: baseline; gap: .8rem; }
  .proof-points strong { color: var(--accent); font-size: 2.5rem; letter-spacing: -.05em; }
  .proof-points span { max-width: 13rem; color: var(--text-secondary); font-size: 1.3rem; line-height: 1.35; }
  .social-media { display: flex; gap: 1.6rem; margin-top: 2.6rem; }
  .social-media a { display: grid; width: 3.6rem; height: 3.6rem; place-items: center; border: 1px solid var(--border); border-radius: 50%; }
  .social-media a:hover { border-color: var(--accent); transform: translateY(-2px); }
  .social-media img { width: 1.9rem; height: 1.9rem; object-fit: contain; filter: none; }
  .hero-image { position: relative; justify-self: end; width: min(100%, 46rem); }
  .hero-image::before { content: ''; position: absolute; z-index: -1; inset: 12% -8% -8% 14%; background: var(--surface-muted); border-radius: 46% 46% .8rem .8rem; }
  .hero-image img { display: block; width: 100%; height: auto; object-fit: contain; }
  .image-caption { position: absolute; right: -2rem; bottom: 3rem; padding: .8rem 1.2rem; background: var(--surface); color: var(--text-secondary); border: 1px solid var(--border); font-size: 1.2rem; letter-spacing: .04em; }
  @media (max-width: 900px) {
    min-height: auto; padding: 14rem 0 8rem; grid-template-columns: 1fr; gap: 4rem;
    .hero-image { width: min(76%, 38rem); justify-self: center; grid-row: 1; }
    .hero-text { max-width: 75rem; }
  }
  @media (max-width: 600px) {
    padding: 11rem 0 6rem; gap: 3rem;
    h1 { font-size: clamp(4rem, 12vw, 5.8rem); }
    .hero-image { width: min(78%, 30rem); }
    .image-caption { right: -1rem; bottom: 1rem; }
    .primary-actions { align-items: stretch; }
    .primary-actions .button { flex: 1 1 100%; }
    .resume-link { justify-content: center; }
    .proof-points { gap: 1.8rem; }
    .proof-points div { flex-direction: column; gap: .3rem; }
  }
`;
