import styled from 'styled-components';

export const Container = styled.div`
  margin-top: 4rem; padding: 2.4rem; border: 1px solid var(--border); border-radius: .8rem; background: var(--surface);
  h2 { margin-bottom: 2rem; font-size: 2rem; }
  form { display: grid; grid-template-columns: 1fr; gap: 1rem; width: 100%; max-width: 70rem; }
  label { margin-top: .5rem; color: var(--text-primary); font-size: 1.4rem; font-weight: 600; }
  input, textarea { width: 100%; padding: 1.2rem 1.4rem; border: 1px solid var(--border); border-radius: .5rem; background: var(--page); color: var(--text-primary); font-size: 1.5rem; }
  input::placeholder, textarea::placeholder { color: var(--text-secondary); opacity: .75; }
  textarea { min-height: 15rem; resize: vertical; }
  form button { justify-self: start; min-width: 16rem; margin-top: .6rem; }
  @media (max-width: 600px) { padding: 1.8rem; }
`;

export const ContainerSucces = styled.div`
  margin-top: 4rem; padding: 3rem; border: 1px solid var(--border); border-radius: .8rem; background: var(--surface);
  text-align: center;
  h3 { margin-bottom: 1rem; font-size: 2.2rem; }
  p { color: var(--text-secondary); font-size: 1.6rem; }
  button { margin-top: 2rem; }
`;
