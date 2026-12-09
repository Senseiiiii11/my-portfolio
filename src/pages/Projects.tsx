import ProjectCard from '../components/ProjectCard';

const projects = [
  {
    number: '01',
    title: 'Student Management System',
    category: 'Academic application',
    status: 'In development',
    description:
      'A student-focused application idea for organizing student profiles and academic records. This project is a way to practice building data-driven interfaces and working with a backend service.',
    technologies: ['React', 'TypeScript', 'Supabase'],
  },
  {
    number: '02',
    title: 'Personal Portfolio Website',
    category: 'Web development',
    status: 'Current assignment',
    description:
      'A responsive portfolio that introduces me, highlights my skills, and presents selected work. It uses reusable React components and client-side navigation.',
    technologies: ['React', 'TypeScript', 'CSS'],
  },
  {
    number: '03',
    title: 'Study Planner & Task Tracker',
    category: 'Productivity concept',
    status: 'Project concept',
    description:
      'A student productivity concept for keeping track of study sessions, school tasks, and assignment deadlines in one organized space.',
    technologies: ['React', 'JavaScript', 'CSS'],
  },
];

function Projects() {
  return (
    <div className="page-width inner-page">
      <section className="page-heading">
        <p className="eyebrow"><span className="eyebrow-line" /> SELECTED WORK</p>
        <h1>Projects & <span className="gradient-text">practice.</span></h1>
        <p>A few of the applications I am developing, building, or exploring as a BSIT student.</p>
      </section>

      <section className="projects-intro section-card">
        <div className="projects-intro-mark">{'{ }'}</div>
        <div>
          <p className="eyebrow">MY LEARNING JOURNEY</p>
          <h2>Turning lessons into hands-on experience.</h2>
          <p>Each project gives me a chance to practice problem-solving, strengthen my fundamentals, and learn something new.</p>
        </div>
        <span className="projects-count">03 <small>PROJECTS</small></span>
      </section>

      <section className="projects-grid" aria-label="Featured projects">
        {projects.map((project) => <ProjectCard key={project.number} {...project} />)}
      </section>
      <p className="projects-note">Project status is shown honestly: items marked as concepts or in development are works in progress, not finished products.</p>
    </div>
  );
}

export default Projects;
