import type { Metadata } from "next";
import { Reveal } from "@/components/reveal";
import { CornerTicks } from "@/components/tech-drawing";
import { ButtonLink, CtaBand, Eyebrow, PageHero, Pending, PhotoSlot, SectionHead, TextLink } from "@/components/ui";
import { inspectionEquipment } from "@/content/machines";

export const metadata: Metadata = {
  title: "Quality & Engineering | Zero-Defect Policy and Inspection",
  description:
    "Quality assurance at Balu Auto Components: zero-defect policy, inspection and standards room with profile projectors, surface roughness testing, air gauging, height gauges and more than 2,000 gauges.",
  alternates: { canonical: "/quality" },
};

const stages = [
  { title: "Drawing & requirement review", text: "Dimensions, threads, material and finish are reviewed with the customer before a part is quoted or tooled." },
  { title: "Tooling & gauge preparation", text: "Form tools are ground in-house and gauges are allocated or made for each feature that needs one." },
  { title: "Sample approval", text: "Prototype samples are measured in the standards room and submitted for customer approval." },
  { title: "In-process gauging", text: "Operators check running components against dedicated gauges at the machine." },
  { title: "Final inspection", text: "Finished parts are inspected in the standards room before packing and dispatch." },
];

export default function QualityPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Quality & engineering" }]}
        eyebrow="Quality & engineering"
        title="We operate a zero-defect policy."
        lead="Quality is built in at the machine and verified in a dedicated inspection and standards room. Every regular running component has its own gauges."
        aside={
          <div className="border border-white/15 bg-navy-950/60 p-6">
            <p className="font-display text-6xl font-bold tracking-[-0.04em] text-amber">2,000+</p>
            <p className="mt-2 text-[15px] text-navy-200">gauges held for regular running components</p>
          </div>
        }
      >
        <ButtonLink href="/contact">Request a quote</ButtonLink>
      </PageHero>

      <section className="section-y">
        <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <Eyebrow index="01">Zero-defect philosophy</Eyebrow>
            <h2 className="display-2 mt-5 text-navy-900">The aim is simple: no defective part leaves the plant.</h2>
          </Reveal>
          <Reveal className="lg:col-span-7" delay={80}>
            <div className="space-y-5 text-[17px] leading-relaxed text-graphite-600">
              <p>
                Turned components are made in volume, and a volume process only works when every piece is right. Our approach is to prevent defects at source: correct tooling, a trained setter and a gauge
                for each critical feature at the machine.
              </p>
              <p>
                Our people are trained to set, operate and maintain the machines they run. Form tools, step drills and reamers are made in-house on optical profile grinders, so the tool profile and the
                part profile stay under the same roof and the same control.
              </p>
            </div>
            <ul className="mt-9 grid gap-px border border-steel-200 bg-steel-200 sm:grid-cols-3">
              {[
                ["Prevent", "Tooling and set-up proven before the run starts."],
                ["Gauge", "Dedicated gauges for regular running components."],
                ["Verify", "Standards-room inspection before dispatch."],
              ].map(([t, d]) => (
                <li key={t} className="bg-white p-6">
                  <h3 className="font-display text-xl font-bold tracking-[-0.02em] text-navy-900">{t}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-graphite-600">{d}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="section-y bg-paper">
        <div className="wrap">
          <SectionHead
            index="02"
            eyebrow="Inspection facilities"
            title="Inspection & standards room."
            lead="Measuring equipment listed in the company profile. Instruments are held on site for calibration."
          />
          <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-12">
            <Reveal className="lg:col-span-7">
              <div className="relative bg-white p-6 sm:p-9">
                <CornerTicks />
                <table className="w-full border-collapse text-left">
                  <caption className="sr-only">Inspection and standards room equipment</caption>
                  <thead>
                    <tr className="border-b border-navy-900">
                      <th scope="col" className="label w-12 pb-3 font-medium text-graphite-500">
                        No.
                      </th>
                      <th scope="col" className="label pb-3 font-medium text-graphite-500">
                        Equipment
                      </th>
                      <th scope="col" className="label pb-3 text-right font-medium text-graphite-500">
                        Make
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {inspectionEquipment.map((eq, i) => (
                      <tr key={`${eq.name}-${i}`} className="border-b border-steel-200">
                        <td className="py-3.5 font-mono text-[13px] text-graphite-400">{String(i + 1).padStart(2, "0")}</td>
                        <td className="py-3.5 pr-4 text-[15px] text-navy-900">
                          {eq.qty ? `${eq.qty} × ` : ""}
                          {eq.name}
                        </td>
                        <td className="label py-3.5 text-right text-graphite-500">{eq.make ?? "—"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Reveal>
            <Reveal className="lg:col-span-5" delay={80}>
              <PhotoSlot subject="Inspection and standards room" ratio="aspect-[4/3]" />
              <PhotoSlot subject="Profile projector in use" ratio="aspect-[16/7]" tone="light" className="mt-5" />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section-y">
        <div className="wrap">
          <SectionHead
            index="03"
            eyebrow="Quality process"
            title="Five checkpoints from enquiry to dispatch."
            lead={
              <>
                How quality is controlled through a new-part introduction and into series production. <Pending>Process wording for review by Balu QA</Pending>
              </>
            }
          />
          <ol className="mt-14 grid gap-px border border-steel-200 bg-steel-200 md:grid-cols-5">
            {stages.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 60} className="relative bg-white p-6">
                <span className="font-display text-5xl font-bold tracking-[-0.04em] text-steel-200">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-4 font-display text-lg font-bold leading-snug tracking-[-0.015em] text-navy-900">{s.title}</h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-graphite-600">{s.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="section-y relative overflow-hidden bg-navy-900 text-white">
        <div aria-hidden="true" className="blueprint absolute inset-0 opacity-60" />
        <div className="wrap relative grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Eyebrow index="04" tone="dark">
              Standards & certifications
            </Eyebrow>
            <h2 className="display-2 mt-5">Certificates are published only once verified.</h2>
            <p className="mt-6 text-[17px] leading-relaxed text-navy-200">
              We do not display a certification mark on this site until the current certificate, its scope, the certifying body and its validity date have been checked.
            </p>
          </div>
          <div className="lg:col-span-7">
            <div className="border border-dashed border-amber/60 bg-navy-950/50 p-7 lg:p-9">
              <p className="label text-amber">Pending verification</p>
              <h3 className="mt-4 font-display text-2xl font-bold tracking-[-0.02em]">Quality management system certificate</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-navy-200">
                The company&apos;s earlier product catalogue carries a TS 16949 reference. The current standard, certificate number, certifying body and expiry date will be added here once the certificate
                has been supplied and confirmed as valid.
              </p>
              <dl className="mt-6 grid gap-px bg-white/10 sm:grid-cols-3">
                {["Standard", "Certifying body", "Valid until"].map((k) => (
                  <div key={k} className="bg-navy-900 p-4">
                    <dt className="label text-navy-300">{k}</dt>
                    <dd className="mt-2 font-mono text-sm text-white/60">To be confirmed</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-6 text-[15px] text-navy-200">Need a copy of our current certificates for supplier approval?</p>
              <div className="mt-3">
                <TextLink href="/contact?type=documents" tone="dark">
                  Request quality documents
                </TextLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBand title="Send your drawing with its quality requirements." lead="Tell us about inspection reports, sample quantities or documentation you need with the first delivery." />
    </>
  );
}
