import { useMemo } from 'react';
import styles from './FeaturedProjects.module.css';
import ProjectCard from '../ProjectCard/ProjectCard';
import projectsData from '../../data/project';
import Button from '../Button/Button';

const FeaturedProjects = () => {
  // Curate top featured projects
  const featuredProjects = useMemo(() => {
    const featured = projectsData.filter((p) => p.featured);
    return featured.length > 0 ? featured : projectsData.slice(0, 3);
  }, []);

  return (
    <section
      id="featuredProjects"
      className={styles.section}
      aria-labelledby="featured-projects-heading"
    >
      <div className={styles.header}>
        <span className={styles.kicker}>SELECTED WORK</span>
        <h2 id="featured-projects-heading" className={styles.title}>
          Projects built with purpose.
        </h2>
        <p className={styles.subtitle}>
          A selection of web applications, interfaces, and engineering projects.
        </p>
      </div>

      <ul className={styles.grid}>
        {featuredProjects.map((project) => (
          <li key={project.id} className={styles.cardItem}>
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>

      <div className={styles.actionRow}>
        <Button
          to="/projects"
          variant="secondary"
          size="lg"
          className={styles.seeMoreBtn}
        >
          Explore All Projects
        </Button>
      </div>
    </section>
  );
};

export default FeaturedProjects;
