import Link from 'next/link';

export default function Header() {
  return (
    <nav style={{ padding: '1rem', background: '#eee' }}>
      <Link href="/">Accueil</Link> |{' '}
      <Link href="/about">À propos</Link> |{' '}
      <Link href="/projects">Projets</Link> |{' '}
      <Link href="/contact">Contact</Link>
    </nav>
  );
}

