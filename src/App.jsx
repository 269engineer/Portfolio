import { useEffect, useState } from 'react';

const profile = {
  name: 'ISSA MOEVA Aïssa',
  role: 'Ingénieur en systèmes d’information & transformation digitale',
  location: 'Maroc',
  tagline:
    'Je conçois des solutions numériques qui relient les applications, les données et les infrastructures.',
  linkedin: 'https://km.linkedin.com/in/aissa-issa-moeva',
  github: 'https://github.com/269engineer',
  email: 'engin.aissa269@gmail.com',
};

const navigationLinks = [
  { title: 'À propos', href: '#apropos' },
  { title: 'Expériences', href: '#experiences' },
  { title: 'Formation', href: '#formation' },
  { title: 'Projets', href: '#projets' },
  { title: 'Compétences', href: '#competences' },
  { title: 'Contact', href: '#contact' },
];

const projects = [
  {
    num: '01',
    tag: 'IoT / Data',
    name: 'Surveillance de la qualité de l’air',
    text: 'Prototype de suivi de la qualité de l’air, collecte de mesures, traitement des flux et visualisation en temps réel.',
    tools: ['ESP32', 'MicroPython', 'MQTT', 'Node-RED', 'MySQL', 'React.js + Vite'],
  },
  {
    num: '02',
    tag: 'Full Stack / DevOps',
    name: 'Heaven Palace',
    text: 'Application web avec interfaces client et administration, API et architecture conteneurisée.',
    tools: ['React', 'Flask', 'PostgreSQL', 'Docker', 'Nginx'],
  },
  {
    num: '03',
    tag: 'E-commerce',
    name: 'OccasCarShop',
    text: 'Application e-commerce dédiée aux voitures d’occasion, avec une architecture backend Java et une authentification prévue via Keycloak.',
    tools: ['Java', 'Spring Boot', 'Keycloak'],
  },
  {
    num: '04',
    tag: 'Formulaires',
    name: 'FormBuilder App',
    text: 'Application de création de formulaires sous forme de chatbot.',
    tools: ['React + Vite', 'TypeScript', 'Next.js', 'Supabase', 'Zod', 'CSS'],
  },
  {
    num: '05',
    tag: 'Portfolio',
    name: 'Portfolio React',
    text: 'Portfolio personnel développé avec React.js et Vite, mettant en avant mes projets et compétences.',
    tools: ['React + Vite', 'CSS'],
  },
  {
    num: '06',
    tag: 'E-commerce',
    name: 'CarRental',
    text: 'Application e-commerce de location de voitures avec paiement en ligne via Stripe.',
    tools: ['Java', 'Spring Boot', 'JPA', 'Stripe', 'HTML & CSS', 'JavaScript', 'Spring Security'],
  },
  {
    num: '07',
    tag: 'IA / Deep Learning',
    name: 'Face Recognition',
    text: 'Modèle de deep learning pour la reconnaissance des expressions faciales.',
    tools: ['Python', 'Jupyter', 'Base de données Kaggle'],
  },
];

const experiences = [
  {
    poste: 'Ingénieur informatique stagiaire',
    lieu: 'Proxicom',
    location: 'Rabat, Maroc',
    date: 'Novembre 2026 - Aujourd’hui',
    tasks: 'Développement full stack & DevOps',
  },
  {
    poste: 'Associé',
    lieu: 'DIGITECH Multi Services SARL',
    location: 'Moroni, Comores',
    date: 'Septembre 2024 - Aujourd’hui',
    tasks: 'Installation réseau, vidéosurveillance, maintenance et développement d’applications',
  },
  {
    poste: 'Ingénieur logiciel stagiaire',
    lieu: 'Tynoc Tech',
    location: 'Full remote (Inde / LinkedIn)',
    date: 'Octobre 2026 - Novembre 2026',
    tasks: 'Développement full stack & DevOps',
  },
  {
    poste: 'Stagiaire PFE',
    lieu: 'SLATEL',
    location: 'Rabat, Maroc',
    date: 'Mars 2026 - Juillet 2026',
    tasks: 'IoT & développement full stack',
  },
  {
    poste: 'Stagiaire développement mobile',
    lieu: 'Eldoverse SARL',
    location: 'Rabat, Maroc',
    date: 'Août 2025 - Septembre 2025',
    tasks: 'Conception & design frontend',
  },
  {
    poste: 'Développeur web',
    lieu: 'Freelance',
    location: 'Moroni, Comores',
    date: 'Août 2024 - Octobre 2024',
    tasks: 'Développement full stack (site de l’Office comorien des produits de rente)',
  },
  {
    poste: 'Chef de maintenance informatique et réseaux',
    lieu: 'SHARLYoung Corporation',
    location: 'Moroni, Comores',
    date: 'Novembre 2022 - Juillet 2024',
    tasks: 'Maintenance informatique et réseaux',
  },
];

const education = [
  {
    title: 'Diplôme d’ingénieur d’État en Systèmes d’Information et Transformation Digitale',
    institution: 'Université Privée de Fès, campus Rabat-Agdal, Maroc',
    date: 'Septembre 2024 - Juillet 2026',
  },
  {
    title: 'Licence professionnelle en Administration et Sécurité des Réseaux',
    institution: 'Institut universitaire de technologie (IUT) de l’Université des Comores, Moroni',
    date: 'Septembre 2022 - Novembre 2023',
  },
  {
    title: 'Formation en maintenance informatique et réseaux',
    institution: 'ACTIC Academy, Moroni, Comores',
    date: 'Août 2022 - Mars 2023',
  },
  {
    title: 'DUT en Génie informatique',
    institution: 'Institut universitaire de technologie (IUT) de l’Université des Comores, Moroni',
    date: 'Septembre 2020 - Juillet 2022',
  },
  {
    title: 'Première année en Réseaux télécommunications et informatique de gestion',
    institution: 'Université Africaine des Métiers d’Ingénierie',
    date: 'Septembre 2019 - Juillet 2020',
  },
  {
    title: 'Baccalauréat scientifique (série C)',
    institution: 'École Privée Mtsashiwa, Chouani, Comores',
    date: 'Septembre 2018 - Juillet 2019',
  },
];
const img = {
  src: "../img/myphoto2.jpeg",
};
const text=[
  "Je suis ISSA MOEVA AÏSSA",
  "Ingénieur SI et Transformation Digitale",
  "Développeur Full Stack & Administrateur réseaux",
  "Passionné par l'IA, la Data et la cybersécurité",
  "Je transforme des idées en solution digitale innovante",
  "j'imagine, je conçois et je développe des solutions intélligentes"
];
const skillGroups = [
  {
    name: 'Développement',
    icon: '✳',
    skills: ['React', 'JavaScript', 'Python', 'Flask', 'Java', 'Spring Boot', 'API REST'],
  },
  {
    name: 'Infrastructure & sécurité',
    icon: '⬡',
    skills: ['Docker', 'Nginx', 'Linux', 'Réseaux', 'Keycloak'],
  },
  {
    name: 'Data & IoT',
    icon: '◉',
    skills: ['PostgreSQL', 'MySQL', 'MQTT', 'Node-RED', 'Grafana', 'ESP32', 'Python & MicroPython'],
  },
  {
    name: 'Autres',
    icon: '⚙️',
    skills: ['Maintenance informatique & réseaux', 'VoIP'],
  },
  { name: 'OS', icon: '💻', skills: ['Linux', 'Windows', 'macOS'] },
  {
    name: 'Outils',
    icon: '🛠️',
    skills: ['Figma', 'Git & GitHub', 'Codex', 'Canva', 'Claude', 'Jira', 'Adobe Premiere Pro'],
  },
];

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="header">
      <a className="brand" href="#accueil" aria-label="Retour à l’accueil">
        <span className="brand-mark">◈</span> ISSA MOEVA AÏSSA<span className="brand-dot">.</span>
      </a>

      <button
        type="button"
        className="menu-button"
        onClick={() => setMenuOpen((isOpen) => !isOpen)}
        aria-expanded={menuOpen}
        aria-label="Afficher le menu"
      >
        ☰
      </button>

      <nav className={menuOpen ? 'nav open' : 'nav'} aria-label="Navigation principale">
        {navigationLinks.map(({ title, href }) => (
          <a key={href} href={href} onClick={() => setMenuOpen(false)}>
            {title}
          </a>
        ))}
      </nav>
    </header>
  );
}

function HeroSection() {
  const [texte, seTTexte]=useState("");
  const [index, setIndex]=useState(0);
  const [phrase, setPhrase]=useState(text[0]);

  useEffect(()=>{
    if(index < phrase.length){
      const timer = setTimeout(()=>{
        seTTexte(phrase.slice(0, index+1));
        setIndex(index+1);
      }, 100);
      return()=>clearTimeout(timer);
    }
    const timer = setTimeout(()=>{
      let nouvellePhrase;
      do{
        nouvellePhrase = text[Math.floor(Math.random()*text.length)];
      } while(nouvellePhrase === phrase && text.length > 1);
      setPhrase(nouvellePhrase);
      seTTexte("");
      setIndex(0);
    }, 2000);
    return()=>clearTimeout(timer);
  }, [index, phrase]);
  return (
    <section className="hero section" id="accueil">
      <div className="hero-copy">
        <span className="eyebrow">
          <span className="status-dot" /> {texte}
        </span>
        <h1>
          Créons des solutions
          <br />
          <span>qui font la différence.</span>
        </h1>
        <p className="hero-role">{profile.role}</p>
        <p className="intro">{profile.tagline}</p>
        <div className="actions">
          <a href="#projets" className="btn primary">
            Explorer mes projets <span>↗</span>
          </a>
          <a href="#contact" className="btn secondary">
            Me contacter <span>→</span>
          </a>
        </div>
        <div className="hero-foot">
          <span>⌁ {profile.location}</span>
          <span>Développement · Cloud · Data · IoT</span>
        </div>
      </div>

      <div className="hero-art" aria-hidden="true">
        <div className="orbit orbit-one" />
        <div className="orbit orbit-two" />
        <div className="core">
          <span>&lt;/&gt;</span>
        </div>
        <span className="orbit-label label-a">BUILD</span>
        <span className="orbit-label label-b">CONNECT</span>
        <span className="orbit-label label-c">INNOVATE</span>
        <div className="spark s1" />
        <div className="spark s2" />
        <div className="spark s3" />
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section className="section about" id="apropos">
      <div className="section-top">
        <span className="kicker">01 / PRÉSENTATION</span>
        <h2>
          À propos <em>de moi</em>
        </h2>
      </div>
      <div className="about-grid">
        <div className="about-photo-frame">
          <img className="about-photo" src={img.src} alt="Portrait d’Issa Moeva Aïssa" />
        </div>
        <div className="about-copy">
          <p className="statement">
            Technologie, innovation et <span>impact concret.</span>
          </p>
          <div className="about-body">
          <p>
            Je suis ingénieur en systèmes d’information et transformation digitale. Mon parcours couvre
            le développement web full stack, les infrastructures, les réseaux, l'IoT et la valorisation des
            données.
          </p>
          <p>
            J’aime concevoir des produits cohérents de bout en bout, du backend à l’expérience
            utilisateur, en passant par le déploiement et l’intégration de services.
          </p>
          <div className="interests">
            <span>Ingénierie logicielle</span>
            <span>Transformation digitale</span>
            <span>IoT & Data</span>
            <span>Cybersécurité</span>
          </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SectionHeading({ number, label, children, description }) {
  return (
    <div className="section-top">
      <span className="kicker">
        {number} / {label}
      </span>
      <h2>{children}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function ExperiencesSection() {
  return (
    <section className="section experiences" id="experiences">
      <SectionHeading number="02" label="PARCOURS">
        Mes <em>expériences</em>
      </SectionHeading>

      <div className="experience-list">
        {experiences.map((experience, index) => (
          <article className="experience-card" key={`${experience.lieu}-${experience.date}`}>
            <div className="experience-marker" aria-hidden="true">
              {String(index + 1).padStart(2, '0')}
            </div>
            <div className="experience-content">
              <div className="experience-heading">
                <div>
                  <h3>{experience.poste}</h3>
                  <p className="experience-company">{experience.lieu} · {experience.location}</p>
                </div>
                <span className="experience-date">{experience.date}</span>
              </div>
              <p className="experience-tasks">{experience.tasks}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function EducationSection() {
  return (
    <section className="section education" id="formation">
      <SectionHeading number="03" label="FORMATION">
        Mon parcours <em>académique</em>
      </SectionHeading>

      <div className="experience-list education-list">
        {education.map((item, index) => (
          <article className="experience-card education-card" key={`${item.institution}-${item.date}`}>
            <div className="experience-marker" aria-hidden="true">
              {String(index + 1).padStart(2, '0')}
            </div>
            <div className="experience-content">
              <div className="experience-heading">
                <div>
                  <h3>{item.title}</h3>
                  <p className="experience-company">{item.institution}</p>
                </div>
                <span className="experience-date">{item.date}</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function ProjectsSection() {
  return (
    <section className="section projects" id="projets">
      <SectionHeading
        number="04"
        label="RÉALISATIONS"
        description="Un aperçu de mes travaux, de l’objet connecté à l’application full stack."
      >
        Projets <em>sélectionnés</em>
      </SectionHeading>

      <div className="project-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.num}>
            <div className="card-top">
              <span>{project.num} / PROJET</span>
              <span className="card-arrow">↗</span>
            </div>
            <div className="project-visual" aria-hidden="true">
              <span>{project.num}</span>
              <div className="visual-disc" />
            </div>
            <span className="project-tag">{project.tag}</span>
            <h3>{project.name}</h3>
            <p>{project.text}</p>
            <div className="tags">
              {project.tools.map((tool) => (
                <span key={tool}>{tool}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function SkillsSection() {
  return (
    <section className="section skills" id="competences">
      <SectionHeading number="05" label="EXPERTISE">
        Ma boîte <em>à outils</em>
      </SectionHeading>

      <div className="skill-grid">
        {skillGroups.map((group) => (
          <article className="skill-card" key={group.name}>
            <div className="skill-icon">{group.icon}</div>
            <h3>{group.name}</h3>
            <div className="skills-list">
              {group.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section className="section contact" id="contact">
      <span className="kicker">06 / CONTACT</span>
      <h2>
        Construisons quelque chose <em>ensemble.</em>
      </h2>
      <p>Une idée, une collaboration ou une opportunité ? Échangeons.</p>
      <div className="actions">
        {profile.email ? (
          <a
            className="btn primary"
            href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}`}
            target="_blank"
            rel="noreferrer"
          >
            Envoyer un email ↗
          </a>
        ) : (
          <span className="contact-note">
            Ajoute ton adresse email dans <strong>src/App.jsx</strong> pour activer le contact.
          </span>
        )}
        {profile.linkedin && (
          <a href={profile.linkedin} className="btn secondary" target="_blank" rel="noreferrer">
            LinkedIn ↗
          </a>
        )}
        {profile.github && (
          <a href={profile.github} className="btn secondary" target="_blank" rel="noreferrer">
            GitHub ↗
          </a>
        )}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <span>
        © {new Date().getFullYear()} {profile.name}. Tous droits réservés.
      </span>
    </footer>
  );
}

function BackToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const updateVisibility = () => setVisible(window.scrollY > 120);
    updateVisibility();
    window.addEventListener('scroll', updateVisibility, { passive: true });
    return () => window.removeEventListener('scroll', updateVisibility);
  }, []);

  return (
    <a
      className={`back-to-top${visible ? ' is-visible' : ''}`}
      href="#accueil"
      aria-label="Retour en haut de page"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
    >
      <span className="back-to-top-icon" aria-hidden="true">
        <span className="back-to-top-arrow">↑</span>
        <span className="back-to-top-code">&lt;/&gt;</span>
      </span>
    </a>
  );
}

export default function App() {
  return (
    <div className="site">
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <ExperiencesSection />
        <EducationSection />
        <ProjectsSection />
        <SkillsSection />
        <ContactSection />
      </main>
      <Footer />
      <BackToTopButton />
    </div>
  );
}
