import { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';

export default function ProjectsSection({ projects, githubUrl, githubLabel }) {
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [activeProject, setActiveProject] = useState(null);

  useEffect(() => {
    if (!activeProject) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setActiveProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeProject]);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.category)));
    return ['Semua', ...unique];
  }, [projects]);

  const visibleProjects = useMemo(() => {
    if (selectedCategory === 'Semua') return projects;
    return projects.filter((p) => p.category === selectedCategory);
  }, [projects, selectedCategory]);

  return (
    <section id="proyek" className="section">
      <div className="container">
        <div className="section-head-split">
          <div className="section-head">
            <span className="section-index">03</span>
            <h2 className="section-title">Proyek Pilihan</h2>
          </div>

          <div className="editorial-tabs" role="tablist" aria-label="Filter kategori proyek">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={selectedCategory === cat}
                className={`editorial-tab ${selectedCategory === cat ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="project-grid">
          {visibleProjects.map((project) => (
            <article key={project.id} className="project-item">
              <div className="project-item-main">
                <div className="project-meta">
                  <span className="mono-label">{project.code}</span>
                  <span className="meta-sep">/</span>
                  <span className="mono-label">{project.category}</span>
                </div>

                <h3 className="project-name">{project.title}</h3>
                <p className="project-partner-line">
                  {project.partner} · <span>{project.role}</span>
                </p>
                <p className="project-desc">{project.summary}</p>

                <div className="minimal-tags">
                  {project.tags.map((tag) => (
                    <span key={tag} className="minimal-tag">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="project-item-action">
                  <button
                    type="button"
                    className="text-action-btn"
                    onClick={() => setActiveProject(project)}
                  >
                    Lihat detail kontribusi
                    <ArrowUpRight size={15} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {githubUrl && (
          <div className="projects-github-bar">
            <span className="mono-label">REPOSITORI &amp; KODE PROYEK</span>
            <a
              href={githubUrl}
              target="_blank"
              rel="noreferrer"
              className="text-action-btn"
            >
              Lihat GitHub ({githubLabel || 'Marta817'})
              <ArrowUpRight size={15} />
            </a>
          </div>
        )}
      </div>

      {activeProject && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setActiveProject(null)}
        >
          <div className="detail-modal" onClick={(e) => e.stopPropagation()}>
            <div className="detail-modal-head">
              <div>
                <span className="mono-label accent">
                  {activeProject.code} · {activeProject.category}
                </span>
                <h3 id="project-modal-title" className="detail-modal-title">
                  {activeProject.title}
                </h3>
                <p className="project-partner-line">
                  {activeProject.partner} · <span>{activeProject.role}</span>
                </p>
              </div>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setActiveProject(null)}
                aria-label="Tutup detail proyek"
              >
                <X size={18} />
              </button>
            </div>

            <div className="detail-modal-body">
              <p className="about-paragraph">{activeProject.summary}</p>

              <div className="detail-modal-box">
                <span className="mono-label">RINCIAN KONTRIBUSI</span>
                <ul className="clean-list">
                  {activeProject.highlights.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>

              <div className="minimal-tags">
                {activeProject.tags.map((tag) => (
                  <span key={tag} className="minimal-tag">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
