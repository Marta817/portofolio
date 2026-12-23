import rawPortfolio from './portfolio.json';

const activeRoles = rawPortfolio.experiences.filter((exp) => exp.isActive).length;

export const portfolioData = {
  ...rawPortfolio,
  stats: {
    totalInternships: (rawPortfolio.internships || []).length,
    totalProjects: rawPortfolio.projects.length,
    totalExperiences: rawPortfolio.experiences.length,
    activeRoles,
    totalCertificates: rawPortfolio.certificates.length,
  },
};

export function resolvePublicAsset(assetPath) {
  if (!assetPath) return '';
  if (/^https?:\/\//i.test(assetPath)) return assetPath;
  const base = import.meta.env.BASE_URL || '/';
  return `${base.replace(/\/$/, '')}/${assetPath.replace(/^\//, '')}`;
}

