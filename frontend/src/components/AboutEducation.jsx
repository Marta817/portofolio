import { resolvePublicAsset } from '../data/portfolioData';

export default function AboutEducation({ profile, education }) {
  const cutoutUrl = resolvePublicAsset(profile.heroPhotoUrl);

  return (
    <section id="tentang" className="section">
      <div className="container">
        <div className="section-head">
          <span className="section-index">01</span>
          <h2 className="section-title">Tentang &amp; Pendidikan</h2>
        </div>

        <div className="about-layout">
          <div className="about-left">
            <div className="about-bio-row">
              <div className="studio-portrait">
                <img
                  src={cutoutUrl}
                  alt={`Potret ${profile.name}`}
                  className="studio-portrait-img"
                />
              </div>
              <div>
                <p className="about-paragraph">{profile.about}</p>
              </div>
            </div>

            <div className="focus-list">
              {profile.focusList.map((item) => (
                <div key={item.label} className="focus-row">
                  <span className="focus-label">{item.label}</span>
                  <p className="focus-detail">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="education-ledger">
            <div className="ledger-heading">Riwayat Pendidikan</div>
            {education.map((edu) => (
              <article key={edu.id} className="edu-row">
                <div className="edu-row-top">
                  <div>
                    <h3 className="edu-school">{edu.institution}</h3>
                    <p className="edu-major">{edu.degree}</p>
                  </div>
                  <span className="mono-label">{edu.period}</span>
                </div>
                <ul className="clean-list">
                  {edu.highlights.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
