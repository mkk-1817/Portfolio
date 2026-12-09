import { Container } from './styles';
import Reveal from '../Reveal';
import { currentProject, projects, PortfolioProject } from '../../data/projects';

function ProjectContent({ project, featured = false }: { project: PortfolioProject; featured?: boolean }) {
  return <>
    <div className="project-topline"><span className="project-category">{project.category}</span>{featured && project.label && <span className="status">{project.label}</span>}</div>
    {project.image && <img className="project-preview" src={project.image} alt={`${project.title} application screenshot`} loading="lazy" decoding="async" width={1280} height={800} />}
    <h3>{project.title}</h3>
    <p className="description">{project.description}</p>
    <div className="contribution"><h4>My contribution</h4><p>{project.contribution}</p></div>
    <footer>
      <ul className="tech-list" aria-label={`${project.title} technologies`}>
        {project.tech.map(tech => <li key={tech}>{tech}</li>)}
      </ul>
      {(project.github || project.link) && <div className="project-links">
        {project.github && <a href={project.github} target="_blank" rel="noreferrer" aria-label={`Source code for ${project.title} (opens in a new tab)`}>Source code <span aria-hidden="true">↗</span></a>}
        {project.link && <a className="demo-link" href={project.link} target="_blank" rel="noreferrer" aria-label={`Live demo of ${project.title} (opens in a new tab)`}>Live demo <span aria-hidden="true">↗</span></a>}
      </div>}
    </footer>
  </>;
}

export function Project() {
  return <Container id="project" aria-labelledby="projects-title">
    <div className="section-heading"><p className="eyebrow">A few things I’ve made</p><h2 id="projects-title">Selected work</h2><p>Products and tools built across full-stack development, data, and applied AI.</p></div>
    <Reveal animateIn="fadeInUp"><article className="project featured"><ProjectContent project={currentProject} featured /></article></Reveal>
    <div className="projects">
      {projects.slice(0, 4).map((project, index) => <Reveal animateIn="fadeInUp" key={project.title}><article className="project"><span className="project-number">0{index + 2}</span><ProjectContent project={project} /></article></Reveal>)}
    </div>
    {projects.length > 4 && <details className="more-projects"><summary>More projects <span aria-hidden="true">+</span></summary><div className="projects">
      {projects.slice(4).map((project, index) => <article className="project" key={project.title}><span className="project-number">0{index + 6}</span><ProjectContent project={project} /></article>)}
    </div></details>}
  </Container>;
}
