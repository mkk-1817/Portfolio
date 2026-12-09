import styled from 'styled-components';

export const Container = styled.section`
  margin-top: 5rem; padding: 8rem 0; border-top: 1px solid var(--border);
  .section-heading { max-width: 66rem; margin-bottom: 4rem; }
  .eyebrow { color: var(--accent); font-size: 1.3rem; font-weight: 600; letter-spacing: .1em; text-transform: uppercase; }
  h2 { margin: .8rem 0 1.2rem; font-size: clamp(3.4rem, 5vw, 5rem); }
  .section-heading > p:last-child { color: var(--text-secondary); font-size: 1.7rem; }
  .projects { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 2rem; }
  .project { position: relative; display: flex; flex-direction: column; min-width: 0; padding: 2.2rem; border: 1px solid var(--border); border-radius: .8rem; background: var(--surface); box-shadow: var(--shadow); }
  .project.featured { margin-bottom: 2rem; padding: 3rem; }
  .project-topline { display: flex; align-items: center; justify-content: space-between; gap: 1rem; min-height: 2.2rem; }
  .project-category { color: var(--accent); font-size: 1.2rem; font-weight: 600; letter-spacing: .08em; text-transform: uppercase; }
  .status { color: var(--text-secondary); font-size: 1.2rem; }
  .project-number { position: absolute; top: 2rem; right: 2rem; color: var(--text-secondary); font-size: 1.2rem; }
  h3 { margin-bottom: 1rem; font-size: 2.3rem; }
  .description, .contribution p { color: var(--text-secondary); font-size: 1.5rem; line-height: 1.65; }
  .contribution { margin: 1.8rem 0 2rem; padding-top: 1.5rem; border-top: 1px solid var(--border); }
  h4 { margin-bottom: .5rem; font-size: 1.3rem; }
  footer { margin-top: auto; }
  .tech-list { display: flex; flex-wrap: wrap; gap: .6rem; }
  .tech-list li { padding: .4rem .7rem; border: 1px solid var(--border); border-radius: .4rem; color: var(--text-secondary); font-size: 1.2rem; }
  .project-links { display: flex; flex-wrap: wrap; gap: .8rem; margin-top: 1.8rem; }
  .project-links a { display: inline-flex; align-items: center; gap: .6rem; min-height: 4rem; padding: .8rem 1.2rem; border: 1px solid var(--border); border-radius: .5rem; color: var(--text-primary); font-size: 1.3rem; }
  .project-links a:hover { border-color: var(--accent); color: var(--accent); }
  .project-links .demo-link { border-color: var(--accent); background: var(--accent); color: var(--accent-contrast); }
  .project-preview { width: 100%; height: auto; aspect-ratio: 8 / 5; object-fit: cover; border-radius: .5rem; margin: 1.5rem 0 2rem; }
  .more-projects { margin-top: 2rem; border-top: 1px solid var(--border); border-bottom: 1px solid var(--border); }
  .more-projects summary { display: flex; justify-content: space-between; padding: 1.8rem 0; color: var(--text-primary); font-weight: 600; cursor: pointer; }
  .more-projects[open] summary { color: var(--accent); }
  .more-projects .projects { padding-bottom: 2rem; }
  @media (max-width: 700px) {
    margin-top: 2rem; padding: 6rem 0;
    .projects { grid-template-columns: 1fr; }
    .project, .project.featured { padding: 1.8rem; }
    .project-number { top: 1.7rem; right: 1.7rem; }
  }
`;
