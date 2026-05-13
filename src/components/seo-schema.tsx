import React from 'react';

export default function SeoSchema() {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "CateringService",
    "name": "Kanhaiya Caterers",
    "image": "https://kanhaiyacaterers.com/logo.jpg",
    "@id": "https://kanhaiyacaterers.com",
    "url": "https://kanhaiyacaterers.com",
    "telephone": ["+919981636161", "+919993888315", "+919179898819"],
    "priceRange": "₹300 - ₹1000",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "ACC Murlidhar Mandir, Kymore",
      "addressLocality": "Katni",
      "addressRegion": "MP",
      "postalCode": "483880",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 24.0538,
      "longitude": 80.5906
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday"
      ],
      "opens": "00:00",
      "closes": "23:59"
    },
    "sameAs": [
      "https://www.facebook.com/kanhaiyacaterers",
      "https://www.instagram.com/kanhaiyacaterers"
    ],
    "areaServed": [
      {
        "@type": "City",
        "name": "Katni"
      },
      {
        "@type": "City",
        "name": "Kymore"
      },
      {
        "@type": "State",
        "name": "Madhya Pradesh"
      }
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
    />
  );
}
