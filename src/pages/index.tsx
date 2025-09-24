import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen justify-between">
      <main className="flex flex-col items-center px-6 py-16 max-w-4xl mx-auto space-y-12">
        {/* Photo de profil */}
        <Image
          src="/images/saloua.jpeg"
          alt="Photo de Saloua EZZI"
          width={160}
          height={160}
          className="rounded-full border-4 border-blue-500 shadow-lg"
          priority
        />

        {/* Présentation */}
        <section className="text-center space-y-4">
          <h1 className="text-4xl sm:text-5xl font-bold text-blue-400">
            👩‍💻 Saloua EZZI
          </h1>
          <p className="text-lg leading-relaxed">
            Titulaire d’un <strong>Master en sciences de gestion</strong>, je me suis reconvertie avec passion dans le domaine du développement informatique.
            <br />
            J’ai suivi une formation complète en <strong>développement Full Stack</strong>, et je suis aujourd’hui prête à contribuer à des projets web modernes, performants et accessibles.
          </p>
        </section>

        {/* Compétences */}
        <section className="w-full space-y-4">
          <h2 className="text-2xl font-semibold text-blue-300">💼 Compétences</h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 list-disc list-inside text-gray-300 text-base">
            <li>HTML / CSS / JavaScript</li>
            <li>React & Next.js</li>
            <li>Node.js / Express</li>
            <li>MongoDB / MySQL</li>
            <li>Git & GitHub</li>
            <li>Responsive Design</li>
          </ul>
        </section>

        {/* Appels à l'action */}
        <section className="flex flex-col sm:flex-row gap-4 mt-8">
          <Link
            href="/projects"
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-md text-center transition"
          >
            🚀 Voir mes projets
          </Link>

          <a
            href="https://github.com/SalouaEZZI"
            target="_blank"
            rel="noopener noreferrer"
            className="border border-blue-500 text-blue-400 hover:bg-blue-800 px-6 py-3 rounded-md text-center transition"
          >
            🌐 Mon GitHub
          </a>
        </section>
      </main>

      {/* ✅ Footer corrigé et centré */}
      <footer className="bg-gray-800 text-gray-400 py-4 text-sm text-center">
        <p className="flex flex-col sm:flex-row gap-2 justify-center items-center">
          © {new Date().getFullYear()} Saloua EZZI – Portfolio personnel.
          <span className="hidden sm:inline">|</span>
          <span>Développé avec passion en Next.js & Tailwind CSS</span>
        </p>
      </footer>
    </div>
  );
}
