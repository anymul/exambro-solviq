// components/Schema.jsx

import playRating from '../data/play-rating.json';
import { BASE_RATE as SCHOOL_BASE_RATE } from '../data/schoolPricing';
import { PLAN_TIERS } from '../data/coachonePlans';

/**
 * Reusable JSON-LD schema helper components for Schema.org compliance.
 */

export const SITE_URL = 'https://enevorlabs.com';
export const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=com.solviq.prepone';
export const SOCIAL_LINKS = {
  x: 'https://x.com/enevorlabs',
  instagram: 'https://www.instagram.com/preponeapp',
  linkedin: 'https://www.linkedin.com/company/enevorlabs',
  youtube: 'https://www.youtube.com/@PrepOneApp'
};

// Reference to the organization defined on the home page, with enough detail to stand alone.
export const ENEVOR_PUBLISHER_REF = {
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  "name": "Enevor Labs",
  "url": SITE_URL,
  "logo": {
    "@type": "ImageObject",
    "url": `${SITE_URL}/icon-512.png`,
    "width": 512,
    "height": 512
  }
};

export const ENEVOR_AUTHOR_SCHEMA = {
  "@type": "Person",
  "name": "Anmol Kumar",
  "url": "https://www.linkedin.com/in/anmolkumariitgn/",
  "sameAs": "https://www.linkedin.com/in/anmolkumariitgn/",
  "jobTitle": "Co-founder & CEO, Enevor Labs",
  "alumniOf": { "@type": "CollegeOrUniversity", "name": "IIT Gandhinagar" },
  "worksFor": { "@id": `${SITE_URL}/#organization` }
};

export const ENEVOR_ORGANIZATION_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  "@id": "https://enevorlabs.com/#organization",
  "name": "Enevor Labs",
  "legalName": "Enevor Labs Private Limited",
  "url": "https://enevorlabs.com",
  "logo": {
    "@type": "ImageObject",
    "url": "https://enevorlabs.com/icon-512.png",
    "width": 512,
    "height": 512
  },
  "image": "https://enevorlabs.com/social-banner.jpg",
  "description": "Enevor Labs builds AI-powered tools that make learning measurable, exam preparation precise, and outcomes predictable for CBSE, Bihar Board students and coaching institutes.",
  "founder": [
    {
      "@type": "Person",
      "name": "Anmol Kumar",
      "jobTitle": "Co-founder & CEO",
      "alumniOf": "IIT Gandhinagar",
      "url": "https://www.linkedin.com/in/anmolkumariitgn/",
      "sameAs": "https://www.linkedin.com/in/anmolkumariitgn/"
    },
    {
      "@type": "Person",
      "name": "Abhinav Kumar",
      "jobTitle": "Co-founder, Operations",
      "alumniOf": "IIT Gandhinagar"
    }
  ],
  "foundingLocation": {
    "@type": "Place",
    "name": "Siwan, Bihar, India"
  },
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Siwan",
    "addressRegion": "Bihar",
    "addressCountry": "IN"
  },
  "sameAs": [
    SOCIAL_LINKS.x,
    SOCIAL_LINKS.instagram,
    SOCIAL_LINKS.linkedin,
    SOCIAL_LINKS.youtube,
    PLAY_STORE_URL
  ],
  "contactPoint": {
    "@type": "ContactPoint",
    "contactType": "customer support",
    "email": "support@enevorlabs.com",
    "url": "https://enevorlabs.com/contact",
    "areaServed": "IN",
    "availableLanguage": ["English", "Hindi"]
  }
};

export const ENEVOR_WEBSITE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://enevorlabs.com/#website",
  "url": "https://enevorlabs.com/",
  "name": "Enevor Labs",
  "description": "Building the intelligence layer that closes the learning loop",
  "publisher": {
    "@id": "https://enevorlabs.com/#organization"
  }
};

export function buildBreadcrumbSchema(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.name,
      "item": item.url.startsWith("http") ? item.url : `https://enevorlabs.com${item.url}`
    }))
  };
}

export function buildFaqSchema(faqs) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.q || faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.a || faq.answer
      }
    }))
  };
}

export function buildArticleSchema({
  title,
  description,
  url,
  datePublished,
  dateModified,
  authorName = "Anmol Kumar, IITGN",
  category
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": url
    },
    "headline": title.length > 110 ? `${title.slice(0, 107)}...` : title,
    "description": description,
    "image": ["https://enevorlabs.com/social-banner.jpg"],
    "datePublished": datePublished,
    "dateModified": dateModified || datePublished,
    "author": authorName.startsWith("Anmol Kumar")
      ? ENEVOR_AUTHOR_SCHEMA
      : authorName === "Enevor Labs"
        ? ENEVOR_PUBLISHER_REF
        : { "@type": "Person", "name": authorName },
    "publisher": ENEVOR_PUBLISHER_REF,
    "inLanguage": "en-IN",
    "articleSection": category
  };
}

export function buildPrepOneAppSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "PrepOne",
    "applicationCategory": "EducationalApplication",
    "operatingSystem": "Android, Web",
    "url": "https://enevorlabs.com/prepone",
    "downloadUrl": PLAY_STORE_URL,
    "image": "https://enevorlabs.com/social-banner.jpg",
    "description": "PrepOne is an AI-powered board exam strategist app for CBSE and Bihar Board Class 10 & 12 students. Features Abhyas+ adaptive practice, 60-second AutoScore AI handwritten answer grading, and Spaced Repetition flashcards.",
    "author": ENEVOR_ORGANIZATION_SCHEMA,
    // Real rating, read from Google Play at build time (scripts/fetch-play-rating.js). Omitted if unavailable.
    ...(playRating && playRating.ratingCount > 0 ? {
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": String(playRating.ratingValue),
        "ratingCount": String(playRating.ratingCount),
        "bestRating": "5",
        "worstRating": "1"
      }
    } : {}),
    "offers": [
      {
        "@type": "Offer",
        "name": "Free Starter",
        "price": "0",
        "priceCurrency": "INR",
        "description": "Free download with chapter PYQs, basic mock tests, and daily Abhyas+ targets."
      },
      {
        "@type": "Offer",
        "name": "PrepOne Plus / Premium (CBSE & BSEB)",
        "price": "499",
        "priceCurrency": "INR",
        "description": "Unlimited AutoScore AI subjective answer grading, full mock test series, and personalized diagnostic scorecards."
      }
    ]
  };
}

const COACHONE_OFFER_TEXT = {
  starter: "For up to 75 students, 5 batches, 2 teachers/admins, unlimited MCQ tests & DPPs. AI handwritten evaluation is ₹1.50 a page.",
  growth: "For up to 200 students, 15 batches, 5 teachers/admins, WhatsApp parent reports, chapter analytics, AI test generation. AI handwritten evaluation is ₹1.50 a page.",
  scale: "For up to 500 students, unlimited batches, 15 teachers/admins, custom branding, multiple branches, advanced analytics. AI handwritten evaluation is ₹1.50 a page."
};

export function buildCoachOneSaasSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "CoachOne",
    "applicationCategory": "BusinessApplication",
    "operatingSystem": "Web (SaaS)",
    "url": "https://enevorlabs.com/coachone",
    "image": "https://enevorlabs.com/social-banner.jpg",
    "description": "CoachOne is an all-in-one software platform for coaching institutes in India. Integrates student management, AI handwritten copy checking with authentic step-marking, 1 lakh+ verified question test maker (MCQ and subjective), student mistake diagnostics, and automated WhatsApp parent reports.",
    "author": ENEVOR_ORGANIZATION_SCHEMA,
    "offers": [
      ...PLAN_TIERS.map((t) => ({
        "@type": "Offer",
        "name": `${t.name} Plan`,
        "url": `${SITE_URL}/coachone/pricing`,
        "price": String(t.monthly),
        "priceCurrency": "INR",
        "availability": "https://schema.org/InStock",
        "priceSpecification": {
          "@type": "UnitPriceSpecification",
          "price": String(t.monthly),
          "priceCurrency": "INR",
          "billingDuration": "P1M",
          "unitCode": "MON"
        },
        "description": COACHONE_OFFER_TEXT[t.id]
      })),
      {
        // Custom price: no number, because Offer.price must be numeric.
        "@type": "Offer",
        "name": "Enterprise Plan",
        "url": `${SITE_URL}/coachone/pricing`,
        "availability": "https://schema.org/InStock",
        "description": "For 500+ students, unlimited batches, custom admins, full API access, dedicated onboarding & support. Price on a quote after a demo."
      }
    ]
  };
}

export function buildCoachOneSchoolsSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "CoachOne for Schools",
    "alternateName": "CoachOne school management software",
    "applicationCategory": "BusinessApplication",
    "applicationSubCategory": "School management software (school ERP)",
    "operatingSystem": "Web, Android and iOS (installable web apps)",
    "url": "https://enevorlabs.com/coachone/schools",
    "image": "https://enevorlabs.com/social-banner.jpg",
    "description": "CoachOne for Schools is school management software for Indian schools: admissions, student records, attendance and leave, fees and receipts, timetable and substitutions, exams and report cards, circulars and homework, certificates, reports and a school website, with a parent app and a teacher app.",
    "featureList": [
      "Admissions with an online application form",
      "Student, parent and staff records",
      "Daily attendance, leave requests and attendance shortage tracking",
      "Fee plans, concessions, receipts, dues and online fee payment",
      "Timetable, teacher absence and substitution cover",
      "Exams, marks entry, approval and report cards",
      "Circulars, homework, parent messaging and parent-teacher meetings",
      "Transfer, bonafide and character certificates and ID cards",
      "Weekly reports and early-warning flags",
      "School website with admission enquiries",
      "Parent app and teacher app that install on the home screen"
    ],
    "audience": { "@type": "Audience", "audienceType": "School owners, principals, teachers, school accountants and parents" },
    "offers": {
      "@type": "Offer",
      "name": "CoachOne for Schools base plan",
      "url": "https://enevorlabs.com/coachone/schools/pricing",
      "priceCurrency": "INR",
      "price": String(SCHOOL_BASE_RATE),
      "priceSpecification": {
        "@type": "UnitPriceSpecification",
        "price": String(SCHOOL_BASE_RATE),
        "priceCurrency": "INR",
        "referenceQuantity": { "@type": "QuantitativeValue", "value": 1, "unitText": "student per month" },
        "valueAddedTaxIncluded": false
      },
      "description": "Per student per month before GST. Includes records, attendance, fees, timetable, exams and report cards, admissions, circulars, the school website, a parent app and a teacher app. Certificates, online fee collection, reports and board prep are paid modules. Minimum bill Rs 1,000 a month."
    },
    "author": ENEVOR_ORGANIZATION_SCHEMA,
    "provider": ENEVOR_ORGANIZATION_SCHEMA
  };
}
