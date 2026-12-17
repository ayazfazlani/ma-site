import { MetadataRoute } from 'next';
export const revalidate = 3600; // revalidate every hour
import dbConnect from '@/lib/mongodb';
import PostModel from '@/models/Post';
import ProjectModel from '@/models/Project';
import { servicesData } from '@/lib/services';
import ServiceModel from '@/models/Service';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://masofts.com';

  // Static routes with priorities
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/portfolio`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/services`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/erp-for-plastic-industry`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.95,
    },
    {
      url: `${baseUrl}/custom-software-development-company`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ];

  // Static service sub-pages
  const servicePages = [
    'custom-erp',
    'web-development',
    'manufacturing',
    'small-business',
    'analytics',
    'content',
    'ppc',
    'seo',
    'social-media',
  ];

  const serviceRoutes: MetadataRoute.Sitemap = servicePages.map((slug) => ({
    url: `${baseUrl}/services/${slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: ['custom-erp', 'web-development', 'manufacturing', 'small-business'].includes(slug) ? 0.9 : 0.8,
  }));

  const storedSlugs = new Set<string>();
  let storedServiceRoutes: MetadataRoute.Sitemap = [];
  try {
    await dbConnect();
    const storedServices = await ServiceModel.find({ active: true }).select('slug updatedAt').lean();
    storedServiceRoutes = storedServices
      .filter((service) => !servicePages.includes(service.slug))
      .map((service) => {
        storedSlugs.add(service.slug);
        return {
          url: `${baseUrl}/services/${service.slug}`,
          lastModified: service.updatedAt || new Date(),
          changeFrequency: 'monthly' as const,
          priority: 0.9,
        };
      });
  } catch {
    // DB unavailable during build - static service routes remain available
  }

  // Dynamic service sub-pages from servicesData (for [slug] routes)
  const dynamicServiceRoutes: MetadataRoute.Sitemap = servicesData
    .filter((s) => !servicePages.includes(s.slug) && !storedSlugs.has(s.slug))
    .map((s) => ({
      url: `${baseUrl}/services/${s.slug}`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    }));

  // Dynamic blog posts
  let blogRoutes: MetadataRoute.Sitemap = [];
  try {
    await dbConnect();
    const posts = await PostModel.find({ published: true })
      .select('slug updatedAt')
      .lean();
    blogRoutes = posts.map((post) => ({
      url: `${baseUrl}/blog/${post.slug}`,
      lastModified: post.updatedAt || new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    }));
  } catch {
    // DB unavailable during build – skip dynamic blog routes
  }

  // Dynamic portfolio projects
  let portfolioRoutes: MetadataRoute.Sitemap = [];
  try {
    await dbConnect();
    const projects = await ProjectModel.find({ active: true })
      .select('slug updatedAt')
      .lean();
    portfolioRoutes = projects.map((project) => ({
      url: `${baseUrl}/portfolio/${project.slug}`,
      lastModified: project.updatedAt || new Date(),
      changeFrequency: 'monthly' as const,
      priority: project.slug === 'plastic-factory-erp' ? 0.85 : 0.6,
    }));
  } catch {
    // DB unavailable during build – skip dynamic portfolio routes
  }

  return [
    ...staticRoutes,
    ...serviceRoutes,
    ...storedServiceRoutes,
    ...dynamicServiceRoutes,
    ...blogRoutes,
    ...portfolioRoutes,
  ];
}
