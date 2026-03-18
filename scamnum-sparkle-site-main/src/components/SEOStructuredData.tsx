import { useEffect } from "react";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://scamnum.se/#organization",
  "name": "Scamnum AB",
  "alternateName": "Scamnum",
  "description": "Scamnum AB erbjuder professionell lackering och renovering av möbler, dörrar och fönster med noggrant hantverk och känsla för detaljer.",
  "url": "https://scamnum.se",
  "telephone": "+46709703938",
  "email": "andreas@scamnum.se",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Sandviken",
    "addressRegion": "Gävleborgs län",
    "addressCountry": "SE"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 60.6167,
    "longitude": 16.7667
  },
  "areaServed": {
    "@type": "GeoCircle",
    "geoMidpoint": {
      "@type": "GeoCoordinates",
      "latitude": 60.6167,
      "longitude": 16.7667
    },
    "geoRadius": "50000"
  },
  "priceRange": "$$",
  "openingHoursSpecification": {
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    "opens": "08:00",
    "closes": "17:00"
  },
  "sameAs": [],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Lackerings- och renoveringstjänster",
    "itemListElement": [
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Lackering av möbler",
          "description": "Professionell lackering som ger möbler ett nytt och hållbart utseende."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Renovering av fönster",
          "description": "Omsorgsfull renovering som bevarar både funktion och utseende."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Ytbehandling & finish",
          "description": "Noggrant utförd ytbehandling med fokus på detaljer och hållbarhet."
        }
      }
    ]
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.9",
    "reviewCount": "500",
    "bestRating": "5",
    "worstRating": "1"
  }
};

const SEOStructuredData = () => {
  useEffect(() => {
    // Check if script already exists
    const existingScript = document.getElementById("structured-data");
    if (existingScript) {
      return;
    }

    const script = document.createElement("script");
    script.id = "structured-data";
    script.type = "application/ld+json";
    script.textContent = JSON.stringify(structuredData);
    document.head.appendChild(script);

    return () => {
      const scriptToRemove = document.getElementById("structured-data");
      if (scriptToRemove) {
        scriptToRemove.remove();
      }
    };
  }, []);

  return null;
};

export default SEOStructuredData;
