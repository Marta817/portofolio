import { Maximize2 } from 'lucide-react';
import { resolvePublicAsset } from '../data/portfolioData';

export default function InternshipSection({ internships, onPreviewCertificate }) {
  if (!internships || internships.length === 0) return null;

  return (
    <section id="magang" className="section section-alt">
      <div className="container">
        <div className="section-head">
          <span className="section-index">02</span>
          <h2 className="section-title">Pengalaman Magang</h2>
        </div>

        <div className="internship-list-wrap">
          {internships.map((intern) => {
            const cert = intern.certificate;
            const certImg = cert ? resolvePublicAsset(cert.imageUrl) : null;

            return (
              <article key={intern.id} className="internship-feature">
                <div className="internship-info">
                  <div className="internship-meta-top">
                    <span className="mono-label accent">{intern.period}</span>
                    <span className="meta-sep">·</span>
                    <span className="mono-label">{intern.location}</span>
                  </div>

                  <h3 className="internship-title">{intern.role}</h3>
                  <p className="internship-company">{intern.organization}</p>
                  {intern.affiliation && (
                    <p className="internship-affiliation">{intern.affiliation}</p>
                  )}

                  <ul className="clean-list internship-bullets">
                    {intern.responsibilities.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>

                  <div className="minimal-tags">
                    {intern.tags.map((tag) => (
                      <span key={tag} className="minimal-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {cert && certImg && (
                  <div className="internship-cert-col">
                    <button
                      type="button"
                      className="cert-preview-trigger"
                      onClick={() => onPreviewCertificate(cert)}
                      aria-label={`Perbesar ${cert.title}`}
                    >
                      <div className="cert-thumb-frame">
                        <img
                          src={certImg}
                          alt={cert.title}
                          className="cert-thumb-img"
                        />
                        <span className="cert-hover-cta">
                          <Maximize2 size={14} />
                          Perbesar Sertifikat
                        </span>
                      </div>
                      <div className="cert-thumb-caption">
                        <strong>{cert.title}</strong>
                        <span>{cert.signatories} · {cert.date}</span>
                      </div>
                    </button>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

