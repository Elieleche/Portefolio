import React, { useEffect, useState } from 'react';
import emailjs from '@emailjs/browser';
import {
  ArrowUpRight,
  FileText,
  Github,
  Linkedin,
  Mail,
  Menu,
  X,
} from 'lucide-react';
import profilePhoto from './assets/profile.jpg';

type SectionId = 'about' | 'experiences' | 'projects' | 'skills' | 'contact';

interface TimelineItem {
  period: string;
  title: string;
  location?: string;
  description: string;
  repoUrl?: string;
  repoLabel?: string;
}

interface ProjectItem {
  id: string;
  title: string;
  context: string;
  description: string;
  stack: string[];
  githubUrl: string;
  demoUrl?: string;
}

interface SkillGroup {
  id: string;
  title: string;
  items: { name: string; detail?: string }[];
}

const PROFILE = {
  eyebrow: 'BONJOUR, JE SUIS',
  name: 'ELIE CHARDIN',
  summary:
    "Étudiant en 3e année à Epitech et développeur web fullstack (React, Angular, Node.js, PHP/Laravel, AWS). Je conçois des applications web robustes et des architectures back-end scalables. À la recherche d'un stage de 5 mois à temps plein du 29 mars au 30 août 2027 à Paris ou Lyon.",
  email: 'eliechardin5@gmail.com',
  phone: '07 66 55 89 19',
  github: 'https://github.com/Elieleche',
  linkedin: 'https://linkedin.com/in/elie-chardin',
  cvFile: 'CV-Elie-Chardin.pdf',
};

const EXPERIENCES: TimelineItem[] = [
  {
    period: 'OCT. 2026 – FÉV. 2027',
    title: 'STAGIAIRE DÉVELOPPEUR FULLSTACK — GROUPE JVS (MAIRISTEM)',
    location: 'Saint-Martin-sur-le-Pré',
    description:
      'Développement fullstack, formation et pratique approfondie en PHP et Laravel sur des solutions web métiers destinées aux collectivités.',
  },
  {
    period: 'DÉC. 2026',
    title: 'PARTICIPANT · ÉQUIPE TRYON — PARIS AI HACKATHON (CYBERSECURITY EDITION)',
    location: 'Paris',
    description:
      "Compétition Attack & Defense (25 équipes, Lytvyn AI Foundation) : conception et durcissement d'une banque en ligne FastAPI dotée d'un chatbot IA, audit sécurité défensif (ADR-004) et développement d'un moteur d'attaque Red Team adaptatif TAP-lite en Python.",
    repoUrl: 'https://github.com/Ouaziz-chedli/paris-ai-hackathon-cybersecurity',
    repoLabel: 'Voir le dépôt open source sur GitHub',
  },
  {
    period: 'JUIL. – DÉC. 2024',
    title: 'STAGIAIRE DÉVELOPPEUR FULLSTACK — SNCF (DGSI VOYAGEURS)',
    description:
      "Développement front-end Angular et back-end AWS sur deux projets en lien direct avec les chefs de projet (conception, développement, tests, déploiement) et accompagnement d'un nouveau stagiaire.",
  },
  {
    period: 'SEPT. – DÉC. 2025',
    title: 'AGENT POLYVALENT — LA POSTE / CARREFOUR',
    description:
      "Préparation de commandes, livraison client et appui opérationnel au sein de l'équipe d'après-midi.",
  },
  {
    period: '2022 – 2023',
    title: 'AGENT LOGISTIQUE — L2G, C-LOG, GEODIS',
    description:
      'Préparation et emballage de commandes, travail en équipe de nuit et express, adaptation rapide à des rythmes soutenus.',
  },
];

const EDUCATION: TimelineItem[] = [
  {
    period: '2024 – 2029',
    title: 'PROGRAMME GRANDE ÉCOLE (3E ANNÉE) — EPITECH',
    description:
      'Pédagogie par projets intensifs : génie logiciel, C, C++, Rust, développement Web Fullstack et culture DevOps.',
  },
  {
    period: '2021',
    title: 'BACCALAURÉAT GÉNÉRAL + ABIBAC — LYCÉE PIERRE BAYEN (51)',
    description:
      'Double diplôme franco-allemand, spécialités Mathématiques, Physique-Chimie et SVT.',
  },
];

const ENGAGEMENTS: TimelineItem[] = [
  {
    period: 'ENGAGEMENT CONTINU · 11–15 ANS',
    title: 'CHEF SCOUT — SCOUTS ET GUIDES DE FRANCE (SGDF)',
    description:
      "Encadrement, animation et accompagnement éducatif d'un groupe de jeunes (tranche bleue) à l'année et en camp d'été. Gestion logistique, budget, sécurité en maîtrise et actions solidaires locales (collectes et tri pour la Banque Alimentaire).",
  },
  {
    period: 'JUIN 2026',
    title: 'BÉNÉVOLE — AWS SUMMER SCHOOL',
    description:
      "Participation bénévole à une semaine de formation intensive organisée par Amazon Web Services autour du Cloud et de l'Infrastructure as Code.",
  },
];

const PROJECTS: ProjectItem[] = [
  {
    id: 'dashboard-web-modulaire',
    title: 'DASHBOARD WEB MODULAIRE',
    context: 'PROJET EPITECH · WEB FULLSTACK',
    description:
      'Application fullstack conteneurisée (Docker Compose) agrégeant en temps réel 4 APIs tierces (Open-Meteo, GitHub, CoinGecko, Spotify OAuth 2.0) via 8 widgets configurables et auth JWT.',
    stack: ['React', 'Node.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'Docker'],
    githubUrl: 'https://github.com/Elieleche',
  },
  {
    id: 'paris-ai-hackathon-cybersecurity',
    title: 'TRYON BANK — PARIS AI HACKATHON (CYBERSECURITY)',
    context: 'HACKATHON · DÉC. 2026 · ÉQUIPE DE 3',
    description:
      'Projet open source réalisé en équipe de 3 lors du Paris AI Hackathon (Lytvyn AI Foundation) : banque en ligne FastAPI avec chatbot IA multi-rôles déployée sur Azure, défendue en direct et complétée par un orchestrateur Red Team automatisé (TAP-lite).',
    stack: ['Python 3.12', 'FastAPI', 'Azure OpenAI', 'SQLite', 'Pytest', 'Red/Blue Team IA'],
    githubUrl: 'https://github.com/Ouaziz-chedli/paris-ai-hackathon-cybersecurity',
  },
  {
    id: 'sensai-assistant-local',
    title: 'SENSAI — ASSISTANT IA LOCAL',
    context: 'PROJET EPITECH · IA & DATA',
    description:
      "Assistant IA CLI 100 % local exploitant directement l'API Ollama sans framework tiers, bâti sur une architecture Microkernel à plugins découplés (SQLite WAL, schémas JSON).",
    stack: ['Python 3.12', 'Ollama', 'SQLite', 'Microkernel'],
    githubUrl: 'https://github.com/Elieleche',
  },
  {
    id: 'faceit-tracker-cs2',
    title: 'FACEIT TRACKER & LINEUPS CS2',
    context: 'PROJET PERSO · WEB & DISCORD',
    description:
      'Application web et bot Discord analysant les statistiques avancées FACEIT avec graphiques Matplotlib automatisés et cartes interactives de lineups indexées par timecode.',
    stack: ['React', 'Python', 'Discord.py', 'Faceit API', 'Matplotlib'],
    githubUrl: 'https://github.com/Elieleche',
  },
  {
    id: 'fittrack',
    title: 'FITTRACK',
    context: 'PROJET PERSO · WEB FULLSTACK',
    description:
      "Application fullstack de suivi d'entraînements (musculation et cardio) avec séances personnalisables par jour, historisation des performances et tableau de bord d'évolution.",
    stack: ['Fullstack Web', 'Modélisation Relationnelle'],
    githubUrl: 'https://github.com/Elieleche',
  },
  {
    id: 'zappy',
    title: 'ZAPPY',
    context: 'PROJET EPITECH · ÉQUIPE DE 7',
    description:
      'Jeu réseau multijoueur temps réel combinant un serveur TCP non-bloquant multiplexé en C, des clients IA autonomes en Python asyncio et un moteur isométrique C++17 / SFML.',
    stack: ['C', 'C++17', 'SFML', 'Python asyncio', 'TCP'],
    githubUrl: 'https://github.com/Elieleche',
  },
  {
    id: 'raytracer',
    title: 'RAYTRACER',
    context: 'PROJET EPITECH · ÉQUIPE DE 4',
    description:
      'Moteur de rendu 3D multithreadé par tuiles en C++17 appliquant les design patterns Factory, Strategy et Composite pour modéliser scènes, lumières et matériaux.',
    stack: ['C++17', 'SFML', 'Multithreading', 'Design Patterns'],
    githubUrl: 'https://github.com/Elieleche',
  },
  {
    id: 'arcade',
    title: 'ARCADE',
    context: 'PROJET EPITECH · ÉQUIPE DE 3',
    description:
      'Plateforme de jeux rétro à chargement dynamique de bibliothèques partagées (.so via dlopen/dlsym) permettant de basculer à chaud entre ncurses, SDL2 et SFML.',
    stack: ['C++', 'ncurses', 'SDL2', 'SFML', 'dlopen'],
    githubUrl: 'https://github.com/Elieleche',
  },
  {
    id: 'codname',
    title: 'CODNAME',
    context: 'TOURNOI EPITECH 2026 · SOLO',
    description:
      "Challenge de sécurité IA dédié au Red Teaming et à l'injection de prompts sur le modèle granite3.1-moe pour évaluer les limites contextuelles et les garde-fous.",
    stack: ['LLM Security', 'Prompt Engineering', 'Red Teaming'],
    githubUrl: 'https://github.com/Elieleche',
  },
];

const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'frontend',
    title: 'FRONTEND',
    items: [
      { name: 'React' },
      { name: 'Angular' },
      { name: 'TypeScript' },
      { name: 'JavaScript' },
      { name: 'Flutter' },
      { name: 'Tailwind CSS' },
      { name: 'HTML5 / CSS3' },
    ],
  },
  {
    id: 'backend',
    title: 'BACKEND & SYSTÈMES',
    items: [
      { name: 'Node.js' },
      { name: 'PHP' },
      { name: 'Laravel' },
      { name: 'Python' },
      { name: 'FastAPI' },
      { name: 'C' },
      { name: 'C++' },
      { name: 'Rust' },
    ],
  },
  {
    id: 'cloud',
    title: 'CLOUD, BDD & DEVOPS',
    items: [
      { name: 'PostgreSQL' },
      { name: 'Prisma' },
      { name: 'MongoDB' },
      { name: 'SQLite' },
      { name: 'Redis' },
      { name: 'AWS' },
      { name: 'Azure' },
      { name: 'Docker' },
      { name: 'Git' },
      { name: 'CI/CD (GitHub Actions)' },
    ],
  },
  {
    id: 'languages',
    title: 'LANGUES',
    items: [
      { name: 'Français', detail: 'Natif' },
      { name: 'Anglais', detail: 'B2 · 815 TOEIC' },
      { name: 'Allemand', detail: 'B2+ · Abibac' },
    ],
  },
];

const NAV_ITEMS: { id: SectionId; label: string }[] = [
  { id: 'about', label: 'ABOUT ME' },
  { id: 'experiences', label: 'EXPERIENCES' },
  { id: 'projects', label: 'PROJECTS' },
  { id: 'skills', label: 'SKILLS' },
  { id: 'contact', label: 'CONTACT ME' },
];

function TimelineEntry({ item }: { item: TimelineItem }) {
  return (
    <article className="mb-8 border-l-2 border-[#0A0A0A] py-1 pl-5 last:mb-0">
      <div className="font-mono text-xs uppercase tracking-wider text-[#6B7280]">
        {item.period}
        {item.location ? ` · ${item.location.toUpperCase()}` : ''}
      </div>
      <h3 className="mt-1.5 text-sm font-bold uppercase tracking-wide text-[#0A0A0A] sm:text-base">
        {item.title}
      </h3>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#4B5563]">
        {item.description}
      </p>
      {item.repoUrl && (
        <a
          href={item.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${item.repoLabel ?? 'Voir sur GitHub'} — ${item.title}`}
          className="mt-3 inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#0A0A0A] underline-offset-4 hover:underline"
        >
          <span>{item.repoLabel ?? 'GitHub'}</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      )}
    </article>
  );
}

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('about');
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [formError, setFormError] = useState<string | null>(null);
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'sent'>('idle');

  useEffect(() => {
    const sectionIds: SectionId[] = ['about', 'experiences', 'projects', 'skills', 'contact'];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const visibleRatios = new Map<SectionId, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id as SectionId;
          if (entry.isIntersecting) {
            visibleRatios.set(id, entry.intersectionRatio);
          } else {
            visibleRatios.delete(id);
          }
        }

        if (visibleRatios.size > 0) {
          let bestId: SectionId = sectionIds[0];
          let bestRatio = -1;
          for (const id of sectionIds) {
            const ratio = visibleRatios.get(id);
            if (ratio !== undefined && ratio > bestRatio) {
              bestRatio = ratio;
              bestId = id;
            }
          }
          setActiveSection(bestId);
        }
      },
      {
        root: null,
        rootMargin: '-15% 0px -35% 0px',
        threshold: [0, 0.1, 0.25, 0.5, 0.75, 1],
      }
    );

    elements.forEach((el) => observer.observe(el));

    const handleScroll = () => {
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 24) {
        setActiveSection('contact');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleNavClick = (event: React.MouseEvent<HTMLAnchorElement>, sectionId: SectionId) => {
    event.preventDefault();
    setMobileMenuOpen(false);
    setActiveSection(sectionId);
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.history.replaceState(null, '', `#${sectionId}`);
    }
  };

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    `Prise de contact — ${formState.name || 'Stage 2027'}`
  )}&body=${encodeURIComponent(
    `${formState.message}\n\n---\nDe : ${formState.name} (${formState.email})`
  )}`;

  const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

  const handleContactSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = formState.name.trim();
    const trimmedEmail = formState.email.trim();
    const trimmedMessage = formState.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setFormError('Merci de renseigner votre nom, votre email et votre message.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setFormError('Merci de saisir une adresse email valide.');
      return;
    }

    setFormError(null);

    if (EMAILJS_SERVICE_ID && EMAILJS_TEMPLATE_ID && EMAILJS_PUBLIC_KEY) {
      setFormStatus('submitting');
      try {
        await emailjs.send(
          EMAILJS_SERVICE_ID,
          EMAILJS_TEMPLATE_ID,
          {
            from_name: trimmedName,
            from_email: trimmedEmail,
            reply_to: trimmedEmail,
            name: trimmedName,
            email: trimmedEmail,
            message: trimmedMessage,
          },
          { publicKey: EMAILJS_PUBLIC_KEY }
        );
        setFormStatus('sent');
      } catch {
        setFormStatus('idle');
        setFormError(
          `Une erreur est survenue lors de l'envoi. Vous pouvez m'écrire directement à ${PROFILE.email}.`
        );
      }
      return;
    }

    window.location.href = mailtoHref;
    setFormStatus('sent');
  };

  const resetForm = () => {
    setFormState({ name: '', email: '', message: '' });
    setFormError(null);
    setFormStatus('idle');
  };

  const cvHref = `${import.meta.env.BASE_URL}${PROFILE.cvFile}`;

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#0A0A0A]">
      {/* Mobile Header */}
      <header className="sticky top-0 z-40 border-b border-[#E5E7EB] bg-[#FFFFFF]/95 backdrop-blur-xs lg:hidden">
        <div className="flex h-16 items-center justify-between px-6">
          <a
            href="#about"
            onClick={(e) => handleNavClick(e, 'about')}
            className="text-xs font-black uppercase tracking-[0.2em] text-[#0A0A0A]"
          >
            ELIE CHARDIN
          </a>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            className="inline-flex h-10 w-10 items-center justify-center border border-[#E5E7EB] text-[#0A0A0A] transition-colors hover:border-[#0A0A0A]"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <nav
            aria-label="Navigation mobile"
            className="border-t border-[#E5E7EB] bg-[#FFFFFF] px-6 py-4"
          >
            <ul className="flex flex-col gap-3">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => handleNavClick(e, item.id)}
                      className={`block py-1 text-xs uppercase tracking-[0.16em] transition-colors ${
                        isActive
                          ? 'font-bold text-[#0A0A0A] underline underline-offset-4'
                          : 'font-medium text-[#6B7280] hover:text-[#0A0A0A]'
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        )}
      </header>

      <div className="lg:flex lg:min-h-screen">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-[22%] lg:shrink-0 lg:flex-col lg:justify-between lg:border-r lg:border-[#E5E7EB] lg:px-10 lg:py-12">
          <a
            href="#about"
            onClick={(e) => handleNavClick(e, 'about')}
            className="text-xs font-black uppercase tracking-[0.2em] text-[#0A0A0A]"
          >
            EC / 2027
          </a>

          <nav aria-label="Navigation principale" className="my-auto">
            <ul className="space-y-5">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => handleNavClick(e, item.id)}
                      className={`inline-block text-xs uppercase tracking-[0.18em] transition-colors ${
                        isActive
                          ? 'font-bold text-[#0A0A0A] underline underline-offset-4'
                          : 'font-medium text-[#6B7280] hover:text-[#0A0A0A]'
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="text-[11px] uppercase tracking-widest text-[#6B7280]">
            PARIS · LYON
          </div>
        </aside>

        {/* Main Content */}
        <main className="min-w-0 flex-1 px-6 sm:px-12 lg:px-24">
          <div className="mx-auto max-w-4xl">
            {/* ABOUT */}
            <section
              id="about"
              className="flex min-h-screen min-h-[100dvh] scroll-mt-16 flex-col justify-center border-b border-[#E5E7EB] py-16 lg:snap-start lg:scroll-mt-0 lg:py-20"
            >
              <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-12 lg:gap-16">
                <div className="md:col-span-7">
                  <p className="text-xs font-medium uppercase tracking-widest text-[#6B7280]">
                    {PROFILE.eyebrow}
                  </p>
                  <h1 className="mt-4 text-4xl font-black uppercase leading-[1.03] tracking-tight text-[#0A0A0A] sm:text-5xl lg:text-6xl">
                    {PROFILE.name}
                  </h1>
                  <p className="mt-6 text-sm leading-relaxed text-[#4B5563] sm:text-base">
                    {PROFILE.summary}
                  </p>

                  <div className="mt-8 flex flex-wrap items-center gap-6">
                    <a
                      href="#contact"
                      onClick={(e) => handleNavClick(e, 'contact')}
                      className="inline-flex items-center justify-center border border-[#0A0A0A] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#0A0A0A] transition-colors hover:bg-[#0A0A0A] hover:text-[#FFFFFF]"
                    >
                      ME CONTACTER
                    </a>

                    <div className="flex flex-wrap items-center gap-5 text-xs font-medium uppercase tracking-wider text-[#4B5563]">
                      <a
                        href={PROFILE.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 underline-offset-4 transition-colors hover:text-[#0A0A0A] hover:underline"
                      >
                        <Github className="h-3.5 w-3.5" />
                        <span>GitHub</span>
                      </a>
                      <a
                        href={PROFILE.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 underline-offset-4 transition-colors hover:text-[#0A0A0A] hover:underline"
                      >
                        <Linkedin className="h-3.5 w-3.5" />
                        <span>LinkedIn</span>
                      </a>
                      <a
                        href={cvHref}
                        download={PROFILE.cvFile}
                        className="inline-flex items-center gap-1.5 underline-offset-4 transition-colors hover:text-[#0A0A0A] hover:underline"
                      >
                        <FileText className="h-3.5 w-3.5" />
                        <span>CV PDF</span>
                      </a>
                    </div>
                  </div>
                </div>

                <div className="md:col-span-5">
                  <div className="overflow-hidden border border-[#E5E7EB] bg-[#FAFAFA]">
                    <img
                      src={profilePhoto}
                      alt="Portrait d'Elie Chardin"
                      className="aspect-[4/5] w-full object-cover object-top"
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* EXPERIENCES */}
            <section
              id="experiences"
              className="flex min-h-screen min-h-[100dvh] scroll-mt-16 flex-col justify-center border-b border-[#E5E7EB] py-16 lg:snap-start lg:scroll-mt-0 lg:py-20"
            >
              <h2 className="mb-12 text-4xl font-black uppercase tracking-tight text-[#0A0A0A] lg:text-5xl">
                EXPERIENCES
              </h2>

              <div className="space-y-14">
                <div>
                  <p className="mb-6 font-mono text-xs font-medium uppercase tracking-widest text-[#6B7280]">
                    01 / EXPÉRIENCES PROFESSIONNELLES &amp; HACKATHONS
                  </p>
                  <div>
                    {EXPERIENCES.map((item) => (
                      <TimelineEntry key={`${item.period}-${item.title}`} item={item} />
                    ))}
                  </div>
                </div>

                <div>
                  <p className="mb-6 font-mono text-xs font-medium uppercase tracking-widest text-[#6B7280]">
                    02 / FORMATION
                  </p>
                  <div>
                    {EDUCATION.map((item) => (
                      <TimelineEntry key={`${item.period}-${item.title}`} item={item} />
                    ))}
                  </div>
                </div>

                <div>
                  <p className="mb-6 font-mono text-xs font-medium uppercase tracking-widest text-[#6B7280]">
                    03 / ENGAGEMENTS &amp; BÉNÉVOLAT
                  </p>
                  <div>
                    {ENGAGEMENTS.map((item) => (
                      <TimelineEntry key={`${item.period}-${item.title}`} item={item} />
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* PROJECTS */}
            <section
              id="projects"
              className="flex min-h-screen min-h-[100dvh] scroll-mt-16 flex-col justify-center border-b border-[#E5E7EB] py-16 lg:snap-start lg:scroll-mt-0 lg:py-20"
            >
              <h2 className="mb-12 text-4xl font-black uppercase tracking-tight text-[#0A0A0A] lg:text-5xl">
                PROJECTS
              </h2>

              <div className="grid grid-cols-1 gap-x-12 gap-y-12 md:grid-cols-2">
                {PROJECTS.map((project) => (
                  <article
                    key={project.id}
                    className="flex flex-col justify-between border-l-2 border-[#0A0A0A] py-1 pl-5"
                  >
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-[#6B7280]">
                        {project.context}
                      </p>
                      <h3 className="mt-1.5 text-base font-bold uppercase tracking-wide text-[#0A0A0A]">
                        {project.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#4B5563]">
                        {project.description}
                      </p>
                    </div>

                    <div className="mt-5 space-y-3">
                      <p className="font-mono text-xs leading-relaxed text-[#6B7280]">
                        {project.stack.join(' · ')}
                      </p>
                      <div className="flex items-center gap-4">
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#0A0A0A] underline-offset-4 hover:underline"
                        >
                          <span>GitHub</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                        {project.demoUrl && (
                          <a
                            href={project.demoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#4B5563] underline-offset-4 hover:text-[#0A0A0A] hover:underline"
                          >
                            <span>Démo</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            {/* SKILLS */}
            <section
              id="skills"
              className="flex min-h-screen min-h-[100dvh] scroll-mt-16 flex-col justify-center border-b border-[#E5E7EB] py-16 lg:snap-start lg:scroll-mt-0 lg:py-20"
            >
              <h2 className="mb-12 text-4xl font-black uppercase tracking-tight text-[#0A0A0A] lg:text-5xl">
                SKILLS
              </h2>

              <div className="grid grid-cols-1 gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
                {SKILL_GROUPS.map((group) => (
                  <div key={group.id} className="border-t-2 border-[#0A0A0A] pt-4">
                    <h3 className="text-xs font-bold uppercase tracking-widest text-[#0A0A0A]">
                      {group.title}
                    </h3>
                    <ul className="mt-5 space-y-2.5 text-sm text-[#4B5563]">
                      {group.items.map((item) => (
                        <li key={item.name} className="leading-snug">
                          <span className="text-[#0A0A0A]">{item.name}</span>
                          {item.detail && (
                            <span className="mt-0.5 block font-mono text-xs text-[#6B7280]">
                              {item.detail}
                            </span>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* CONTACT */}
            <section
              id="contact"
              className="flex min-h-screen min-h-[100dvh] scroll-mt-16 flex-col justify-center py-16 lg:snap-start lg:scroll-mt-0 lg:py-20"
            >
              <h2 className="mb-6 text-4xl font-black uppercase tracking-tight text-[#0A0A0A] lg:text-5xl">
                CONTACT ME
              </h2>
              <p className="max-w-2xl text-sm leading-relaxed text-[#4B5563] sm:text-base">
                À la recherche d’un stage de 5 mois à temps plein du 29 mars au 30 août 2027 à
                Paris ou Lyon. N’hésitez pas à m’écrire pour échanger sur une opportunité ou un
                projet.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4 border-y border-[#E5E7EB] py-5 text-xs font-medium uppercase tracking-wider text-[#0A0A0A]">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 underline-offset-4 hover:underline"
                >
                  <Mail className="h-4 w-4 text-[#0A0A0A]" />
                  <span className="font-mono lowercase tracking-normal">{PROFILE.email}</span>
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 underline-offset-4 hover:underline"
                >
                  <Github className="h-4 w-4 text-[#0A0A0A]" />
                  <span>GitHub</span>
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 underline-offset-4 hover:underline"
                >
                  <Linkedin className="h-4 w-4 text-[#0A0A0A]" />
                  <span>LinkedIn</span>
                </a>
              </div>

              <div className="mt-10 max-w-xl">
                {formStatus === 'sent' ? (
                  <div className="border-l-2 border-[#0A0A0A] py-2 pl-5">
                    <p className="text-sm font-bold uppercase tracking-wider text-[#0A0A0A]">
                      Message prêt / envoyé
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                      Merci {formState.name}. Je vous répondrai rapidement à{' '}
                      <span className="font-mono text-[#0A0A0A]">{formState.email}</span>.
                    </p>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="mt-5 border border-[#0A0A0A] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#0A0A0A] transition-colors hover:bg-[#0A0A0A] hover:text-[#FFFFFF]"
                    >
                      NOUVEAU MESSAGE
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleContactSubmit} noValidate className="space-y-6">
                    <div>
                      <label
                        htmlFor="minimal-name"
                        className="block text-xs font-bold uppercase tracking-wider text-[#0A0A0A]"
                      >
                        Nom
                      </label>
                      <input
                        id="minimal-name"
                        name="name"
                        type="text"
                        required
                        value={formState.name}
                        onChange={(e) =>
                          setFormState((prev) => ({ ...prev, name: e.target.value }))
                        }
                        placeholder="Votre nom"
                        className="mt-2 w-full rounded-none border border-[#D1D5DB] bg-[#FFFFFF] px-4 py-3 text-sm text-[#0A0A0A] placeholder-[#9CA3AF] transition-colors focus:border-[#0A0A0A] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="minimal-email"
                        className="block text-xs font-bold uppercase tracking-wider text-[#0A0A0A]"
                      >
                        Email
                      </label>
                      <input
                        id="minimal-email"
                        name="email"
                        type="email"
                        required
                        value={formState.email}
                        onChange={(e) =>
                          setFormState((prev) => ({ ...prev, email: e.target.value }))
                        }
                        placeholder="vous@entreprise.fr"
                        className="mt-2 w-full rounded-none border border-[#D1D5DB] bg-[#FFFFFF] px-4 py-3 text-sm text-[#0A0A0A] placeholder-[#9CA3AF] transition-colors focus:border-[#0A0A0A] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="minimal-message"
                        className="block text-xs font-bold uppercase tracking-wider text-[#0A0A0A]"
                      >
                        Message
                      </label>
                      <textarea
                        id="minimal-message"
                        name="message"
                        rows={5}
                        required
                        value={formState.message}
                        onChange={(e) =>
                          setFormState((prev) => ({ ...prev, message: e.target.value }))
                        }
                        placeholder="Bonjour Elie, nous souhaitons échanger au sujet d'un stage..."
                        className="mt-2 w-full resize-y rounded-none border border-[#D1D5DB] bg-[#FFFFFF] px-4 py-3 text-sm text-[#0A0A0A] placeholder-[#9CA3AF] transition-colors focus:border-[#0A0A0A] focus:outline-none"
                      />
                    </div>

                    {formError && (
                      <p role="alert" className="text-xs font-medium text-[#0A0A0A] underline">
                        {formError}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={formStatus === 'submitting'}
                      className="inline-flex items-center justify-center border border-[#0A0A0A] bg-[#0A0A0A] px-8 py-3.5 text-xs font-bold uppercase tracking-wider text-[#FFFFFF] transition-colors hover:bg-[#FFFFFF] hover:text-[#0A0A0A] disabled:opacity-50"
                    >
                      {formStatus === 'submitting' ? 'ENVOI EN COURS...' : 'ENVOYER'}
                    </button>
                  </form>
                )}
              </div>

              <footer className="mt-20 border-t border-[#E5E7EB] pt-6 text-xs text-[#6B7280]">
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                  <span>© {new Date().getFullYear()} ELIE CHARDIN — EPITECH PROMO 2029</span>
                  <span className="font-mono text-xs uppercase tracking-wider text-[#6B7280]">
                    PARIS · LYON
                  </span>
                </div>
              </footer>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}
