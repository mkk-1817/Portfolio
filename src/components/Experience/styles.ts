import styled from 'styled-components';

export const Container = styled.section`
  margin-top: 2rem; padding: 8rem 0; border-top: 1px solid var(--border);
  h2 { margin-bottom: 3.5rem; font-size: clamp(3.4rem, 5vw, 5rem); }
  .experience-timeline { max-width: 92rem; margin-left: .5rem; border-left: 1px solid var(--border); }
  .experience-item { position: relative; width: 100%; padding: 0 0 3rem 3rem; }
  .experience-item::before { content: ''; position: absolute; top: .6rem; left: -.5rem; width: .9rem; height: .9rem; border-radius: 50%; background: var(--accent); box-shadow: 0 0 0 .5rem var(--page); }
  .content { padding: 0 0 2.5rem; border-bottom: 1px solid var(--border); }
  .experience-item:last-child .content { border-bottom: 0; }
  .content h3 { margin-bottom: .6rem; font-size: 2.1rem; }
  .content h4 { margin-bottom: .4rem; color: var(--accent); font-size: 1.6rem; }
  .date { color: var(--text-primary); font-size: 1.3rem; font-weight: 600; }
  .location { margin-top: .2rem; color: var(--text-secondary); font-size: 1.3rem; }
  .bullets { margin: 1.2rem 0; padding-left: 1.8rem; }
  .bullets li { margin-bottom: .6rem; list-style: disc; color: var(--text-secondary); font-size: 1.5rem; line-height: 1.6; }
  .tech-tags { display: flex; flex-wrap: wrap; gap: .6rem; margin-top: 1rem; }
  .tech-tags span { padding: .35rem .7rem; border: 1px solid var(--border); border-radius: .4rem; color: var(--text-secondary); font-size: 1.2rem; }
  @media (max-width: 700px) { padding: 6rem 0; .experience-item { padding-left: 2rem; } }
`;
