import { useEffect } from 'react';
import { ExternalLink, X } from 'lucide-react';
import { resolvePublicAsset } from '../data/portfolioData';

export default function CertificateLightbox({ certificate, onClose }) {
  useEffect(() => {
    if (!certificate) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [certificate, onClose]);

  if (!certificate) return null;

  const imgSrc = resolvePublicAsset(certificate.imageUrl);
  const pdfSrc = certificate.pdfUrl ? resolvePublicAsset(certificate.pdfUrl) : null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cert-lightbox-title"
      onClick={onClose}
    >
      <div className="lightbox-card" onClick={(e) => e.stopPropagation()}>
        <div className="lightbox-header">
          <div>
            <span className="mono-label">
              {certificate.credentialNo || certificate.signatories || 'Sertifikat Resmi'} ·{' '}
              {certificate.date}
            </span>
            <h3 id="cert-lightbox-title" className="lightbox-title">
              {certificate.title}
            </h3>
            <p className="lightbox-issuer">{certificate.issuer}</p>
          </div>

          <div className="lightbox-actions">
            {pdfSrc && (
              <a
                href={pdfSrc}
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary btn-sm"
              >
                Buka PDF
                <ExternalLink size={14} />
              </a>
            )}
            <button
              type="button"
              className="icon-btn"
              onClick={onClose}
              aria-label="Tutup tampilan sertifikat"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        <div className="lightbox-stage">
          <img src={imgSrc} alt={certificate.title} className="lightbox-image" />
        </div>
      </div>
    </div>
  );
}

