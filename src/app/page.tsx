import { ContactForm } from "@/components/interactive/ContactForm";
import { ThemeToggle } from "@/components/interactive/ThemeToggle";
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
        <header className="mb-10 flex items-center justify-between gap-4 border-b border-line pb-6">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            {site.name}
          </h1>
          <ThemeToggle />
        </header>
        <section id="contact" aria-label="Contact">
          <ContactForm copy={contactCopy} email={site.contact.email} />
        </section>
      </main>
    </>
  );
}
