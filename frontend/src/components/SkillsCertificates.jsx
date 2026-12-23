import { Maximize2 } from 'lucide-react';
import { resolvePublicAsset } from '../data/portfolioData';

export default function SkillsCertificates({
  skills,
  certificates,
  onPreviewCertificate,
}) {
  return (
    <section id="sertifikasi" className="section">
      <div className="container">
        <div className="section-head">
          <span className="section-index">05</span>
          <h2 className="section-title">Sertifikasi &amp; Kompetensi</h2>
        </div>

        {/* Visual Certificate Gallery */}
        <div className="subsection-label">
          Sertifikat Resmi ({certificates.length} Dokumen Terverifikasi — Klik untuk Memperbesar)
        </div>
        <div className="cert-gallery">
          {certificates.map((cert) => {
            const imgSrc = resolvePublicAsset(cert.imageUrl);
            return (
              <button
                key={cert.id}
                type="button"
                className="cert-gallery-card"
                onClick={() => onPreviewCertificate(cert)}
              >
                <div className="cert-thumb-frame">
                  <img src={imgSrc} alt={cert.title} className="cert-thumb-img" />
                  <span className="cert-hover-cta">
                    <Maximize2 size={14} />
                    Perbesar
                  </span>
                </div>
                <div className="cert-card-meta">
                  <div className="cert-card-top">
                    <span className="mono-label accent">{cert.roleLabel}</span>
                    <span className="mono-label">{cert.date}</span>
                  </div>
                  <h3 className="cert-card-title">{cert.title}</h3>
                  <p className="cert-card-issuer">{cert.issuer}</p>
                  {cert.credentialNo && (
                    <span className="cert-cred-no">{cert.credentialNo}</span>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* Clean 3-Column Hairline Competencies Matrix */}
        <div className="competency-matrix">
          <div className="competency-col">
            <div className="subsection-label">Hard Skills</div>
            <div className="hard-skill-rows">
              {skills.hardSkills.map((item) => (
                <div key={item.name} className="hard-skill-row">
                  <h4>{item.name}</h4>
                  <p>{item.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="competency-col">
            <div className="subsection-label">Tools &amp; Praktik</div>
            <ul className="practice-list">
              {skills.practicalDomains.map((domain) => (
                <li key={domain}>{domain}</li>
              ))}
            </ul>
          </div>

          <div className="competency-col">
            <div className="subsection-label">Soft Skills &amp; Manajemen</div>
            <ul className="clean-list">
              {skills.softSkills.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
