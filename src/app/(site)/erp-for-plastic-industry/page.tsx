import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  CalendarClock,
  Check,
  DollarSign,
  Factory,
  FlaskConical,
  Layers,
  PackageCheck,
  ShieldCheck,
  Warehouse,
} from "lucide-react";
import JsonLd from "@/components/JsonLd";
import { getBreadcrumbSchema } from "@/lib/schemas";
import FaqSection from "@/components/FaqSection";
import { toFaqPageSchema, type FaqItem } from "@/lib/faq-data";

const pageUrl = "https://masofts.com/erp-for-plastic-industry";
const pageTitle = "ERP for Plastic Industry | Plastics Manufacturing & MES Software | MA Softs";
const pageDescription =
  "Custom ERP for the plastic industry built for injection molding, extrusion, and pipe plants. Track resin & regrind inventory, machine scheduling, QC, batch costing, and MES in one system you own.";

export const metadata: Metadata = {
  title: { absolute: pageTitle },
  description: pageDescription,
  alternates: { canonical: pageUrl },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: pageUrl,
    type: "website",
    images: ["/portfolio/plastic-factory-erp.png"],
  },
  twitter: {
    title: pageTitle,
    description: pageDescription,
    images: ["/portfolio/plastic-factory-erp.png"],
  },
};

const modules = [
  {
    icon: Layers,
    title: "Production Planning & Work Orders",
    description:
      "Convert customer orders and stock targets into shift-ready production jobs with bill-of-materials (BOM) resin formulas and cycle-time targets.",
    value: "Plan daily extrusion and molding runs without juggling disconnected spreadsheets.",
  },
  {
    icon: CalendarClock,
    title: "Machine Scheduling & MES for Plastics",
    description:
      "Assign jobs across injection molding presses and extrusion lines, log mold/die changeovers, track cycle times, and record downtime reasons live.",
    value: "Spot idle presses, mold bottlenecks, and shift output variances immediately.",
  },
  {
    icon: Warehouse,
    title: "Resin, Masterbatch & Regrind Tracking",
    description:
      "Monitor virgin polymer, color masterbatch, additives, and regrind ratios from supplier lot receipt through silo/floor issue and finished batch.",
    value: "Eliminate phantom resin stock and tighten regrind-to-virgin mix accountability.",
  },
  {
    icon: ShieldCheck,
    title: "Quality Control (QC) & Lot Traceability",
    description:
      "Log in-process dimensional checks, pressure/weight inspections, defect codes, and hold/release decisions tied directly to machine, shift, and resin lot.",
    value: "Trace any customer complaint back to the exact shift, mold cavity, and raw material batch.",
  },
  {
    icon: BarChart3,
    title: "Batch Costing & Scrap / Yield Analysis",
    description:
      "Calculate real unit cost per batch by combining raw resin consumption, scrap/purge losses, machine hours, and labor overhead.",
    value: "Protect margins with accurate SKU-level costing instead of monthly guesswork.",
  },
  {
    icon: PackageCheck,
    title: "Orders, Suppliers & Dispatch",
    description:
      "Connect sales commitments, purchase orders, supplier ledgers, finished goods warehousing, and dispatch notes in one database-backed workflow.",
    value: "Give sales, stores, and management one shared view of stock and delivery readiness.",
  },
];

const plasticProcesses = [
  {
    title: "Plastic Injection Molding ERP",
    description:
      "Manage multi-cavity molds, shot weights, cycle-time variance, runner/sprue regrind, and mold maintenance intervals.",
  },
  {
    title: "ERP for Plastic Extrusion & Pipes",
    description:
      "Track continuous line runs, meter/weight tolerances, compound mixing recipes, coil/pipe length tallies, and changeover waste.",
  },
  {
    title: "Blow Molding & Packaging Plants",
    description:
      "Coordinate preform and resin stocks, high-volume packaging cartons, lot labeling, and rapid multi-SKU shift handovers.",
  },
];

const workflowSteps = [
  {
    title: "Receive & tag resin lots",
    description:
      "Log virgin polymer, masterbatch, and additive deliveries with supplier lot numbers, weights, and warehouse bin locations.",
  },
  {
    title: "Schedule lines & formulas",
    description:
      "Assign work orders to molding machines or extrusion lines with approved resin/regrind ratios and required molds or dies.",
  },
  {
    title: "Capture MES output, QC & scrap",
    description:
      "Supervisors record good units, rejects, regrind returned to stores, machine downtime, and inline quality inspections per shift.",
  },
  {
    title: "Cost batches & dispatch",
    description:
      "Reconcile finished inventory, compute actual material-to-output yield and batch cost, and clear orders for dispatch and billing.",
  },
];

const pricingTiers = [
  {
    name: "Core Plant ERP",
    price: "$2,400",
    cadence: "One-time build · You own the code",
    description:
      "Ideal for single-plant injection molding or extrusion factories replacing Excel and WhatsApp logs.",
    features: [
      "Resin, masterbatch & finished goods inventory",
      "Production orders & shift output tracking",
      "Scrap, reject & regrind logging",
      "Supplier & customer order management",
      "Role-based permissions & deployment support",
    ],
    highlighted: false,
  },
  {
    name: "Full Plastics ERP + MES",
    price: "$4,800",
    cadence: "One-time build · Zero per-user fees",
    description:
      "End-to-end plastics ERP and shop-floor MES built for growing US, international, and local plants.",
    features: [
      "Everything in Core Plant ERP",
      "Machine scheduling, mold/die & downtime tracking",
      "Batch lot traceability & QC inspection workflows",
      "Automated batch costing & yield/margin analytics",
      "Custom accounting/ERP exports & multi-shift dashboards",
    ],
    highlighted: true,
  },
  {
    name: "Multi-Plant Enterprise",
    price: "Custom Scope",
    cadence: "Phased fixed-milestone delivery",
    description:
      "For multi-site plastic manufacturers needing consolidated inventory, API integrations, or on-premise hosting.",
    features: [
      "Multi-warehouse & inter-plant transfers",
      "PLC / scale / barcode scanner integrations",
      "Dedicated cloud or on-premise server setup",
      "Data migration from legacy spreadsheets/ERP",
      "Extended SLA & team onboarding",
    ],
    highlighted: false,
  },
];

const faqs: FaqItem[] = [
  {
    question: "What makes an ERP for the plastic industry different from generic manufacturing ERP?",
    answer:
      "Plastics manufacturing involves unique workflows that generic ERPs struggle with: virgin resin vs. regrind mix ratios, multi-cavity mold tracking, runner/purge scrap reconciliation, continuous extrusion run lengths, and resin lot-to-finished-batch traceability. A custom plastics ERP models those exact shop-floor realities.",
  },
  {
    question: "Does this support both plastic injection molding and plastic extrusion?",
    answer:
      "Yes. Whether your plant runs injection molding presses, pipe/profile extrusion lines, blow molding, or compounding, we tailor the work orders, BOM formulas, machine logs, and unit-of-measure conversions (kg, meters, pieces, cartons) around your machinery.",
  },
  {
    question: "How does your pricing model compare to SaaS plastics ERPs?",
    answer:
      "Most off-the-shelf plastics ERP vendors charge hefty per-user monthly licenses plus implementation retainers. MA Softs builds custom software on a clear project-milestone pricing model where you own the codebase and database outright—with zero per-seat fees as you add operators or plants.",
  },
  {
    question: "Do you work with plastics manufacturers in the US as well as Pakistan and globally?",
    answer:
      "Yes. We build and support custom plastic manufacturing ERP systems remotely for plants in the United States, UK, Middle East, and Pakistan, aligning units, tax/compliance reporting, and shift workflows to each facility.",
  },
  {
    question: "Can we include MES capabilities and barcode or scale integrations?",
    answer:
      "Yes. During discovery we scope shop-floor MES screens for tablets/kiosks, barcode lot labels, weigh-scale inputs, or accounting exports so operators can log production quickly without slowing down shifts.",
  },
  {
    question: "How long does implementation take for a first live release?",
    answer:
      "A focused first phase covering resin inventory, production tracking, scrap, and core reporting typically ships in 6 to 10 weeks, followed by iterative rollouts for QC, costing, and advanced machine scheduling.",
  },
];

const breadcrumb = getBreadcrumbSchema([
  { name: "Home", url: "https://masofts.com" },
  { name: "ERP for Plastic Industry", url: pageUrl },
]);

export default function ErpForPlasticIndustryPage() {
  return (
    <article className="overflow-hidden bg-white pt-20 text-gray-900 dark:bg-dark-950 dark:text-white">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: "ERP for Plastic Industry",
          serviceType: "Plastic manufacturing ERP and MES software",
          description: pageDescription,
          url: pageUrl,
          areaServed: "Worldwide",
          provider: {
            "@type": "Organization",
            name: "MA Softs",
            url: "https://masofts.com",
          },
        }}
      />
      <JsonLd data={breadcrumb} />
      <JsonLd data={toFaqPageSchema(faqs)} />

      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-primary-900 px-4 py-16 text-white sm:px-6 lg:py-24">
        <div className="pointer-events-none absolute -right-24 -top-20 h-96 w-96 rounded-full bg-primary-400/20 blur-3xl" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1.05fr_.95fr]">
          <div className="relative z-10">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white">
              <Factory className="h-4 w-4" />
              Plastics ERP &amp; Shop-Floor MES · Built &amp; Proven in Production
            </p>
            <h1 className="max-w-3xl text-4xl font-black leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              ERP for Plastic Industry &amp; Plastics Manufacturing
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white sm:text-xl">
              Replace disconnected Excel sheets with one custom plastics ERP and MES connecting
              production planning, machine scheduling, resin &amp; regrind inventory, quality
              control, and real batch costing.
            </p>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-blue-100">
              Engineered for plastic injection molding, pipe &amp; profile extrusion, and blow
              molding plants across the US, Pakistan, and worldwide—with zero per-user licensing
              fees.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary-500 px-6 py-3.5 text-base font-bold text-white shadow-lg shadow-black/20 transition hover:bg-primary-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Book a Factory Workflow Audit
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                href="/portfolio/plastic-factory-erp"
                className="inline-flex items-center justify-center rounded-xl border-2 border-white/50 bg-slate-950/30 px-6 py-3.5 text-base font-bold text-white transition hover:border-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                View Live Case Study
              </Link>
            </div>
            <p className="mt-3 text-sm font-medium text-blue-100">
              You own the codebase outright. Phased delivery starting with your biggest factory bottleneck.
            </p>
          </div>

          <div className="relative overflow-hidden rounded-3xl border border-white/25 bg-white/10 p-2 shadow-2xl shadow-black/30">
            <Image
              src="/portfolio/plastic-factory-erp.png"
              alt="Custom ERP for plastic industry dashboard showing production, resin inventory, and factory metrics"
              width={1375}
              height={768}
              priority
              className="h-auto w-full rounded-2xl object-cover"
              sizes="(max-width: 1024px) 100vw, 48vw"
            />
            <p className="px-4 py-3 text-sm leading-relaxed text-white">
              Production dashboard from our custom plastic &amp; pipe manufacturing ERP deployment.{" "}
              <Link href="/portfolio/plastic-factory-erp" className="font-bold underline underline-offset-4">
                Read the full case study
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* Value strip */}
      <section className="border-b border-gray-200 bg-white px-4 py-7 dark:border-white/10 dark:bg-dark-950 sm:px-6">
        <div className="mx-auto grid max-w-6xl gap-3 sm:grid-cols-4">
          {[
            ["Resin & Regrind Control", "Track virgin polymer, masterbatch, and regrind consumption per job."],
            ["Injection & Extrusion Ready", "Built around presses, molds, dies, cycle times, and continuous runs."],
            ["Full Lot Traceability", "Link supplier resin batches to shifts, QC checks, and finished pallets."],
            ["Zero Per-Seat Licensing", "Own your plastic manufacturing ERP without escalating monthly SaaS bills."],
          ].map(([title, detail]) => (
            <div key={title} className="rounded-xl border border-gray-200 bg-gray-50 px-4 py-4 dark:border-white/10 dark:bg-white/[0.03]">
              <p className="text-sm font-bold text-gray-900 dark:text-white">{title}</p>
              <p className="mt-1 text-sm leading-relaxed text-gray-600 dark:text-neutral-300">{detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Modules */}
      <section id="modules" className="px-4 py-16 sm:px-6 lg:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary-700 dark:text-primary-300">
              Core Plastics ERP &amp; MES Modules
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              Everything required to run a modern plastics plant
            </h2>
            <p className="mt-4 leading-relaxed text-gray-600 dark:text-neutral-300">
              Generic software forces operators into accounting-first screens. Our plastic
              manufacturing ERP software connects planning, shop-floor execution, material control,
              and financial margins around your real plant workflow.
            </p>
          </div>

          <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {modules.map(({ icon: Icon, title, description, value }) => (
              <div
                key={title}
                className="rounded-2xl border border-gray-200 bg-gray-50 p-6 transition hover:border-primary-300 hover:bg-white hover:shadow-lg dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-primary-400/30 dark:hover:bg-white/[0.06]"
              >
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-primary-600/10 text-primary-600 dark:text-primary-400">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-neutral-300">
                  {description}
                </p>
                <div className="mt-4 border-t border-gray-200 pt-3 dark:border-white/10">
                  <p className="flex items-start gap-2 text-sm font-medium leading-relaxed text-gray-800 dark:text-neutral-200">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                    {value}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Supported Processes */}
      <section className="border-y border-gray-200 bg-gray-50 px-4 py-16 dark:border-white/10 dark:bg-dark-900 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary-700 dark:text-primary-300">
              Built for Your Production Process
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              Injection molding, extrusion, and packaging under one roof
            </h2>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {plasticProcesses.map((item) => (
              <div key={item.title} className="rounded-2xl border border-gray-200 bg-white p-6 dark:border-white/10 dark:bg-dark-950">
                <FlaskConical className="mb-3 h-6 w-6 text-primary-600 dark:text-primary-400" />
                <h3 className="text-lg font-bold">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-neutral-300">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Production Flow */}
      <section className="px-4 py-16 sm:px-6 lg:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary-700 dark:text-primary-300">
              Shop-Floor Execution Flow
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              From resin receipt to finished order dispatch
            </h2>
          </div>
          <ol className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {workflowSteps.map((step, index) => (
              <li key={step.title} className="rounded-2xl border border-gray-200 bg-gray-50 p-5 dark:border-white/10 dark:bg-white/[0.03]">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-600 text-sm font-bold text-white">
                  {index + 1}
                </span>
                <h3 className="mt-4 text-base font-bold text-gray-900 dark:text-white">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-neutral-300">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Embedded Case Study */}
      <section className="border-y border-gray-200 bg-gray-50 px-4 py-16 dark:border-white/10 dark:bg-dark-900 sm:px-6 lg:py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1.05fr_.95fr]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary-700 dark:text-primary-300">
              Proven Case Study
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              Inside a real plastic &amp; pipe factory ERP rollout
            </h2>
            <p className="mt-4 leading-relaxed text-gray-600 dark:text-neutral-300">
              We engineered a bespoke ERP for a plastic and pipe manufacturing operation that
              previously relied on fragmented spreadsheets and manual shift registers. The system
              unified raw resin inventory, extrusion &amp; production tracking, supplier ledgers,
              quality checks, and management reporting.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                "Real-time visibility across raw resin stock, WIP batches, and finished goods",
                "Machine-level output, scrap/regrind, and downtime logging per shift",
                "Automated supplier ledgers, purchase tracking, and contract invoicing",
                "Zero monthly SaaS fees—full system ownership by the manufacturing plant",
              ].map((bullet) => (
                <li key={bullet} className="flex items-start gap-2.5 text-sm font-medium text-gray-800 dark:text-neutral-200">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/portfolio/plastic-factory-erp"
                className="inline-flex items-center gap-2 rounded-xl bg-primary-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-primary-700"
              >
                Read the Plastic Factory ERP Case Study
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/blog/why-plastic-manufacturers-still-use-excel-and-how-to-fix-it"
                className="inline-flex items-center gap-2 rounded-xl border border-gray-300 px-5 py-3 text-sm font-bold text-gray-800 transition hover:bg-white dark:border-white/15 dark:text-neutral-200 dark:hover:bg-white/[0.05]"
              >
                Why Plastic Plants Ditch Excel
              </Link>
            </div>
          </div>

          <div className="rounded-3xl border border-gray-200 bg-white p-3 shadow-lg dark:border-white/10 dark:bg-dark-950">
            <Image
              src="/portfolio/plastic-factory-erp.png"
              alt="Plastic Factory ERP case study interface"
              width={1375}
              height={768}
              className="h-auto w-full rounded-2xl object-cover"
              sizes="(max-width: 1024px) 100vw, 45vw"
            />
          </div>
        </div>
      </section>

      {/* Pricing Model */}
      <section id="pricing" className="px-4 py-16 sm:px-6 lg:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-primary-700 dark:text-primary-300">
              <DollarSign className="h-3.5 w-3.5" />
              Transparent Ownership Pricing
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              Own your plastics ERP instead of renting per seat
            </h2>
            <p className="mt-4 leading-relaxed text-gray-600 dark:text-neutral-300">
              Typical US and global cloud manufacturing ERPs charge $150–$350+ per user each month
              plus steep setup fees. Our milestone-based build puts you in full ownership of your
              software.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {pricingTiers.map((tier) => (
              <div
                key={tier.name}
                className={`flex flex-col rounded-3xl border p-7 ${
                  tier.highlighted
                    ? "border-primary-500 bg-gradient-to-b from-primary-50/70 to-white shadow-xl dark:from-primary-950/30 dark:to-dark-900"
                    : "border-gray-200 bg-white dark:border-white/10 dark:bg-dark-900/60"
                }`}
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold">{tier.name}</h3>
                  {tier.highlighted && (
                    <span className="rounded-full bg-primary-600 px-3 py-1 text-xs font-bold text-white">
                      Most Popular
                    </span>
                  )}
                </div>
                <p className="mt-4 text-3xl font-black tracking-tight text-gray-900 dark:text-white">
                  {tier.price}
                </p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-primary-700 dark:text-primary-300">
                  {tier.cadence}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-gray-600 dark:text-neutral-300">
                  {tier.description}
                </p>
                <ul className="mt-6 flex-1 space-y-2.5 border-t border-gray-200 pt-5 dark:border-white/10">
                  {tier.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-sm text-gray-700 dark:text-neutral-200">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/contact"
                  className={`mt-7 inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition ${
                    tier.highlighted
                      ? "bg-primary-600 text-white hover:bg-primary-700"
                      : "border border-gray-300 text-gray-900 hover:bg-gray-50 dark:border-white/15 dark:text-white dark:hover:bg-white/[0.05]"
                  }`}
                >
                  Request a Scoped Estimate
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FaqSection
        className="bg-gray-50 dark:bg-dark-900"
        title="Plastic Manufacturing ERP FAQs"
        subtitle="Answers on injection molding, extrusion, MES, pricing, and implementation timelines."
        items={faqs}
      />

      {/* Final CTA + Cross Links */}
      <section className="px-4 py-16 sm:px-6 lg:py-20">
        <div className="mx-auto max-w-5xl rounded-3xl bg-gradient-to-br from-slate-950 via-blue-950 to-primary-900 p-7 text-center text-white shadow-xl sm:p-10">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-200">
            Next step
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Let&apos;s map your plastics factory workflow
          </h2>
          <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-blue-100">
            Share how you track resin, machines, quality, and batch costing today. We&apos;ll scope
            a realistic first phase you can deploy without disrupting active shifts.
          </p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary-500 px-6 py-3.5 text-base font-bold text-white shadow-lg transition hover:bg-primary-400"
            >
              Schedule a Free Plant Audit
              <ArrowRight className="h-5 w-5" />
            </Link>
            <Link
              href="/services/custom-erp"
              className="inline-flex items-center justify-center rounded-xl border-2 border-white/50 bg-slate-950/30 px-6 py-3.5 text-base font-bold text-white transition hover:border-white hover:bg-white/10"
            >
              Explore Custom Manufacturing ERP
            </Link>
          </div>
          <div className="mt-6 flex flex-wrap justify-center gap-4 text-xs text-blue-100/90">
            <Link href="/blog/why-your-plastic-manufacturing-business-needs-a-custom-erp-in-2026" className="underline underline-offset-4 hover:text-white">
              Why Plastic Plants Need Custom ERP
            </Link>
            <span>·</span>
            <Link href="/services/manufacturing" className="underline underline-offset-4 hover:text-white">
              Shop-Floor Manufacturing Software
            </Link>
            <span>·</span>
            <Link href="/portfolio/plastic-factory-erp" className="underline underline-offset-4 hover:text-white">
              Plastic Factory Case Study
            </Link>
          </div>
        </div>
      </section>
    </article>
  );
}
