/** Display-only SEO overlays. Never writes to the database. */

export const HOMEPAGE_SERVICE_SLUGS = [
  "custom-erp",
  "manufacturing",
  "web-development",
] as const;

export const HOMEPAGE_SERVICES = [
  {
    slug: "custom-erp",
    icon: "Database",
    title: "Custom Manufacturing Software & ERP",
    anchorLabel: "Custom Manufacturing Software Development",
    description:
      "Connect departments, BOMs, inventory, production scheduling, and reporting in one database-backed manufacturing ERP.",
    gradient: "from-blue-600 to-indigo-500",
    glow: "group-hover:shadow-indigo-500/20",
    number: "01",
  },
  {
    slug: "erp-for-plastic-industry",
    href: "/erp-for-plastic-industry",
    icon: "Factory",
    title: "ERP for Plastic Industry",
    anchorLabel: "ERP for Plastic Industry",
    description:
      "Shop-floor plastics ERP & MES for injection molding, extrusion, resin/regrind tracking, QC, and batch costing.",
    gradient: "from-slate-600 to-blue-500",
    glow: "group-hover:shadow-slate-500/20",
    number: "02",
  },
  {
    slug: "web-development",
    icon: "Globe",
    title: "Web Development Services in Pakistan",
    anchorLabel: "Web Development Services in Pakistan",
    description:
      "Build fast, SEO-ready Next.js websites, custom web applications, customer portals, and scalable SaaS platforms.",
    gradient: "from-primary-500 to-primary-400",
    glow: "group-hover:shadow-primary-500/20",
    number: "03",
  },
  {
    slug: "small-business",
    icon: "Layout",
    title: "Business Automation & SaaS",
    anchorLabel: "Custom Software for Small Business",
    description:
      "Automate manual work, connect existing tools and turn a product idea into a production-ready SaaS platform.",
    gradient: "from-cyan-500 to-accent-400",
    glow: "group-hover:shadow-accent-400/20",
    number: "04",
  },
] as const;

export function uniqueBySlugOrTitle<T extends { slug?: string; title?: string; id?: string }>(
  items: T[]
): T[] {
  const seenSlugs = new Set<string>();
  const seenTitles = new Set<string>();
  return items.filter((item) => {
    const slug = (item.slug || "").toLowerCase().trim();
    const title = (item.title || "").toLowerCase().trim();
    if (slug && seenSlugs.has(slug)) return false;
    if (title && seenTitles.has(title)) return false;
    if (slug) seenSlugs.add(slug);
    if (title) seenTitles.add(title);
    return true;
  });
}

export const PORTFOLIO_SEO: Record<string, { title: string; description: string }> = {
  "plastic-factory-erp": {
    title: "Plastic Factory ERP Case Study — Custom Manufacturing Software",
    description:
      "Case study: how MA Softs built a custom plastic and pipe factory ERP for production tracking, resin inventory, quality control, and supplier ledgers.",
  },
};

export function applyPortfolioSeo<T extends { slug?: string; title: string; description?: string }>(
  project: T
): T {
  if (!project.slug) return project;
  const seo = PORTFOLIO_SEO[project.slug];
  if (!seo) return project;
  return {
    ...project,
    title: seo.title,
    description: seo.description,
  };
}
