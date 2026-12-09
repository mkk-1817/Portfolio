import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import styled from 'styled-components';
import Resume from '../../assets/Karthik_Krishna_M_Resume.pdf';

interface NativeDialogElement extends HTMLDialogElement {
  showModal(): void;
  close(): void;
}

export function ResumeDialog({ onClose }: { onClose: () => void }) {
  const dialog = useRef<NativeDialogElement>(null);
  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    element.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      element.close();
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, []);

  return createPortal(
    <Dialog ref={dialog} aria-labelledby="resume-title" onCancel={onClose}>
      <header><h2 id="resume-title">Karthik Krishna — résumé</h2><button type="button" autoFocus onClick={onClose} aria-label="Close résumé">×</button></header>
      <iframe src={`${Resume}#toolbar=0&navpanes=0`} title="Karthik Krishna’s résumé" />
      <footer>
        <a href={Resume} target="_blank" rel="noreferrer">Open in new tab</a>
        <a className="download" href={Resume} download="Karthik_Krishna_M_Resume.pdf">Download PDF</a>
      </footer>
    </Dialog>, document.body
  );
}

const Dialog = styled.dialog`
  margin: auto; padding: 0; width: min(94vw, 100rem); height: 90vh; height: 90dvh;
  max-height: 94dvh; border: 1px solid var(--border); border-radius: .8rem;
  background: var(--surface); color: var(--text-primary); box-shadow: 0 2rem 8rem rgba(0,0,0,.3);
  &[open] { display: flex; flex-direction: column; }
  &::backdrop { background: rgba(0,0,0,.65); }
  header, footer { display: flex; align-items: center; gap: 1.5rem; padding: 1.5rem 2rem; }
  header { justify-content: space-between; border-bottom: 1px solid var(--border); }
  h2 { font-size: 1.8rem; }
  button { width: 4.4rem; height: 4.4rem; flex-shrink: 0; padding: 0; font-size: 2.8rem; }
  iframe { width: 100%; min-height: 0; flex: 1; border: 0; background: white; }
  footer { justify-content: flex-end; flex-wrap: wrap; border-top: 1px solid var(--border); }
  a { padding: 1rem; color: var(--text-secondary); font-size: 1.4rem; text-decoration: underline; text-underline-offset: .3rem; }
  .download { border-radius: .6rem; background: var(--accent); color: var(--accent-contrast); text-decoration: none; }
`;
