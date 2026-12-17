// src/app/services/[slug]/ServiceDetailClient.tsx
"use client";

import { motion } from "framer-motion";
import {
  Check,
  ArrowRight,
  CheckCircle,
  Layers,
  Code2,
  Database,
  Cpu,
  Globe,
  Settings,
  Layout,
  Zap,
  Search,
  BarChart,
  Target,
  Users,
  ShieldCheck,
  TrendingUp,
  Lightbulb,
  Rocket,
  Factory,
  Briefcase,
  ChevronDown,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useTheme } from "@/components/ThemeProvider";
import JsonLd from "@/components/JsonLd";
import TestimonialsList from "@/components/TestimonialsList";
import { type ServiceData, servicesData } from "@/lib/services";

type SchemaData = Record<string, unknown>;

interface ServiceDetailClientProps {
  service: ServiceData;
  breadcrumb: SchemaData;
  serviceItemListSchema: SchemaData;
  servicesFaqSchema: SchemaData;
  serviceSchema: SchemaData;
  testimonials: Array<Record<string, unknown>>;
}

const ICON_MAP: Record<string, LucideIcon> = {
  Code2,
  Database,
  Cpu,
  Globe,
  Settings,
  Layout,
  Zap,
  Layers,
  Search,
  BarChart,
  Target,
  Users,
  ShieldCheck,
  TrendingUp,
  Lightbulb,
  Rocket,
  Factory,
  Briefcase,
};

export default function ServiceDetailClient({
  service,
  breadcrumb,
  serviceItemListSchema,
  servicesFaqSchema,
  serviceSchema,
  testimonials,
}: ServiceDetailClientProps) {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Prefer the merged service prop (which combines DB + static details); fallback to static data if needed
  const staticService = servicesData.find(s => s.slug === service.slug);
  const fullService = { ...staticService, ...service };
  const HeroIcon = fullService.icon ? ICON_MAP[fullService.icon] || Layers : Layers;

  return (
    <main className="pt-20 overflow-hidden">
      {/* SEO Schemas */}
      <JsonLd data={serviceItemListSchema} />
      <JsonLd data={servicesFaqSchema} />
      <JsonLd data={breadcrumb} />
      <JsonLd data={serviceSchema} />

      {/* Hero Section */}
      <section className={`py-14 lg:py-20 relative ${isDark ? "bg-dark-950" : "bg-gray-50"}`}>
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className={`absolute -top-24 -right-24 w-96 h-96 rounded-full blur-[100px] ${isDark ? "bg-primary-500/10" : "bg-primary-500/5"}`} />
          <div className={`absolute top-1/2 -left-24 w-72 h-72 rounded-full blur-[80px] ${isDark ? "bg-purple-500/10" : "bg-purple-500/5"}`} />
        </div>

        <div className="container-custom mx-auto px-4 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-14">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex-1 text-center lg:text-left"
            >
              <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold mb-5 ${isDark ? "glass text-primary-400" : "bg-primary-50 text-primary-600 border border-primary-100"}`}>
                <span className="w-1.5 h-1.5 rounded-full bg-primary-500" />
                {fullService.heroBadge || "Built around your workflow"}
              </div>
              <h1 className={`text-4xl sm:text-5xl lg:text-6xl font-bold mb-5 tracking-tight leading-[1.08] ${isDark ? "text-white" : "text-gray-900"}`}>
                {fullService.title.split(' ').map((word, i, arr) => (
                  i === arr.length - 1 ? <span key={i} className="gradient-text">{word}</span> : word + ' '
                ))}
              </h1>
              <p className={`text-lg sm:text-xl mb-7 leading-relaxed max-w-2xl mx-auto lg:mx-0 ${isDark ? "text-neutral-300" : "text-gray-600"}`}>
                {fullService.longDescription || fullService.description}
              </p>
              <div className="flex flex-wrap justify-center lg:justify-start gap-4">
                <Link
                  href="#plans"
                  className="bg-primary-600 text-white px-7 py-3.5 rounded-full font-bold text-base hover:bg-primary-700 transition-all shadow-lg shadow-primary-500/20"
                >
                  View Pricing Plans
                </Link>
                <Link
                  href="/contact"
                  className={`px-7 py-3.5 rounded-full font-bold text-base border transition-all ${
                    isDark ? "border-white/10 text-white hover:bg-white/5" : "border-gray-200 text-gray-900 hover:bg-gray-100"
                  }`}
                >
                  Book a Consultation
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="w-full max-w-xl flex-1"
            >
              <div className={`rounded-3xl border p-5 shadow-2xl sm:p-7 ${isDark ? "border-white/10 bg-dark-900/80 shadow-black/30" : "border-gray-200 bg-white shadow-primary-900/10"}`}>
                <div className="relative flex min-h-56 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-primary-700 via-indigo-700 to-slate-900 p-8 text-white sm:min-h-64">
                  <div className="absolute -right-12 -top-16 h-48 w-48 rounded-full bg-cyan-300/15 blur-3xl" />
                  <div className="relative text-center">
                    <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl border border-white/15 bg-white/10 shadow-xl backdrop-blur-sm">
                      <HeroIcon className="h-10 w-10 text-white" />
                    </div>
                    <p className="mt-4 text-sm font-semibold text-white/90">
                      A connected system for your team&apos;s day-to-day work
                    </p>
                  </div>
                </div>
                <div className="mt-5 grid gap-2 sm:grid-cols-2">
                  {fullService.features.slice(0, 4).map((feature) => (
                    <div
                      key={feature}
                      className={`flex items-start gap-2 rounded-lg px-3 py-2 text-xs font-medium leading-relaxed ${
                        isDark ? "bg-white/[0.04] text-neutral-300" : "bg-gray-50 text-gray-700"
                      }`}
                    >
                      <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                      {feature}
                    </div>
                  ))}
                </div>
                <div className={`mt-5 flex flex-wrap items-end justify-between gap-3 border-t pt-4 ${
                  isDark ? "border-white/10" : "border-gray-100"
                }`}>
                  <div>
                    <p className={`text-xs font-semibold uppercase tracking-wide ${isDark ? "text-neutral-400" : "text-gray-500"}`}>
                      Project starting point
                    </p>
                    <p className={`mt-1 text-xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}>
                      {fullService.price}
                    </p>
                  </div>
                  <p className={`max-w-52 text-xs leading-relaxed ${isDark ? "text-neutral-400" : "text-gray-500"}`}>
                    Final scope and cost depend on your requirements and integrations.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Key Features Section */}
      <section className={`py-20 lg:py-24 ${isDark ? "bg-dark-900" : "bg-white"}`}>
        <div className="container-custom mx-auto px-4 text-center">
          <div className="mx-auto mb-12 max-w-3xl sm:mb-14">
            <p className={`mb-3 text-xs font-bold uppercase tracking-[0.16em] ${isDark ? "text-primary-300" : "text-primary-700"}`}>
              Capabilities
            </p>
            <h2 className={`text-3xl font-bold tracking-tight sm:text-4xl ${isDark ? "text-white" : "text-gray-900"}`}>
              What your <span className="gradient-text">service can cover</span>
            </h2>
            <p className={`mt-4 leading-relaxed ${isDark ? "text-neutral-300" : "text-gray-600"}`}>
              We select and sequence these capabilities around your users, existing systems,
              and the operational problems you want to solve first.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {fullService.features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`p-6 sm:p-7 rounded-2xl border text-left transition-all hover:-translate-y-1 ${isDark ? "bg-white/5 border-white/10 hover:bg-white/[0.08]" : "bg-gray-50 border-gray-200 hover:bg-white hover:shadow-xl"}`}
              >
                <div className="w-12 h-12 rounded-2xl bg-primary-600/10 flex items-center justify-center mb-6">
                  <CheckCircle className="w-6 h-6 text-primary-500" />
                </div>
                <h3 className={`text-lg font-bold mb-3 ${isDark ? "text-white" : "text-gray-900"}`}>
                  {feature}
                </h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Proof / Vertical Cross-Link */}
      {fullService.featuredProof && (
        <section className={`py-14 border-t ${isDark ? "bg-dark-950 border-white/10" : "bg-slate-50 border-gray-200"}`}>
          <div className="container-custom mx-auto px-4">
            <div className={`rounded-3xl border p-7 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 ${isDark ? "border-primary-500/25 bg-primary-950/20" : "border-primary-200 bg-white shadow-sm"}`}>
              <div className="max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary-500">
                  {fullService.featuredProof.badge}
                </p>
                <h2 className={`mt-2 text-2xl sm:text-3xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}>
                  {fullService.featuredProof.title}
                </h2>
                <p className={`mt-3 text-sm sm:text-base leading-relaxed ${isDark ? "text-neutral-300" : "text-gray-600"}`}>
                  {fullService.featuredProof.description}
                </p>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                {fullService.featuredProof.links.map((item, idx) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={
                      idx === 0
                        ? "inline-flex items-center gap-2 rounded-xl bg-primary-600 px-5 py-3 text-sm font-bold text-white hover:bg-primary-700 transition"
                        : `inline-flex items-center gap-2 rounded-xl border px-5 py-3 text-sm font-bold transition ${
                            isDark ? "border-white/15 text-white hover:bg-white/5" : "border-gray-300 text-gray-900 hover:bg-gray-50"
                          }`
                    }
                  >
                    {item.label}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Regional / Industry Focus */}
      {fullService.regionalFocus && (
        <section className={`py-16 ${isDark ? "bg-dark-900 border-t border-white/5" : "bg-white border-t border-gray-100"}`}>
          <div className="container-custom mx-auto px-4">
            <div className="max-w-3xl mb-10">
              <h2 className={`text-2xl sm:text-3xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}>
                {fullService.regionalFocus.title}
              </h2>
              <p className={`mt-3 leading-relaxed ${isDark ? "text-neutral-300" : "text-gray-600"}`}>
                {fullService.regionalFocus.description}
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {fullService.regionalFocus.items.map((item) => (
                <div
                  key={item}
                  className={`flex items-start gap-3 rounded-2xl border p-4 ${isDark ? "border-white/10 bg-white/[0.02]" : "border-gray-200 bg-gray-50"}`}
                >
                  <CheckCircle className="w-5 h-5 text-primary-500 shrink-0 mt-0.5" />
                  <span className={`text-sm font-semibold ${isDark ? "text-neutral-200" : "text-gray-800"}`}>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Portfolio Case Studies */}
      {fullService.caseStudies && fullService.caseStudies.length > 0 && (
        <section className={`py-20 ${isDark ? "bg-dark-950" : "bg-slate-50"}`}>
          <div className="container-custom mx-auto px-4">
            <div className="max-w-3xl mb-10">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary-500">Portfolio Proof</p>
              <h2 className={`mt-2 text-3xl sm:text-4xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}>
                Live web applications &amp; platforms we&apos;ve delivered
              </h2>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {fullService.caseStudies.map((cs) => (
                <Link
                  key={cs.slug}
                  href={`/portfolio/${cs.slug}`}
                  className={`group rounded-3xl border p-6 transition-all hover:-translate-y-1 ${isDark ? "border-white/10 bg-dark-900/70 hover:border-primary-500/40" : "border-gray-200 bg-white hover:shadow-xl"}`}
                >
                  <span className="inline-block rounded-full bg-primary-500/10 px-3 py-1 text-xs font-bold text-primary-500">
                    {cs.category}
                  </span>
                  <h3 className={`mt-4 text-xl font-bold group-hover:text-primary-500 transition-colors ${isDark ? "text-white" : "text-gray-900"}`}>
                    {cs.title}
                  </h3>
                  <p className={`mt-2 text-sm leading-relaxed ${isDark ? "text-neutral-400" : "text-gray-600"}`}>
                    {cs.summary}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-primary-500">
                    Read Case Study <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* SEO Troubleshooting Checklist */}
      {fullService.troubleshooting && (
        <section className={`py-20 ${isDark ? "bg-dark-900 border-t border-white/5" : "bg-white border-t border-gray-100"}`}>
          <div className="container-custom mx-auto px-4">
            <div className="max-w-3xl mb-10">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary-500">Troubleshooting</p>
              <h2 className={`mt-2 text-3xl sm:text-4xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}>
                {fullService.troubleshooting.title}
              </h2>
              <p className={`mt-3 leading-relaxed ${isDark ? "text-neutral-300" : "text-gray-600"}`}>
                {fullService.troubleshooting.intro}
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              {fullService.troubleshooting.items.map((item) => (
                <div
                  key={item.title}
                  className={`rounded-2xl border p-6 ${isDark ? "border-white/10 bg-white/[0.02]" : "border-gray-200 bg-gray-50"}`}
                >
                  <h3 className={`text-lg font-bold ${isDark ? "text-white" : "text-gray-900"}`}>{item.title}</h3>
                  <p className={`mt-2 text-sm leading-relaxed ${isDark ? "text-neutral-300" : "text-gray-600"}`}>{item.fix}</p>
                </div>
              ))}
            </div>
            {fullService.troubleshooting.linkHref && fullService.troubleshooting.linkLabel && (
              <div className="mt-8">
                <Link
                  href={fullService.troubleshooting.linkHref}
                  className="inline-flex items-center gap-2 rounded-xl bg-primary-600 px-6 py-3 text-sm font-bold text-white hover:bg-primary-700 transition"
                >
                  {fullService.troubleshooting.linkLabel}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Why Choose Us */}
      {fullService.whyChooseUs && (
        <section className={`py-24 ${isDark ? "bg-dark-950" : "bg-slate-50"}`}>
          <div className="container-custom mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center mb-16">
              <h2 className={`text-4xl font-bold mb-6 ${isDark ? "text-white" : "text-gray-900"}`}>
                Why Partner With <span className="gradient-text">MA Softs?</span>
              </h2>
              <p className={isDark ? "text-neutral-400" : "text-gray-600"}>
                I bring together industry expertise and innovative technology to deliver results that matter.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {fullService.whyChooseUs.map((point, i) => (
                <div key={i} className={`p-6 rounded-2xl border transition-all ${isDark ? "bg-dark-900/50 border-white/10" : "bg-white border-gray-100 shadow-sm"}`}>
                  <div className="w-10 h-10 rounded-xl bg-primary-600/10 flex items-center justify-center mb-4">
                    <Check className="w-5 h-5 text-primary-500" />
                  </div>
                  <h4 className={`font-bold mb-2 ${isDark ? "text-white" : "text-gray-900"}`}>{point.title}</h4>
                  <p className={`text-sm ${isDark ? "text-neutral-400" : "text-gray-600"}`}>{point.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Our Process Section */}
      {fullService.process && (
        <section className={`py-24 ${isDark ? "bg-dark-900" : "bg-white"}`}>
          <div className="container-custom mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className={`text-3xl sm:text-4xl font-bold mb-6 ${isDark ? "text-white" : "text-gray-900"}`}>
                My <span className="gradient-text">Working Process</span>
              </h2>
              <p className={isDark ? "text-neutral-400" : "text-gray-600"}>From initial discovery to successful deployment and beyond.</p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
              {fullService.process.map((step, i) => (
                <div key={i} className="relative group">
                  <div className={`p-8 rounded-3xl border h-full transition-all ${isDark ? "bg-white/[0.02] border-white/10 group-hover:bg-white/[0.04]" : "bg-gray-50 border-gray-100 group-hover:bg-white group-hover:shadow-lg"}`}>
                    <div className="text-5xl font-black text-primary-600/10 mb-6 font-outline-2">{i + 1}</div>
                    <h4 className={`text-xl font-bold mb-3 ${isDark ? "text-white" : "text-gray-900"}`}>{step.title}</h4>
                    <p className={isDark ? "text-neutral-400" : "text-gray-600"}>{step.description}</p>
                  </div>
                  {i < (fullService.process?.length || 0) - 1 && (
                    <div className="hidden lg:block absolute top-1/2 -right-4 translate-y-[-50%] z-10">
                      <ArrowRight className="text-primary-600/20 w-8 h-8" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Pricing / Plans Section */}
      {fullService.plans && (
        <section id="plans" className={`py-24 ${isDark ? "bg-dark-950" : "bg-gray-50"}`}>
          <div className="container-custom mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className={`text-3xl sm:text-4xl font-bold mb-4 ${isDark ? "text-white" : "text-gray-900"}`}>
                Flexible <span className="gradient-text">Pricing Plans</span>
              </h2>
              <p className={isDark ? "text-neutral-400" : "text-gray-600"}>Choose the perfect plan for your business needs</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {fullService.plans.map((plan, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  className={`rounded-[2.5rem] p-8 relative transition-all border ${
                    plan.highlighted 
                      ? "bg-linear-to-br from-primary-600 to-primary-800 text-white lg:scale-105 shadow-2xl z-10 border-transparent" 
                      : isDark ? "bg-dark-900 border-white/10" : "bg-white border-gray-200 shadow-sm"
                  }`}
                >
                  {plan.highlighted && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-yellow-400 text-gray-900 px-4 py-1 rounded-full text-sm font-bold uppercase tracking-wider">
                      Most Popular
                    </div>
                  )}
                  <h3 className={`text-2xl font-bold mb-2 ${plan.highlighted ? "text-white" : isDark ? "text-white" : "text-gray-900"}`}>{plan.name}</h3>
                  <p className={`mb-8 text-sm opacity-80 ${plan.highlighted ? "text-white" : isDark ? "text-neutral-400" : "text-gray-600"}`}>{plan.description}</p>
                  <div className="mb-8 font-bold">
                    <span className="text-4xl">{plan.price}</span>
                    <span className="text-sm ml-1 opacity-70">{plan.billingCycle}</span>
                  </div>
                  <ul className="space-y-4 mb-10">
                    {plan.features.map((f, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm">
                        <Check className={`w-5 h-5 shrink-0 ${plan.highlighted ? "text-white" : "text-primary-500"}`} />
                        <span className="opacity-90">{f}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/contact"
                    className={`block w-full py-4 rounded-2xl text-center font-bold transition-all ${
                      plan.highlighted 
                        ? "bg-white text-primary-700 hover:bg-gray-100" 
                        : "bg-primary-600 text-white hover:bg-primary-700 shadow-lg shadow-primary-500/20"
                    }`}
                  >
                    {plan.cta}
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Tech Stack Section */}
      {fullService.techStack && (
        <section className={`py-24 ${isDark ? "bg-dark-900" : "bg-white"}`}>
          <div className="container-custom mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className={`text-3xl font-bold mb-4 ${isDark ? "text-white" : "text-gray-900"}`}>
                Technologies <span className="gradient-text">I Use</span>
              </h2>
            </div>
            <div className="flex flex-wrap justify-center gap-6 lg:gap-8">
              {fullService.techStack.map((tech, i) => {
                const TechIcon = ICON_MAP[tech.icon] || Code2;
                return (
                  <div key={i} className={`flex items-center gap-3 px-6 py-4 rounded-2xl border transition-all hover:scale-105 ${isDark ? "bg-white/[0.03] border-white/10 hover:bg-white/[0.06]" : "bg-white border-gray-100 shadow-sm"}`}>
                    <TechIcon className={`w-6 h-6 ${tech.color || "text-primary-500"}`} />
                    <span className={`font-bold ${isDark ? "text-white" : "text-gray-700"}`}>{tech.name}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Testimonials */}
      <section className={`py-24 ${isDark ? "bg-dark-950" : "bg-slate-50"}`}>
        <div className="container-custom mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className={`text-3xl sm:text-4xl font-bold mb-6 ${isDark ? "text-white" : "text-gray-900"}`}>
              What My <span className="gradient-text">Clients Say</span>
            </h2>
          </div>
          <TestimonialsList testimonials={testimonials} />
        </div>
      </section>

      {/* FAQ Section */}
      {fullService.faqs && (
        <section className={`py-24 ${isDark ? "bg-dark-900" : "bg-white"}`}>
          <div className="container-custom mx-auto px-4 max-w-3xl">
            <h2 className={`text-3xl sm:text-4xl font-bold mb-12 text-center ${isDark ? "text-white" : "text-gray-900"}`}>
              Service <span className="gradient-text">FAQ</span>
            </h2>
            <div className="space-y-4">
              {fullService.faqs.map((faq, i) => (
                <div key={i} className={`rounded-3xl border overflow-hidden transition-all ${isDark ? "bg-white/[0.02] border-white/10" : "bg-white border-gray-100 shadow-sm"}`}>
                  <button
                    onClick={() => setOpenFaqIndex(openFaqIndex === i ? null : i)}
                    className="w-full px-8 py-6 text-left flex items-center justify-between gap-4 font-bold"
                  >
                    <span className={isDark ? "text-white" : "text-gray-900"}>{faq.q}</span>
                    <ChevronDown className={`w-5 h-5 shrink-0 transition-transform ${openFaqIndex === i ? "rotate-180" : ""}`} />
                  </button>
                  <div className={`px-8 overflow-hidden transition-all duration-300 ${openFaqIndex === i ? "pb-6 max-h-40 opacity-100" : "max-h-0 opacity-0"}`}>
                    <p className={isDark ? "text-neutral-400" : "text-gray-600"}>{faq.a}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Final CTA */}
      <section className={`py-24 relative overflow-hidden ${isDark ? "bg-primary-950" : "bg-primary-50"}`}>
        <div className="absolute inset-0 z-0 opacity-20">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary-500 rounded-full blur-[150px]" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500 rounded-full blur-[150px]" />
        </div>
        <div className="container-custom mx-auto px-4 text-center relative z-10">
          <h2 className={`text-4xl sm:text-5xl font-bold mb-8 ${isDark ? "text-white" : "text-gray-900"}`}>
            Ready to Accelerate Your <span className="gradient-text">Startup?</span>
          </h2>
          <p className={`text-xl mb-12 max-w-2xl mx-auto ${isDark ? "text-neutral-300" : "text-gray-600"}`}>
            Let&apos;s discuss how my {fullService.title} can help your business grow and succeed in the digital landscape.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-3 bg-primary-600 text-white px-10 py-[1.25rem] rounded-full font-bold text-lg hover:bg-primary-700 transition-all hover:scale-105 shadow-2xl shadow-primary-500/40"
          >
            Start Your Journey Now <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </main>
  );
}
