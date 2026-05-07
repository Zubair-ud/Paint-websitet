export default function SchemaOrg() {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    "name": "Prime Coat Expert",
    "image": "https://primecoatexpert.com/logo.png",
    "@id": "",
    "url": "https://primecoatexpert.com",
    "telephone": "+923284934292",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Canal View",
      "addressLocality": "Faisalabad",
      "postalCode": "38000",
      "addressCountry": "PK"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 31.4504,
      "longitude": 73.1350
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday"
      ],
      "opens": "09:00",
      "closes": "19:00"
    },
    "sameAs": [
      "https://www.facebook.com/primecoatexpert"
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
    />
  );
}
