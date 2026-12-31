export interface PortfolioProject {
  _id: string;
  title: string;
  description: string;
  category?: string;
  link?: string;
  linkLabel?: string;
  github?: string;
  featured?: boolean;
}

export function removeLegacyProjects<T extends { title: string }>(projects: T[]): T[] {
  const replacedProjects = /xpress\s*vpn|natural\s*remedies|mindwell/i;
  return projects.filter((project) => !replacedProjects.test(project.title));
}
