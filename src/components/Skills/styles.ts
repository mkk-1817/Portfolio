import styled from 'styled-components';

export const Container = styled.section`
  margin-top: 2rem; padding: 8rem 0; border-top: 1px solid var(--border);
  h2 { margin-bottom: 2.5rem; font-size: clamp(3.4rem, 5vw, 5rem); }
  .skills-container { display: grid; grid-template-columns: minmax(16rem, .32fr) 1fr; gap: 3rem; align-items: start; }
  .skills-nav { display: flex; flex-direction: column; align-items: stretch; gap: .4rem; }
  .skill-tab { padding: 1rem 1.2rem; border: 0; border-left: 2px solid transparent; border-radius: 0; background: transparent; color: var(--text-secondary); font-size: 1.4rem; text-align: left; }
  .skill-tab:hover { color: var(--accent); }
  .skill-tab.active { border-left-color: var(--accent); background: var(--surface); color: var(--text-primary); }
  .skills-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(12rem, 1fr)); gap: 1rem; }
  .skill-card { display: flex; min-height: 8rem; align-items: center; gap: 1.2rem; padding: 1.4rem; border: 1px solid var(--border); border-radius: .6rem; background: var(--surface); }
  .skill-card img { width: 2.8rem; height: 2.8rem; object-fit: contain; }
  .skill-card p { color: var(--text-primary); font-size: 1.4rem; font-weight: 500; }
  @media (max-width: 700px) {
    margin-top: 2rem; padding: 6rem 0;
    .skills-container { grid-template-columns: 1fr; gap: 1.5rem; }
    .skills-nav { flex-direction: row; overflow-x: auto; }
    .skill-tab { flex: 0 0 auto; border-left: 0; border-bottom: 2px solid transparent; }
    .skill-tab.active { border-bottom-color: var(--accent); }
    .skills-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  }
`;
