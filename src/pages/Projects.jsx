import { Link } from 'react-router-dom';
import { TitleStack, usePageMeta } from '../components/ui.jsx';
import { ProjectTiles } from '../components/sections.jsx';
import { projects, clientProjects } from '../data/projects.js';

export default function Projects() {
  usePageMeta('Projects', 'All projects by Riham Awol: independent full-stack products and paid client work, with a case study for each.');
  return (
    <>
      <header className="page-head">
        <div className="wrap">
          <p className="crumbs"><Link to="/">Home</Link> / Projects</p>
          <TitleStack script="What I built" as="h1" size="xl">Projects</TitleStack>
          <p className="lead">{projects.length} projects: {clientProjects.length} paid client projects and {projects.length - clientProjects.length} independent builds. Select Details to read how each one works.</p>
        </div>
      </header>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <ProjectTiles />
        </div>
      </section>
    </>
  );
}
