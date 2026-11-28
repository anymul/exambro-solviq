// components/SEO.jsx
import React from 'react';
import { Helmet } from 'react-helmet-async';
import { SITE_URL } from './Schema';

export default function SEO({ 
    title = "Enevor Labs | The Intelligence Layer for Learning", 
    description = "Enevor Labs builds AI tools that make learning measurable: PrepOne for board exam students and CoachOne for coaching institutes. Based in Bihar.", 
    canonicalUrl = "https://enevorlabs.com/", 
    ogImage = "https://enevorlabs.com/social-banner.jpg",
    ogType = "website",
    schema = null,
    author = "Enevor Labs Pvt. Ltd.",
    robots = "index, follow"
}) {
    const siteName = "Enevor Labs";
    const pageSchemas = Array.isArray(schema) ? schema.filter(Boolean) : (schema ? [schema] : []);

    // Every indexable page also declares itself as a WebPage inside the site.
    const webPage = canonicalUrl && !robots.startsWith('noindex') ? {
        "@context": "https://schema.org",
        "@type": "WebPage",
        "@id": `${canonicalUrl}#webpage`,
        "url": canonicalUrl,
        "name": title,
        "description": description,
        "inLanguage": "en-IN",
        "isPartOf": { "@id": `${SITE_URL}/#website` }
    } : null;
    const schemas = webPage ? [...pageSchemas, webPage] : pageSchemas;

    return (
        <Helmet>
            {/* Standard Meta Tags */}
            <title>{title}</title>
            <meta name="title" content={title} />
            <meta name="description" content={description} />
            <meta name="author" content={author} />
            <meta name="robots" content={robots} />
            <meta name="googlebot" content={robots} />

            {/* Canonical Link */}
            {canonicalUrl && <link rel="canonical" href={canonicalUrl} />}

            {/* Open Graph / Facebook / WhatsApp / LinkedIn */}
            <meta property="og:type" content={ogType} />
            <meta property="og:title" content={title} />
            <meta property="og:description" content={description} />
            <meta property="og:image" content={ogImage} />
            {canonicalUrl && <meta property="og:url" content={canonicalUrl} />}
            <meta property="og:site_name" content={siteName} />

            {/* Twitter Tags */}
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content={title} />
            <meta name="twitter:description" content={description} />
            <meta name="twitter:image" content={ogImage} />
            {canonicalUrl && <meta name="twitter:url" content={canonicalUrl} />}

            {/* Schema.org JSON-LD Structured Data */}
            {schemas.map((s, idx) => (
                <script key={`schema-${idx}`} type="application/ld+json">
                    {JSON.stringify(s)}
                </script>
            ))}
        </Helmet>
    );
}