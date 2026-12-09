import { createGlobalStyle } from "styled-components";

export const GlobalStyle = createGlobalStyle`
  :root {
    --page: #f6f4ef;
    --surface: #fffefa;
    --surface-muted: #eeece5;
    --text-primary: #1c2523;
    --text-secondary: #56635e;
    --accent: #b94d32;
    --accent-contrast: #fffefa;
    --border: #d9d8cf;
    --icon-filter: none;
    --shadow: 0 1.6rem 4rem rgba(37, 43, 39, .07);
    --transition: 180ms ease;
    scroll-padding-top: 10rem;
  }

  :root.dark {
    --page: #151a19;
    --surface: #1d2422;
    --surface-muted: #242c29;
    --text-primary: #f1f0e9;
    --text-secondary: #b6c0b9;
    --accent: #e18a69;
    --accent-contrast: #1d2422;
    --border: #39433f;
    --icon-filter: brightness(0) invert(1);
    --shadow: 0 1.6rem 4rem rgba(0, 0, 0, .18);
  }

  * { margin: 0; padding: 0; box-sizing: border-box; }
  html { font-size: 62.5%; scroll-behavior: smooth; }
  body {
    min-width: 32rem;
    overflow-x: hidden;
    background: var(--page);
    color: var(--text-primary);
    font: 400 1.6rem/1.6 'Instrument Sans', sans-serif;
    -webkit-font-smoothing: antialiased;
    transition: background var(--transition), color var(--transition);
  }
  body, input, textarea, button { font-family: 'Instrument Sans', sans-serif; }
  h1, h2, h3, h4, h5, h6 { font-weight: 600; letter-spacing: -.035em; line-height: 1.15; }
  ul, li { list-style: none; }
  a { color: inherit; text-decoration: none; transition: color var(--transition), background var(--transition), border-color var(--transition); }
  :is(a, button, input, textarea, summary):focus-visible { outline: 3px solid var(--accent); outline-offset: 4px; }
  .skip-link {
    position: fixed; top: 1rem; left: 1rem; z-index: 4000;
    padding: 1rem 1.5rem; color: var(--accent-contrast); background: var(--accent);
    border-radius: .6rem; transform: translateY(-200%);
  }
  .skip-link:focus { transform: translateY(0); }
  button, .button {
    display: inline-flex; align-items: center; justify-content: center; gap: .8rem;
    border: 1px solid transparent; border-radius: .7rem; padding: 1.2rem 2rem;
    background: var(--accent); color: var(--accent-contrast); font-size: 1.5rem;
    font-weight: 600; cursor: pointer; transition: transform var(--transition), background var(--transition);
  }
  button:hover, .button:hover { transform: translateY(-2px); }
  button:disabled { cursor: not-allowed; opacity: .55; }
  .logo { color: var(--text-primary); font-size: 1.8rem; font-weight: 700; letter-spacing: -.04em; }
  ::selection { background: var(--accent); color: var(--accent-contrast); }
  @media (prefers-reduced-motion: reduce) {
    html { scroll-behavior: auto !important; }
    *, *::before, *::after { animation-duration: .01ms !important; transition-duration: .01ms !important; }
  }
`;
