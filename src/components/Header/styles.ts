import styled from 'styled-components';

export const Container = styled.header`
  position: sticky; top: 0; z-index: 1000;
  width: min(100% - 6rem, 118rem); height: 7.2rem; margin: 0 auto -7.2rem;
  display: flex; align-items: center; justify-content: space-between; gap: 2.4rem;
  border-bottom: 1px solid var(--border); background: var(--page);
  .logo { min-width: 5rem; font-size: 2rem; }
  .logo span { color: var(--accent); }
  nav { display: flex; align-items: center; gap: clamp(1.4rem, 2.4vw, 3rem); }
  nav a { color: var(--text-secondary); font-size: 1.4rem; font-weight: 500; }
  nav a:hover, nav a.active { color: var(--accent); }
  .header-actions { display: flex; align-items: center; gap: .8rem; }
  .text-action, .theme-toggle, .menu {
    min-height: 4rem; padding: .7rem 1.2rem; background: transparent; color: var(--text-primary);
    border: 1px solid var(--border); border-radius: .6rem; font-size: 1.4rem;
  }
  .theme-toggle { width: 4rem; padding: .4rem; font-size: 1.8rem; }
  .text-action:hover, .theme-toggle:hover { border-color: var(--accent); color: var(--accent); }
  .menu { display: none; width: 4.4rem; padding: 1rem; }
  .menu span { position: relative; display: block; width: 2rem; height: 2px; margin: auto; background: currentColor; }
  .menu span::before, .menu span::after { content: ''; position: absolute; left: 0; width: 2rem; height: 2px; background: currentColor; transition: transform var(--transition); }
  .menu span::before { top: -.6rem; }
  .menu span::after { top: .6rem; }
  .menu.active span { background: transparent; }
  .menu.active span::before { top: 0; transform: rotate(45deg); }
  .menu.active span::after { top: 0; transform: rotate(-45deg); }
  @media (max-width: 900px) {
    width: min(100% - 3.2rem, 118rem); height: 6.4rem; margin-bottom: -6.4rem; gap: .8rem;
    nav {
      position: absolute; top: calc(100% - 1px); left: -1.6rem; right: -1.6rem;
      display: flex; flex-direction: column; align-items: stretch; gap: 0;
      padding: 1rem 1.6rem 1.6rem; border-bottom: 1px solid var(--border);
      background: var(--page); visibility: hidden; opacity: 0; transform: translateY(-.8rem);
      transition: opacity var(--transition), transform var(--transition), visibility var(--transition);
    }
    nav.active { visibility: visible; opacity: 1; transform: translateY(0); }
    nav a { padding: 1.2rem .4rem; border-bottom: 1px solid var(--border); font-size: 1.6rem; }
    .menu { display: block; }
  }
  @media (max-width: 420px) {
    width: min(100% - 2.4rem, 118rem);
    .header-actions { gap: .5rem; }
    .text-action, .theme-toggle { min-height: 3.8rem; }
  }
`;
