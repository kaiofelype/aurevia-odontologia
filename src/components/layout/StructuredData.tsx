import { siteConfig } from "@/config/site";
import { specialties } from "@/content/specialties";

/** Dados estruturados schema.org (Dentist / MedicalClinic) para buscadores. */
export function StructuredData() {
  const { address, contact } = siteConfig;
  const data = {
    "@context": "https://schema.org",
    "@type": ["Dentist", "MedicalClinic"],
    name: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    image: `${siteConfig.url}/images/av-hero.png`,
    logo: `${siteConfig.url}/brand/favicon-512.png`,
    telephone: contact.phoneDisplay,
    email: contact.email,
    medicalSpecialty: "Dentistry",
    availableService: specialties.map((s) => ({ "@type": "MedicalProcedure", name: s.name })),
    address: {
      "@type": "PostalAddress",
      streetAddress: address.street,
      addressLocality: address.city,
      addressRegion: address.state,
      postalCode: address.postalCode,
      addressCountry: address.country,
    },
    openingHoursSpecification: [
      { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "08:00", closes: "20:00" },
      { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "08:00", closes: "13:00" },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
