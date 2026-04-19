import { useEffect } from 'react';

export function useSchemaOrg() {
  useEffect(() => {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      "name": "Valinhos Pinturas",
      "image": "https://pintoremvalinhos.com.br/logo-empresa-de-pintura-sousas.png",
      "url": "https://pintoremvalinhos.com.br",
      "telephone": "5511975596711",
      "email": "comercial@fernandocoutinho.com",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Sousas",
        "addressRegion": "SP",
        "addressCountry": "BR"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": -23.0299,
        "longitude": -46.9753
      },
      "openingHoursSpecification": [
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],
          "opens": "08:00",
          "closes": "18:00"
        }
      ],
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Serviços de Pintura",
        "itemListElement": [
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Pintura Residencial" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Pintura Comercial" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Pintura Predial" } }
        ]
      },
      "areaServed": {
        "@type": "GeoCircle",
        "geoMidpoint": { "@type": "GeoCoordinates", "latitude": -23.0299, "longitude": -46.9753 },
        "geoRadius": "50000"
      }
    });
    document.head.appendChild(script);
    return () => {
      document.head.removeChild(script);
    };
  }, []);
}
