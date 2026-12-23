import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { resolvePublicAsset } from '../data/portfolioData';

export default function Hero({ profile, stats }) {
  const heroPhoto = resolvePublicAsset(profile.heroPhotoUrl);
  const firstName = profile.firstName || 'MARTA';
  const lastName = profile.lastName || 'SAFITRI';

  return (
    <section id="beranda" className="hero-editorial">
      <div className="container">
        <div className="hero-topbar">
          <span>{profile.program.toUpperCase()} · {profile.location.toUpperCase()}</span>
          <span>{profile.university.toUpperCase()}</span>
        </div>

        <div className="hero-stage">
          <div className="hero-backdrop-word" aria-hidden="true">
            PORTFOLIO
          </div>

          <div className="hero-columns">
            {/* Left: Disciplines + Crisp Positioning */}
            <div className="hero-col-left">
              <div className="hero-index-label">FOKUS UTAMA</div>
              <ul className="hero-disciplines">
                {profile.disciplines.map((item, idx) => (
                  <li key={item}>
                    <span className="discipline-num">0{idx + 1}</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <p className="hero-summary">{profile.tagline}</p>

              <div className="hero-actions">
                <a href="#proyek" className="btn btn-primary">
                  Lihat Proyek
                  <ArrowDownRight size={16} />
                </a>
                <a href="#kontak" className="btn btn-secondary">
                  Kontak
                  <ArrowUpRight size={16} />
                </a>
              </div>
            </div>

            {/* Center: Cutout Photo IN FRONT of PORTFOLIO */}
            <div className="hero-col-center">
              <div className="hero-crimson-glow" aria-hidden="true" />
              <img
                src={heroPhoto}
                alt={`Foto ${profile.name}`}
                className="hero-cutout"
              />
            </div>

            {/* Right: Name Beside Photo + Academic Affiliation + Clean Metrics */}
            <div className="hero-col-right">
              <h1 className="hero-name">
                <span>{firstName}</span>
                <span>{lastName}</span>
              </h1>
              <p className="hero-affiliation">
                {profile.university}
                <span>{profile.program} · Angkatan 2024</span>
              </p>

              <div className="hero-metrics" aria-label="Ringkasan rekam jejak">
                <div className="metric-cell">
                  <strong>{String(stats.totalInternships).padStart(2, '0')}</strong>
                  <span>Magang BUMN</span>
                </div>
                <div className="metric-cell">
                  <strong>{String(stats.totalProjects).padStart(2, '0')}</strong>
                  <span>Proyek Nyata</span>
                </div>
                <div className="metric-cell">
                  <strong>{stats.totalExperiences}</strong>
                  <span>Organisasi</span>
                </div>
              </div>

              <div className="hero-inline-links">
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
                <span aria-hidden="true">/</span>
                <a href={profile.github} target="_blank" rel="noreferrer">
                  GitHub
                </a>
                <span aria-hidden="true">/</span>
                <a href={profile.linkedin} target="_blank" rel="noreferrer">
                  LinkedIn
                </a>
                <span aria-hidden="true">/</span>
                <a href={profile.whatsappUrl} target="_blank" rel="noreferrer">
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
