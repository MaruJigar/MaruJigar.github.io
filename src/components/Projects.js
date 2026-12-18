"use client";

import { useEffect, useRef, useState } from "react";

const projects = [
  {
    id: "01",
    title: "HealioScan",
    description:
      "Pancreatic Cancer detection AI/ML web platform. Led the project from inception to delivery — coordinating ML engineers, frontend devs, and medical stakeholders to ensure regulatory alignment and on-time launch.",
    tags: ["AI/ML", "Healthcare", "Web Platform", "Python"],
    type: "AI / Healthcare",
    img: "/HealioScan PAMLEE Device Mockup.webp",
    link: "https://healioscan.com/",
    featured: true,
  },
  {
    id: "02",
    title: "Qera Bath Fittings",
    description:
      "Bath accessories coupon and marketing cross-platform application. Managed full SDLC including UX research, sprint planning, and coordinating iOS/Android developers to deliver on schedule.",
    tags: ["Cross-Platform", "iOS", "Android", "Marketing"],
    type: "Mobile App",
    img: "/Qera Bath Asset Rewards App Poster.webp",
    link: "https://play.google.com/store/apps/details?id=com.qerabathassets.app&hl=en_IN",
    isPlayStore: true,
    featured: true,
  },
  {
    id: "03",
    title: "Ambaji Temple",
    description:
      "Official website and administrative panel for Ambaji Temple. Defined system requirements, coordinated design and development teams, and oversaw QA to ensure a seamless public-facing and admin experience.",
    tags: ["Web", "Admin Panel", "CMS", "React"],
    type: "Web Platform",
    img: "/Ambaji Mohanthal Prasad Website Mockup.webp",
    link: "https://ambajitemple.in",
    featured: false,
  },
  {
    id: "04",
    title: "Passport v3",
    description:
      "Android & iOS passport management application. Managed end-to-end delivery including timeline planning, freelancer coordination, and quality assurance across both platforms.",
    tags: ["Android", "iOS", "React Native", "APIs"],
    type: "Mobile App",
    img: "/Portl Dubai Experiences Showcase.webp",
    link: "https://passportv3.io/",
    featured: false,
  },
  {
    id: "05",
    title: "Gharsansar",
    description:
      "Full-featured e-commerce website for home essentials. Oversaw product discovery, vendor coordination, sprint reviews, and UAT — ensuring all deliverables met client expectations within budget.",
    tags: ["E-Commerce", "Next.js", "Node.js", "MongoDB"],
    type: "E-Commerce",
    img: "/GHAR SANSAR E-Commerce Mockup.webp",
    link: "https://gharsansar.shop/",
    featured: false,
  },
  {
    id: "06",
    title: "Zynext Ventures",
    description:
      "Corporate website for a tech venture firm. Managed scope definition, content strategy, and coordinated design and dev resources to deliver a polished, professional presence.",
    tags: ["Corporate", "Web", "Branding", "CMS"],
    type: "Web Platform",
    img: "/Zynext Ventures Futuristic Website Mockup.webp",
    link: "https://www.zynextventures.com/",
    featured: false,
  },
  {
    id: "07",
    title: "IndiKnot – Fashion E-commerce Platform",
    description:
      "A fashion-focused direct-to-consumer e-commerce platform built using a headless commerce architecture. Combines a Next.js storefront with a customized Medusa.js v2 backend, extending standard commerce functionality with fashion-specific product management, merchandising, influencer management, customer interactions, and fulfillment operations. Production integrations include Stripe, Shiprocket, and Resend.",
    tags: ["Next.js", "Medusa.js v2", "Stripe", "Shiprocket", "Resend", "PostgreSQL"],
    type: "E-Commerce",
    img: "/INDIKNOT Editorial Shop on Laptop.webp",
    link: "https://indiknot.com/",
    featured: true,
  },
  {
    id: "08",
    title: "Vikas Marketing",
    description:
      "Business Management & Inventory Application. A multi-platform business management and sales automation application designed to streamline distribution operations, inventory management, retailer interactions, order processing, and business reporting. Connects manufacturers, distributors, sales representatives, and retailers through an integrated ecosystem.",
    tags: ["React Native", "Expo", "NestJS", "TypeScript", "Tailwind CSS", "PostgreSQL"],
    type: "Mobile App",
    img: "/vikas marketing.webp",
    link: null,
    featured: true,
  },
  {
    id: "09",
    title: "Akshar Exports",
    description:
      "Corporate web platform for an agricultural commodities export business focused on international markets. Features a premium product catalogue across nuts, spices, herbs, grains, seeds, and dry fruits, along with sourcing capabilities, quality assurance processes, and international inquiry workflows.",
    tags: ["Web Platform", "Next.js", "Tailwind CSS", "Corporate", "B2B Export"],
    type: "Web Platform",
    img: "/akshar-exports.webp",
    link: "https://www.akshar-exports.com/",
    featured: true,
  },
  {
    id: "10",
    title: "Rotaract Club of Sarvam",
    description:
      "Community and social impact organization web platform presenting youth leadership initiatives, community service projects, event coordination, and member engagement across Gujarat.",
    tags: ["Web Platform", "Next.js", "Community", "Leadership", "Non-Profit"],
    type: "Web Platform",
    img: "/rotaract-sarvam.webp",
    link: "https://rcsarvam.in/",
    featured: false,
  },
  {
    id: "11",
    title: "PM Bullion Application",
    description:
      "Precious metals bullion trading and tracking web application developed with Flutter and deployed on Vercel, providing live market pricing updates, bullion inventory visibility, and commercial client enquiry workflows.",
    tags: ["Flutter", "Web", "Vercel", "Fintech", "Bullion Trading"],
    type: "Web Platform",
    img: "/PM Jewellers App Showcase.webp",
    link: "https://pm-bullion-application.vercel.app/",
    featured: false,
  },
];

const filters = ["All", "AI / Healthcare", "Mobile App", "Web Platform", "E-Commerce"];

export default function Projects() {
  const ref = useRef(null);
  const [activeFilter, setActiveFilter] = useState("All");
  const [headerRevealed, setHeaderRevealed] = useState(false);

  const filtered =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.type === activeFilter);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll(".proj-reveal").forEach((el, i) => {
              setTimeout(() => {
                el.style.opacity = "1";
                el.style.transform = "translateY(0)";
              }, i * 100);
            });
            setHeaderRevealed(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="projects"
      ref={ref}
      className="relative pt-28 md:pt-40 pb-14 md:pb-16 overflow-hidden"
    >
      {/* Big bg number */}
      <div className="section-num select-none">02</div>

      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span
              className="proj-reveal inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-medium text-[#111]/40 mb-8"
              style={{
                opacity: 0,
                transform: "translateY(20px)",
                transition: "all 0.6s ease",
              }}
            >
              <span className="w-8 h-px bg-[#111]/30" />
              Selected work
            </span>
            <h2
              className="proj-reveal hero-title text-[clamp(48px,6vw,90px)] leading-[0.92] uppercase text-[#111]"
              style={{
                opacity: 0,
                transform: "translateY(30px)",
                transition: "all 0.8s cubic-bezier(0.23,1,0.32,1)",
              }}
            >
              Projects
              <br />
              <span className="hero-outline">I&apos;ve Managed</span>
            </h2>
          </div>

          {/* Filters */}
          <div
            className="proj-reveal flex items-center gap-2 flex-wrap"
            style={{
              opacity: 0,
              transform: "translateY(20px)",
              transition: "all 0.7s ease 0.1s",
            }}
          >
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className={`px-4 py-2.5 md:py-1.5 min-h-[44px] md:min-h-0 inline-flex items-center justify-center rounded-full text-xs font-medium uppercase tracking-wider transition-all duration-300 ${
                  activeFilter === f
                    ? "bg-[#111] text-[#f8f8f6]"
                    : "border border-[#111]/20 text-[#111]/50 hover:border-[#111]/60 hover:text-[#111]"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Projects list */}
        <div className="flex flex-col gap-0 border-t border-[#111]/10">
          {filtered.map((project, i) => (
            <ProjectRow key={`${activeFilter}-${project.id}`} project={project} index={i} revealed={headerRevealed} />
          ))}
        </div>

        {/* View all */}
        <div
          className="proj-reveal mt-12 flex justify-center"
          style={{
            opacity: 0,
            transform: "translateY(20px)",
            transition: "all 0.7s ease 0.5s",
          }}
        >
          <a
            href="https://github.com/Marujigar"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 border border-[#111] text-[#111] text-sm font-medium rounded-full hover:bg-[#111] hover:text-[#f8f8f6] transition-all duration-300"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
            </svg>
            More on GitHub
          </a>
        </div>
      </div>
    </section>
  );
}

function ProjectRow({ project, index, revealed }) {
  const [hovered, setHovered] = useState(false);
  const [hasHovered, setHasHovered] = useState(false);
  const rowRef = useRef(null);

  useEffect(() => {
    if (revealed && rowRef.current) {
      const timer = setTimeout(() => {
        rowRef.current.style.opacity = "1";
        rowRef.current.style.transform = "translateY(0)";
      }, index * 100);
      return () => clearTimeout(timer);
    }
  }, [revealed, index]);

  return (
    <div
      ref={rowRef}
      className="relative border-b border-[#111]/10 group proj-reveal"
      onMouseEnter={() => {
        setHovered(true);
        setHasHovered(true);
      }}
      onMouseLeave={() => setHovered(false)}
      style={{
        opacity: 0,
        transform: "translateY(20px)",
        transition: `all 0.7s cubic-bezier(0.23,1,0.32,1) ${index * 100}ms`,
      }}
    >
      <div className="flex items-center gap-6 py-7 md:py-9 transition-all duration-300">
        {/* Number */}
        <span
          className="text-xs text-[#111]/25 font-light w-10 shrink-0"
          style={{ fontFamily: "var(--font-display)" }}
        >
          {project.id}
        </span>

        {/* Title + tags + description */}
        <div className="flex-1 flex flex-col gap-2">
          <div className="flex flex-col md:flex-row md:items-center gap-3 md:gap-6">
            <h3 className="hero-title text-[clamp(22px,3vw,42px)] uppercase leading-none text-[#111] group-hover:translate-x-2 transition-transform duration-400">
              {project.link && project.link !== "#" ? (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline decoration-[#f5c842] underline-offset-4"
                >
                  {project.title}
                </a>
              ) : (
                project.title
              )}
            </h3>

            <div className="flex flex-wrap gap-2">
              {project.tags.slice(0, 4).map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 text-[10px] uppercase tracking-wider border border-[#111]/15 text-[#111]/40 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {project.description && (
            <p className="text-xs md:text-sm text-[#111]/60 font-light max-w-3xl leading-relaxed">
              {project.description}
            </p>
          )}
        </div>

        {/* Type & External Link Button */}
        <div className="flex items-center gap-4 shrink-0">
          <span className="hidden md:block text-xs text-[#111]/35 uppercase tracking-wider">
            {project.type}
          </span>

          {project.link ? (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${project.title}`}
              title={project.isPlayStore ? "View on Google Play Store" : "Open live website"}
              className="w-9 h-9 rounded-full border border-[#111]/15 flex items-center justify-center text-[#111] hover:bg-[#111] hover:text-[#f8f8f6] hover:border-[#111] transition-all duration-300 group/btn"
            >
              {project.isPlayStore ? (
                /* Google Play Store / App Icon */
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="transition-transform duration-300 group-hover/btn:scale-110"
                >
                  <path d="M3.609 1.814L13.792 12 3.61 22.186a2.41 2.41 0 0 1-.61-.926V2.74c0-.336.08-.66.23-.926zM15.207 13.414l2.586 2.586-13.14 7.436 10.554-10.022zm0-2.828L4.653.564l13.14 7.436-2.586 2.586zm1.414 1.414l4.243-2.404a1.5 1.5 0 0 1 0 2.616l-4.243 2.404-1.414-1.414 1.414-1.202z" />
                </svg>
              ) : (
                /* External Web Arrow Icon */
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                >
                  <path d="M7 17L17 7M17 7H7M17 7v10" />
                </svg>
              )}
            </a>
          ) : (
            /* Unhosted / Internal project indicator - no external button */
            <div className="w-9 h-9 shrink-0" aria-hidden="true" />
          )}
        </div>
      </div>

      {/* Hover image preview — mounted lazily on first hover */}
      {project.img && hasHovered && (
        <div
          className={`hidden md:block absolute right-32 top-1/2 -translate-y-1/2 w-48 md:w-64 aspect-video rounded-xl overflow-hidden pointer-events-none z-20 transition-all duration-500 ${
            hovered ? "opacity-100 scale-100" : "opacity-0 scale-95"
          }`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={project.img}
            alt={project.title}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover"
          />
        </div>
      )}
    </div>
  );
}
