export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Gives every project the last part of its address, taken from its title. Not from `Project.slug`: that one
 * keeps the title the row was created with, so an edited row would be served under another project's name.
 */
export function withSlugs<T extends { title: string }>(projects: T[]): (T & { slug: string })[] {
  const seen = new Map<string, number>();
  return projects.map((project) => {
    const base = slugify(project.title) || 'proyek';
    const n = (seen.get(base) ?? 0) + 1;
    seen.set(base, n);
    return { ...project, slug: n === 1 ? base : `${base}-${n}` };
  });
}
