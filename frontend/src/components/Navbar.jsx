import { useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';

const NAV_ITEMS = [
  { href: '#tentang', label: 'Tentang' },
  { href: '#magang', label: 'Magang' },
  { href: '#proyek', label: 'Proyek' },
  { href: '#organisasi', label: 'Organisasi' },
  { href: '#sertifikasi', label: 'Sertifikasi' },
  { href: '#kontak', label: 'Kontak' },
];

export default function Navbar({ profile, theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a href="#beranda" className="brand-wordmark">
          <span className="brand-dot" aria-hidden="true" />
          <span>{profile.name}</span>
        </a>

        <nav aria-label="Navigasi utama">
          <ul className="nav-links">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="icon-btn"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'}
            title={theme === 'dark' ? 'Mode Terang' : 'Mode Gelap'}
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          <button
            type="button"
            className="icon-btn mobile-toggle"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Buka menu navigasi"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
        {NAV_ITEMS.map((item) => (
          <a
            key={item.href}
            href={item.href}
            onClick={() => setMenuOpen(false)}
          >
            {item.label}
          </a>
        ))}
      </div>
    </header>
  );
}
