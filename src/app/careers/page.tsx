import type { Metadata } from "next";
import { CareerForm } from "@/components/career-form";
import { Mail, MapPin, Phone } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { ButtonLink, JsonLd, PageHero, SectionHead } from "@/components/ui";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Careers | Machine Setter, Operator and Maintenance Vacancies",
  description:
    "Current vacancies at Balu Auto Components, Kanchipuram, Tamil Nadu: machine setter for multi-spindle and single-spindle automatics, machine operator and machine maintenance engineer. Apply online.",
  alternates: { canonical: "/careers" },
};

/** Vacancies as listed on the live site (vacancies.html). */
const vacancies = [
  {
    id: "machine-setter",
    title: "Machine Setter",
    text: "Experience of multi-spindle machines and single-spindle autos, or similar automatic machine setting.",
  },
  {
    id: "machine-operator",
    title: "Machine Operator",
    text: "Basic engineering knowledge of micrometers and verniers. Training will be given.",
  },
  {
    id: "maintenance-engineer",
    title: "Machine Maintenance Engineer",
    text: "Experience of repairing automatics, including changing spindle bearings and clutches.",
  },
];

export default function CareersPage() {
  return (
    <>
      <PageHero crumbs={[{ label: "Careers" }]} title="Careers" lead="We are looking for people who know automatic lathes, or who want to learn.">
        <ButtonLink href="#apply">Apply now</ButtonLink>
      </PageHero>

      <section id="vacancies" className="section-y scroll-mt-24">
        <div className="wrap">
          <SectionHead title="Current vacancies" />
          <ul className="mt-8 grid gap-5 md:grid-cols-3">
            {vacancies.map((job, i) => (
              <Reveal as="li" key={job.id} delay={i * 60} className="card flex flex-col p-6">
                <h3 className="font-display text-xl font-bold">{job.title}</h3>
                <p className="mt-1.5 flex items-center gap-1.5 text-sm text-muted">
                  <MapPin className="size-4" /> Walajabad, Kanchipuram
                </p>
                <p className="mt-4 flex-1 text-[16px] leading-relaxed">{job.text}</p>
                <div className="mt-5">
                  <ButtonLink href="#apply" variant="outline">
                    Apply
                  </ButtonLink>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section id="apply" className="section-y scroll-mt-24 bg-mist">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-14">
          <div>
            <SectionHead title="Apply for a vacancy" lead="Fill in the form with a brief outline of your experience and attach your CV. You can also apply by phone or email." />
            <ul className="mt-6 space-y-3 text-[16px]">
              <li>
                <a href={`tel:${site.phones[0].tel}`} className="inline-flex items-center gap-3 font-medium text-ink hover:text-brand">
                  <Phone className="size-4 text-brand" /> {site.phones[0].display}
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}?subject=Job%20application`} className="inline-flex items-center gap-3 font-medium text-ink hover:text-brand">
                  <Mail className="size-4 text-brand" /> {site.email}
                </a>
              </li>
            </ul>
          </div>
          <div className="card overflow-hidden">
            <CareerForm roles={vacancies.map((v) => v.title)} />
          </div>
        </div>
      </section>

      {vacancies.map((job) => (
        <JsonLd
          key={job.id}
          data={{
            "@context": "https://schema.org",
            "@type": "JobPosting",
            title: job.title,
            description: job.text,
            hiringOrganization: { "@type": "Organization", name: site.name, sameAs: site.url },
            jobLocation: {
              "@type": "Place",
              address: { "@type": "PostalAddress", streetAddress: `${site.address.line1}, ${site.address.line2}`, addressLocality: site.address.locality, addressRegion: "Tamil Nadu", postalCode: "631605", addressCountry: "IN" },
            },
            employmentType: "FULL_TIME",
            directApply: true,
          }}
        />
      ))}
    </>
  );
}
