import projects from "../data/projects.js";
import ProjectCard from "./ProjectCard.jsx";
import SectionHeading from "./SectionHeading.jsx";

export default function ProjectSection() {
  return <section className="section section-alt section-anchor" id="projects">
    <div className="container">
      <SectionHeading eyebrow="SELECTED WORK" title={<>Projects built by <span className="gradient-text">doing.</span></>} description="A selection of frontend projects where I’ve practiced UI development, JavaScript logic, API integration, and React." />
      <div className="projects-grid">{projects.map(project => <ProjectCard project={project} key={project.id} />)}</div>
    </div>
  </section>;
}
