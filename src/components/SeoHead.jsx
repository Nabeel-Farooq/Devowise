import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import {
  SERVICES,
  WORK,
  PROJECT_DETAILS,
  PRODUCT_DETAILS,
  DIRECTORY,
  GROUP_PATH,
  FAQ,
  LINKS,
  projectSlug,
  slugOf,
} from "../data/content";

const BASE_URL = "https://devowise.com";

function setMetaTag(selector, attrName, attrValue, content) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function setCanonical(url) {
  let el = document.head.querySelector('link[rel="canonical"]');
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", "canonical");
    document.head.appendChild(el);
  }
  el.setAttribute("href", url);
}

function setRouteSchema(schemaObj) {
  const existing = document.getElementById("dw-route-schema");
  if (existing) existing.remove();
  if (!schemaObj) return;
  const script = document.createElement("script");
  script.id = "dw-route-schema";
  script.type = "application/ld+json";
  script.textContent = JSON.stringify(schemaObj);
  document.head.appendChild(script);
}

export default function SeoHead() {
  const { pathname } = useLocation();

  useEffect(() => {
    const cleanPath = pathname === "/" ? "/" : pathname.replace(/\/+$/, "");
    const canonicalUrl = `${BASE_URL}${cleanPath === "/" ? "" : cleanPath}`;

    let title = "Devowise — AI Systems, Automation & Product Engineering Studio";
    let description =
      "Devowise designs and builds production AI agents, voice & CRM automation systems, SaaS platforms, and high-performance web products.";
    let schema = null;

    if (cleanPath === "/services") {
      title = "Services & Capabilities | Devowise";
      description =
        "Explore Devowise services across Autonomous AI Agents & RAG Systems, AI Prototype Hardening, Forward Deployed AI Engineers, SaaS Development, and Product Design.";
      schema = {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: title,
        description,
        url: canonicalUrl,
      };
    } else if (cleanPath.startsWith("/services/")) {
      const slug = cleanPath.replace("/services/", "");
      const srv = SERVICES.find((s) => s.slug === slug);
      if (srv) {
        title = `${srv.title} | Devowise Services`;
        description = `${srv.desc} ${srv.tagline}`;
        schema = {
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Service",
              name: srv.title,
              serviceType: srv.domainLabel,
              description,
              provider: {
                "@type": "Organization",
                name: "Devowise",
                url: BASE_URL,
              },
              url: canonicalUrl,
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
                { "@type": "ListItem", position: 2, name: "Services", item: `${BASE_URL}/services` },
                { "@type": "ListItem", position: 3, name: srv.title, item: canonicalUrl },
              ],
            },
          ],
        };
      }
    } else if (cleanPath === "/work") {
      title = "AI Automation Case Studies | Devowise";
      description =
        "Production AI automation case studies by Devowise: Real Estate AI lead qualification, Vapi clinic voice intake, GoHighLevel KPI engines, and WhatsApp patient agents.";
      schema = {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: title,
        description,
        url: canonicalUrl,
      };
    } else if (cleanPath.startsWith("/work/")) {
      const slug = cleanPath.replace("/work/", "");
      const proj = WORK.projects.find((p) => projectSlug(p.name) === slug);
      const det = PROJECT_DETAILS[slug];
      if (proj) {
        title = `${proj.name} — Case Study | Devowise`;
        description = det?.tagline || proj.desc;
        schema = {
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "TechArticle",
              headline: proj.name,
              description,
              author: { "@type": "Organization", name: "Devowise" },
              publisher: { "@type": "Organization", name: "Devowise", url: BASE_URL },
              url: canonicalUrl,
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
                { "@type": "ListItem", position: 2, name: "Case Studies", item: `${BASE_URL}/work` },
                { "@type": "ListItem", position: 3, name: proj.name, item: canonicalUrl },
              ],
            },
          ],
        };
      }
    } else if (cleanPath === "/platforms") {
      title = "Devowise Products — Shipped SaaS, AI & Web Platforms";
      description =
        "Explore shipped products engineered by Devowise including MindMesh, JobFit AI, BatchQ, PrismPay, Clay, VELTO, Archon, GoPlay, and NOIRÈVE.";
    } else if (cleanPath.startsWith("/platforms/")) {
      const slug = cleanPath.replace("/platforms/", "");
      const prod = PRODUCT_DETAILS[slug];
      const group = DIRECTORY.groups.find((g) => GROUP_PATH[g.name] === "platforms");
      const item = group?.items.find(([, u]) => slugOf(u) === slug);
      if (item) {
        const [label] = item;
        title = `${label} | Devowise Products`;
        description = prod?.summary || `${label} — engineered by Devowise.`;
        schema = {
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: label,
          applicationCategory: "BusinessApplication",
          description,
          creator: { "@type": "Organization", name: "Devowise", url: BASE_URL },
          url: canonicalUrl,
        };
      }
    } else if (cleanPath === "/team") {
      title = "About Devowise — Principal-Led AI & Product Studio";
      description =
        "Small, senior-only product, AI, and engineering studio. Weekly working demos, full IP transfer, and direct access to principal builders.";
      schema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: FAQ.items.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a,
          },
        })),
      };
    } else if (cleanPath === "/contact") {
      title = "Contact & Technical Scoping | Devowise";
      description = `Book a 30-minute technical scoping call at ${LINKS.calendly} or email ${LINKS.email} to build your AI system or SaaS product.`;
    } else if (cleanPath === "/resources" || cleanPath.startsWith("/resources/")) {
      title = "Guides, Comparisons & Resources | Devowise";
      description =
        "Practical engineering, UX, SEO, and AI architecture guides from Devowise Studios.";
    } else if (cleanPath === "/industries" || cleanPath.startsWith("/industries/")) {
      title = "Industries Served | Devowise";
      description =
        "AI automation, SaaS engineering, and product design tailored for healthcare, real estate, fintech, SaaS, and e-commerce.";
    } else if (cleanPath === "/solutions" || cleanPath.startsWith("/solutions/")) {
      title = "Digital Solutions | Devowise";
      description =
        "Conversion-focused web engineering, SaaS hardening, and AI workflow solutions built by Devowise.";
    }

    document.title = title;
    setCanonical(canonicalUrl);
    setMetaTag('meta[name="description"]', "name", "description", description);
    setMetaTag('meta[property="og:title"]', "property", "og:title", title);
    setMetaTag('meta[property="og:description"]', "property", "og:description", description);
    setMetaTag('meta[property="og:url"]', "property", "og:url", canonicalUrl);
    setMetaTag('meta[name="twitter:title"]', "name", "twitter:title", title);
    setMetaTag('meta[name="twitter:description"]', "name", "twitter:description", description);
    setRouteSchema(schema);
  }, [pathname]);

  return null;
}
