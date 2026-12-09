import styled from 'styled-components';

export const Container = styled.section`
  margin-top: 2rem; padding: 8rem 0; border-top: 1px solid var(--border);
  header { max-width: 70rem; }
  header h2 { margin-bottom: 1.5rem; font-size: clamp(3.4rem, 5vw, 5rem); }
  header p { color: var(--text-secondary); font-size: 1.7rem; }
  .contacts { display: flex; flex-wrap: wrap; gap: 2rem; margin-top: 2.5rem; }
  .contacts > div { display: flex; align-items: center; gap: 1rem; }
  .contacts img { width: 2rem; height: 2rem; filter: var(--icon-filter, none); }
  .contacts a { color: var(--text-primary); font-size: 1.5rem; }
  .contacts a:hover { color: var(--accent); }
  @media (max-width: 600px) { padding: 6rem 0; .contacts { flex-direction: column; gap: 1.5rem; } }
`;
