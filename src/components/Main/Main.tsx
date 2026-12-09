import { Container } from "./styles";
import { Hero } from "../Hero/Hero";
import { About } from "../About/About";
import { Contact } from "../Contact/Contact";
import { Project } from "../Project/Project";
import { Experience } from "../Experience/Experience";
import { Skills } from "../Skills/Skills";

export function Main() {
  return (
    <Container id="main-content" tabIndex={-1}>
      <Hero />
      <Project />
      <Experience />
      <About />
      <Skills />
      <Contact />
    </Container>
  );
}
