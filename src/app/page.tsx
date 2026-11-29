import { ContactForm } from "@/components/interactive/ContactForm";
import { contactCopy, site } from "@/lib/content";
import { personJsonLd, serializeJsonLd } from "@/lib/seo";

// Placeholder while the Circuit design is built (docs/PLAN-3D-v2.md).
export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(personJsonLd(site)),
        }}
      />
      <main id="top" className="mx-auto max-w-[688px] px-6 py-16">
        <h1 className="mb-10 font-serif text-5xl">{site.name}</h1>
        <section id="contact" aria-label="Contact">
          <ContactForm copy={contactCopy} email={site.contact.email} />
        </section>
      </main>
    </>
  );
}
