import ProjectCard from '../components/ProjectCard';

const projects = [
  {
    title: 'Portfolio React',
    description: 'Un site portfolio développé avec React et Tailwind CSS.',
    imageUrl: '/images/portfolio-react.jpg',
    link: 'https://monportfolio-react.com'
  },
  {
    title: 'Blog Next.js',
    description: 'Un blog performant utilisant Next.js et Markdown.',
    imageUrl: '/images/blog-next.jpg',
    link: 'https://monblog-next.com'
  }
];

export default function Projects() {
  return (
    <div className="container">
      <h1>Mes Projets</h1>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '1.5rem',
        marginTop: '2rem'
      }}>
        {projects.map((project, index) => (
          <ProjectCard
            key={index}
            title={project.title}
            description={project.description}
            imageUrl={project.imageUrl}
            link={project.link}
          />
        ))}
      </div>
    </div>
  );
}
