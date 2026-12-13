import styled from 'styled-components';

export const Container = styled.footer`
  width: min(100% - 6rem, 118rem); margin: 2rem auto 0; padding: 2.4rem 0;
  display: flex; align-items: center; justify-content: space-between; gap: 2rem;
  border-top: 1px solid var(--border);
  .logo { font-size: 1.8rem; }
  p { color: var(--text-secondary); font-size: 1.3rem; }
  .social-media { display: flex; align-items: center; gap: 1rem; }
  .social-media a { display: grid; width: 3.6rem; height: 3.6rem; place-items: center; border: 1px solid var(--border); border-radius: 50%; }
  .social-media a:hover { border-color: var(--accent); transform: translateY(-2px); }
  .social-media img { width: 1.9rem; height: 1.9rem; object-fit: contain; filter: none; }
  @media (max-width: 700px) {
    width: min(100% - 3.2rem, 118rem); flex-direction: column; padding: 2.4rem 0; text-align: center;
  }
`;
