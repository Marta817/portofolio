import { useMemo, useState } from 'react';
import { Award, ChevronDown } from 'lucide-react';

const TABS = [
  'Semua',
  'Aktif',
  'Kepemimpinan & Keuangan',
  'Marketing & Ekraf',
  'Kepanitiaan & Sosial',
];

export default function ExperienceSection({
  experiences,
  certificates,
  onPreviewCertificate,
}) {
  const [activeTab, setActiveTab] = useState('Semua');
  const [openIds, setOpenIds] = useState(() => new Set(['exp-ketupel-workshop']));

  const certById = useMemo(() => {
    const map = new Map();
    for (const c of certificates || []) {
      map.set(c.id, c);
    }
    return map;
  }, [certificates]);

  const featuredRoles = useMemo(
    () => experiences.filter((exp) => exp.featured),
    [experiences]
  );

  const counts = useMemo(() => {
    const map = {
      Semua: experiences.length,
      Aktif: experiences.filter((e) => e.isActive).length,
    };
    for (const exp of experiences) {
      map[exp.category] = (map[exp.category] || 0) + 1;
    }
    return map;
  }, [experiences]);

  const filtered = useMemo(() => {
    if (activeTab === 'Semua') return experiences;
    if (activeTab === 'Aktif') return experiences.filter((e) => e.isActive);
    return experiences.filter((e) => e.category === activeTab);
  }, [experiences, activeTab]);

  function toggleRow(id) {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  return (
    <section id="organisasi" className="section section-alt">
      <div className="container">
        <div className="section-head">
          <span className="section-index">04</span>
          <h2 className="section-title">Organisasi &amp; Kepanitiaan</h2>
        </div>

        {/* Curated Top 4 Leadership Roles */}
        <div className="subsection-label">Peran Kepemimpinan &amp; Strategis Utama</div>
        <div className="leadership-grid">
          {featuredRoles.map((exp) => {
            const linkedCert = exp.certificateId ? certById.get(exp.certificateId) : null;

            return (
              <article key={exp.id} className="leadership-card">
                <div className="leadership-top">
                  <span className={`mono-label ${exp.isActive ? 'accent' : ''}`}>
                    {exp.period}
                  </span>
                  {exp.isActive && <span className="live-indicator">Aktif</span>}
                </div>

                <h3 className="leadership-role">{exp.role}</h3>
                <p className="leadership-org">{exp.organization}</p>

                <ul className="clean-list">
                  {exp.responsibilities.slice(0, 3).map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                {linkedCert && (
                  <div className="leadership-cert-action">
                    <button
                      type="button"
                      className="cert-inline-btn"
                      onClick={() => onPreviewCertificate(linkedCert)}
                    >
                      <Award size={14} />
                      Lihat Sertifikat Ketua Pelaksana
                    </button>
                  </div>
                )}
              </article>
            );
          })}
        </div>

        {/* Full 20-Item Editorial Expandable Ledger */}
        <div className="ledger-toolbar">
          <div className="subsection-label" style={{ marginBottom: 0 }}>
            Riwayat Lengkap ({experiences.length} Peran)
          </div>

          <div className="editorial-tabs" role="tablist" aria-label="Filter riwayat organisasi">
            {TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={activeTab === tab}
                className={`editorial-tab ${activeTab === tab ? 'active' : ''}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab} <span className="tab-count">{counts[tab] || 0}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="exp-ledger">
          {filtered.map((exp) => {
            const isOpen = openIds.has(exp.id);
            const linkedCert = exp.certificateId ? certById.get(exp.certificateId) : null;

            return (
              <div key={exp.id} className={`ledger-item ${isOpen ? 'open' : ''}`}>
                <button
                  type="button"
                  className="ledger-trigger"
                  onClick={() => toggleRow(exp.id)}
                  aria-expanded={isOpen}
                >
                  <span className="ledger-period">{exp.period}</span>
                  <span className="ledger-role-col">
                    <strong>{exp.role}</strong>
                    <span className="ledger-org">{exp.organization}</span>
                  </span>
                  <span className="ledger-cat">
                    {exp.isActive ? 'Aktif' : exp.category}
                  </span>
                  <ChevronDown size={16} className="ledger-chevron" />
                </button>

                {isOpen && (
                  <div className="ledger-body">
                    <ul className="clean-list">
                      {exp.responsibilities.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                    {linkedCert && (
                      <div style={{ marginTop: '0.85rem' }}>
                        <button
                          type="button"
                          className="cert-inline-btn"
                          onClick={() => onPreviewCertificate(linkedCert)}
                        >
                          <Award size={14} />
                          Lihat Sertifikat Resmi ({linkedCert.credentialNo})
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
