import './App.css'

const profile = {
  name: 'Deepansh',
  role: 'Senior Mobile Engineer',
  location: 'India',
  email: 'deepansh@example.com',
  phone: '+91 90000 00000',
  linkedin: 'https://www.linkedin.com',
  github: 'https://github.com',
  summary:
    'Senior mobile engineer focused on building scalable Android and cross-platform applications with excellent performance, clean architecture, and measurable product impact.',
}

const highlights = [
  { label: 'Years of Experience', value: '6+' },
  { label: 'Apps Launched', value: '15+' },
  { label: 'Play Store Rating', value: '4.7/5' },
]

const skills = [
  'Kotlin',
  'Java',
  'Jetpack Compose',
  'Android SDK',
  'Flutter',
  'React Native',
  'REST & GraphQL',
  'Firebase',
  'CI/CD',
  'Unit & UI Testing',
  'MVVM / MVI',
  'Agile',
]

const experience = [
  {
    role: 'Senior Mobile Engineer',
    company: 'Tech Product Company',
    duration: '2022 - Present',
    points: [
      'Led architecture and delivery for a flagship app used by 1M+ users.',
      'Reduced crash rate by 40% by improving observability and stability practices.',
      'Introduced modularization and CI pipelines to speed up releases by 30%.',
    ],
  },
  {
    role: 'Mobile Developer',
    company: 'Digital Solutions Studio',
    duration: '2019 - 2022',
    points: [
      'Built and shipped consumer and enterprise apps across Android and Flutter.',
      'Collaborated with product and design to improve retention and engagement.',
      'Implemented automated testing strategy for critical user journeys.',
    ],
  },
]

const projects = [
  {
    name: 'Commerce Mobile Platform',
    impact: 'Scaled to 500K monthly active users',
    stack: 'Kotlin, Jetpack Compose, Firebase, GraphQL',
  },
  {
    name: 'Field Operations App',
    impact: 'Cut reporting time by 55% for operations teams',
    stack: 'Flutter, BLoC, REST APIs, Offline sync',
  },
  {
    name: 'Finance Insights App',
    impact: 'Increased daily active users by 25%',
    stack: 'React Native, TypeScript, Analytics',
  },
]

const education = {
  degree: 'Bachelor of Technology in Computer Science',
  institute: 'Your University Name',
  year: '2015 - 2019',
}

function App() {
  return (
    <main className="portfolio-shell">
      <header className="hero-panel">
        <p className="eyebrow">Portfolio</p>
        <h1>
          {profile.name}
          <span>{profile.role}</span>
        </h1>
        <p className="summary">{profile.summary}</p>

        <div className="highlight-grid" aria-label="Career highlights">
          {highlights.map((item) => (
            <article className="highlight-card" key={item.label}>
              <p className="highlight-value">{item.value}</p>
              <p className="highlight-label">{item.label}</p>
            </article>
          ))}
        </div>

        <div className="hero-actions">
          <a href={`mailto:${profile.email}`}>Email Me</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        </div>
      </header>

      <section className="panel" aria-labelledby="about-heading">
        <div className="panel-heading">
          <p className="panel-index">01</p>
          <h2 id="about-heading">About</h2>
        </div>
        <div className="about-grid">
          <p>
            I specialize in delivering robust mobile products from discovery to
            release. My focus areas include architecture modernization,
            performance optimization, and building teams that ship reliably.
          </p>
          <ul>
            <li>Location: {profile.location}</li>
            <li>Phone: {profile.phone}</li>
            <li>Email: {profile.email}</li>
          </ul>
        </div>
      </section>

      <section className="panel" aria-labelledby="skills-heading">
        <div className="panel-heading">
          <p className="panel-index">02</p>
          <h2 id="skills-heading">Core Skills</h2>
        </div>
        <ul className="chip-list">
          {skills.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
      </section>

      <section className="panel" aria-labelledby="experience-heading">
        <div className="panel-heading">
          <p className="panel-index">03</p>
          <h2 id="experience-heading">Experience</h2>
        </div>
        <div className="timeline">
          {experience.map((job) => (
            <article className="timeline-card" key={`${job.company}-${job.role}`}>
              <p className="timeline-duration">{job.duration}</p>
              <h3>{job.role}</h3>
              <p className="company">{job.company}</p>
              <ul>
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="panel" aria-labelledby="projects-heading">
        <div className="panel-heading">
          <p className="panel-index">04</p>
          <h2 id="projects-heading">Selected Projects</h2>
        </div>
        <div className="project-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.name}>
              <h3>{project.name}</h3>
              <p>{project.impact}</p>
              <p className="stack">{project.stack}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="panel" aria-labelledby="education-heading">
        <div className="panel-heading">
          <p className="panel-index">05</p>
          <h2 id="education-heading">Education</h2>
        </div>
        <article className="education-card">
          <h3>{education.degree}</h3>
          <p>{education.institute}</p>
          <p>{education.year}</p>
        </article>
      </section>

      <footer className="contact-panel" aria-labelledby="contact-heading">
        <h2 id="contact-heading">Let us build something impactful.</h2>
        <p>
          Reach out at <a href={`mailto:${profile.email}`}>{profile.email}</a>.
        </p>
        <ul>
          <li>
            <a href={profile.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
          </li>
          <li>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </li>
        </ul>
      </footer>
    </main>
  )
}

export default App
