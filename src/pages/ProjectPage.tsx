import { useEffect } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import { NextProject } from '../components/project/NextProject';
import { ProjectIntro } from '../components/project/ProjectIntro';
import { StepSection } from '../components/project/StepSection';
import { getNextProject, getProject } from '../data/projects';
import { profile } from '../data/profile';

export default function ProjectPage() {
  const { slug = '' } = useParams();
  const project = getProject(slug);

  useEffect(() => {
    if (project) document.title = `${project.client} — ${project.title} · ${profile.name}`;
    return () => {
      document.title = `${profile.name} — ${profile.role}`;
    };
  }, [project]);

  if (!project) return <Navigate to="/" replace />;

  // Les étapes « kicker » (ex. Focus composant) ne consomment pas de numéro
  let n = 0;
  return (
    <main key={project.slug}>
      <ProjectIntro project={project} />
      {project.steps.map((step, i) => {
        const label = step.kicker ?? String(++n).padStart(2, '0');
        return <StepSection key={step.title} step={step} label={label} project={project} flip={i % 2 === 1} />;
      })}
      <NextProject project={getNextProject(project.slug)} />
    </main>
  );
}
