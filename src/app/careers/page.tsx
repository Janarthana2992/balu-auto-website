import type { Metadata } from "next";
import { CareerForm } from "@/components/career-form";
import { Mail, MapPin, Phone } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { ButtonLink, Eyebrow, JsonLd, PageHero, SectionHead } from "@/components/ui";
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
    dept: "Production",
    summary: "Set multi-spindle and single-spindle automatic lathes for production.",
    requirements: ["Experience of multi-spindle machines and single-spindle autos, or similar automatic machine setting"],
  },
  {
    id: "machine-operator",
    title: "Machine Operator",
    dept: "Production",
    summary: "Operate automatic and CNC machines and check parts at the machine.",
    requirements: ["Basic engineering knowledge of micrometers and verniers", "Training will be given"],
  },
  {
    id: "maintenance-engineer",
    title: "Machine Maintenance Engineer",
    dept: "Maintenance",
    summary: "Keep the automatic lathes running and carry out mechanical repairs.",
    requirements: ["Experience of repairing automatics, including changing spindle bearings and clutches"],
  },
];

export default function CareersPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Careers" }]}
        eyebrow="Careers"
        title="Work where the parts are actually made."
        lead="We are looking for people who know automatic lathes, or who want to learn. Three shop-floor roles are open at our plant."
      >
        <ButtonLink href="#apply">Apply now</ButtonLink>
        <ButtonLink href="#vacancies" variant="outline-light" arrow={false}>
          Current vacancies
        </ButtonLink>
      </PageHero>

      <section id="vacancies" className="section-y scroll-mt-24">
        <div className="wrap">
          <SectionHead index="01" eyebrow="Current vacancies" title="Three open roles." lead="All roles are based at our plant in Uthukadu, Walajabad Taluk, Kanchipuram District." />
          <ul className="mt-14 border-t border-navy-900">
            {vacancies.map((job, i) => (
              <Reveal as="li" key={job.id} delay={i * 60} className="grid gap-5 border-b border-steel-200 py-8 lg:grid-cols-12 lg:gap-10">
                <div className="lg:col-span-4">
                  <span className="label text-amber-800">
                    {String(i + 1).padStart(2, "0")} · {job.dept}
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-bold tracking-[-0.02em] text-navy-900">{job.title}</h3>
                  <p className="mt-2 flex items-center gap-2 text-sm text-graphite-500">
                    <MapPin className="size-4" /> Walajabad, Kanchipuram
                  </p>
                </div>
                <div className="lg:col-span-6">
                  <p className="text-[17px] leading-relaxed text-graphite-700">{job.summary}</p>
                  <h4 className="label mt-5 text-graphite-500">What we are looking for</h4>
                  <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[15px] leading-relaxed text-graphite-600 marker:text-amber-800">
                    {job.requirements.map((r) => (
                      <li key={r}>{r}</li>
                    ))}
                  </ul>
                </div>
                <div className="lg:col-span-2 lg:text-right">
                  <ButtonLink href="#apply" variant="outline">
                    Apply
                  </ButtonLink>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section id="apply" className="section-y scroll-mt-24 bg-paper">
        <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Eyebrow index="02">Application</Eyebrow>
            <h2 className="display-2 mt-5 text-navy-900">Apply for a vacancy.</h2>
            <p className="mt-6 text-[17px] leading-relaxed text-graphite-600">
              Complete the form with a brief outline of your experience and attach your current CV. You can also apply directly by phone or email.
            </p>
            <ul className="mt-8 space-y-4 text-[15px]">
              <li>
                <a href={`tel:${site.phones[0].tel}`} className="inline-flex items-center gap-3 font-medium text-navy-900 hover:underline">
                  <Phone className="size-4 text-amber-800" /> {site.phones[0].display}
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}?subject=Job%20application`} className="inline-flex items-center gap-3 font-medium text-navy-900 hover:underline">
                  <Mail className="size-4 text-amber-800" /> {site.email}
                </a>
              </li>
            </ul>
          </div>
          <div className="lg:col-span-7">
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
            description: `${job.summary} ${job.requirements.join(". ")}.`,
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
