export default function Footer({ profile }) {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span>© {year} {profile.name}</span>
        <span>{profile.university} · {profile.program}</span>
      </div>
    </footer>
  );
}
