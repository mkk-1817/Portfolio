import { useCallback, useEffect, useRef, useState } from 'react';
import { HashLink, NavHashLink } from 'react-router-hash-link';
import { Container } from './styles';
import { ResumeDialog } from './ResumeDialog';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const sections = ['#home', '#project', '#experience', '#about', '#skills', '#contact'];

export function Header() {
  const reducedMotion = useReducedMotion();
  const menuButton = useRef<HTMLButtonElement>(null);
  const navigation = useRef<HTMLElement>(null);
  const [isActive, setActive] = useState(false);
  const [activeNav, setActiveNav] = useState('#home');
  const [isDark, setDark] = useState(false);
  const [showResume, setShowResume] = useState(false);

  useEffect(() => {
    let savedTheme: string | null = null;
    try { savedTheme = localStorage.getItem('theme'); } catch { /* Storage can be unavailable. */ }
    const dark = savedTheme === 'dark';
    document.documentElement.classList.toggle('dark', dark);
    setDark(dark);
  }, []);

  const toggleTheme = () => {
    const dark = !document.documentElement.classList.contains('dark');
    document.documentElement.classList.toggle('dark', dark);
    setDark(dark);
    try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch { /* Storage can be unavailable. */ }
  };

  useEffect(() => {
    const handleScroll = () => {
      const position = window.scrollY + 160;
      for (const section of sections) {
        const element = document.querySelector<HTMLElement>(section);
        if (element && position >= element.offsetTop && position < element.offsetTop + element.offsetHeight) {
          setActiveNav(section);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!isActive) return;
    navigation.current?.querySelector<HTMLAnchorElement>('a')?.focus();
    const closeMenu = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setActive(false); menuButton.current?.focus(); }
    };
    const desktop = window.matchMedia('(min-width: 901px)');
    const onResize = () => { if (desktop.matches) setActive(false); };
    document.addEventListener('keydown', closeMenu);
    desktop.addEventListener('change', onResize);
    return () => { document.removeEventListener('keydown', closeMenu); desktop.removeEventListener('change', onResize); };
  }, [isActive]);

  const closeResume = useCallback(() => setShowResume(false), []);
  const nav = [
    ['#project', 'Work'], ['#experience', 'Experience'], ['#about', 'About'], ['#skills', 'Skills'], ['#contact', 'Contact'],
  ];

  return (
    <>
      <Container className="header-fixed">
        <HashLink smooth={!reducedMotion} to="#home" className="logo" onClick={() => setActiveNav('#home')}>KK<span>.</span></HashLink>
        <nav id="primary-navigation" ref={navigation} aria-label="Main navigation" className={isActive ? 'active' : ''}>
          {nav.map(([hash, label]) => (
            <NavHashLink key={hash} smooth={!reducedMotion} to={hash} onClick={() => { setActive(false); setActiveNav(hash); }} className={activeNav === hash ? 'active' : ''} aria-current={activeNav === hash ? 'location' : undefined}>
              {label}
            </NavHashLink>
          ))}
        </nav>
        <div className="header-actions">
          <button className="text-action" type="button" onClick={() => setShowResume(true)}>Resume</button>
          <button className="theme-toggle" type="button" onClick={toggleTheme} aria-label={`Switch to ${isDark ? 'light' : 'dark'} theme`} title={`Switch to ${isDark ? 'light' : 'dark'} theme`}>
            <span aria-hidden="true">{isDark ? '☼' : '◐'}</span>
          </button>
        </div>
        <button type="button" ref={menuButton} aria-controls="primary-navigation" aria-expanded={isActive} aria-label={isActive ? 'Close menu' : 'Open menu'} className={isActive ? 'menu active' : 'menu'} onClick={() => setActive(!isActive)}>
          <span aria-hidden="true" />
        </button>
      </Container>
      {showResume && <ResumeDialog onClose={closeResume} />}
    </>
  );
}
