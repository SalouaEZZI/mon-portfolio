import styles from './ProjectCard.module.css';
import Image from 'next/image';

export default function ProjectCard({ title, description, imageUrl, link }) {
  return (
    <div className={styles.card}>
      <Image 
        src={imageUrl}
        alt={title}
        width={300}
        height={200}
        className={styles.image}
      />
      <h2 className={styles.title}>{title}</h2>
      <p className={styles.description}>{description}</p>
      <a href={link} target="_blank" rel="noopener noreferrer" className={styles.link}>
        Voir le projet →
      </a>
    </div>
  );
}
