import { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';

export default function ContactSection({ profile }) {
  const [copiedField, setCopiedField] = useState('');

  async function handleCopy(text, field) {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => setCopiedField(''), 1800);
    } catch {
      // Abaikan jika browser membatasi clipboard API
    }
  }

  return (
    <section id="kontak" className="section section-alt">
      <div className="container">
        <div className="section-head">
          <span className="section-index">06</span>
          <h2 className="section-title">Kontak</h2>
        </div>

        <p className="contact-lead">
          Terbuka untuk peluang magang di bidang Quality Assurance, peluang kerja di bidang
          Quality Assurance atau Finance, serta kolaborasi proyek perangkat lunak maupun marketing
          communication.
        </p>

        <div className="contact-band">
          {/* Unified Email & WhatsApp / No. HP */}
          <div className="contact-cell contact-cell-primary">
            <span className="mono-label">EMAIL &amp; WHATSAPP / NO. HP</span>

            <div className="contact-pair">
              <div className="contact-line">
                <a href={`mailto:${profile.email}`} className="contact-main-link">
                  {profile.email}
                </a>
                <button
                  type="button"
                  className="copy-link-btn"
                  onClick={() => handleCopy(profile.email, 'email')}
                >
                  {copiedField === 'email' ? <Check size={13} /> : <Copy size={13} />}
                  {copiedField === 'email' ? 'Tersalin' : 'Salin'}
                </button>
              </div>

              <div className="contact-line">
                <a
                  href={profile.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="contact-main-link"
                >
                  {profile.phone}
                  <ArrowUpRight size={15} />
                </a>
                <button
                  type="button"
                  className="copy-link-btn"
                  onClick={() => handleCopy(profile.phone, 'phone')}
                >
                  {copiedField === 'phone' ? <Check size={13} /> : <Copy size={13} />}
                  {copiedField === 'phone' ? 'Tersalin' : 'Salin'}
                </button>
              </div>
            </div>
          </div>

          {/* LinkedIn & GitHub */}
          <div className="contact-cell">
            <span className="mono-label">LINKEDIN &amp; GITHUB</span>

            <div className="contact-pair">
              <div className="contact-profile-item">
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="contact-main-link accent"
                >
                  LinkedIn · Marta Safitri
                  <ArrowUpRight size={15} />
                </a>
                <span className="contact-sub">{profile.linkedinLabel}</span>
              </div>

              {profile.github && (
                <div className="contact-profile-item">
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noreferrer"
                    className="contact-main-link"
                  >
                    GitHub · @Marta817
                    <ArrowUpRight size={15} />
                  </a>
                  <span className="contact-sub">{profile.githubLabel}</span>
                </div>
              )}
            </div>
          </div>

          {/* Location */}
          <div className="contact-cell">
            <span className="mono-label">DOMISILI &amp; KAMPUS</span>
            <div className="contact-static-value">{profile.location}</div>
            <span className="contact-sub">
              {profile.university} · {profile.program}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
