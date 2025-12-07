import React from 'react';
import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title?: string;
  description?: string;
  canonical?: string;
}

const SEO: React.FC<SEOProps> = ({ 
  title = "Leon LDA Services & Notary | West Covina Legal Document Assistant", 
  description = "Affordable, Licensed Legal Document Assistant and Notary in West Covina. Experts in Divorce, Living Trusts, Small Claims, and Tax Prep. Call (323) 326-5357.",
  canonical = "https://www.leonldanotary.com"
}) => {
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "LegalService",
    "name": "Leon LDA Services & Notary",
    "image": "https://www.leonldanotary.com/files/LEONLOGO.png",
    "description": description,
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "West Covina",
      "addressRegion": "CA",
      "addressCountry": "US",
      "postalCode": "91790"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 34.0686,
      "longitude": -117.9390
    },
    "url": canonical,
    "telephone": "+1-323-326-5357",
    "priceRange": "$$",
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        "opens": "09:00",
        "closes": "17:00"
      }
    ],
    "areaServed": {
      "@type": "GeoCircle",
      "geoMidpoint": {
        "@type": "GeoCoordinates",
        "latitude": 34.0686,
        "longitude": -117.9390
      },
      "geoRadius": "40000"
    }
  };

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonical} />
      
      {/* Open Graph / Facebook */}
      <meta property="og:type" content="business.business" />
      <meta property="og:url" content={canonical} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content="https://www.leonldanotary.com/files/LEONLOGO.png" />
      
      {/* Structured Data */}
      <script type="application/ld+json">
        {JSON.stringify(schemaData)}
      </script>
    </Helmet>
  );
};

export default SEO;