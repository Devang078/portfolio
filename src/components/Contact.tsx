"use client";

import { contactSection, site } from "@/lib/data";
import { ContactForm } from "./ContactForm";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

export function Contact() {
  return (
    <section
      id="contact"
      className="atmosphere-soft section-pad section-y relative overflow-hidden border-t border-line"
    >
      <div className="container-narrow relative z-10">
        <SectionHeader
          eyebrow={contactSection.eyebrow}
          heading={contactSection.heading}
          support={contactSection.support}
        />

        <div className="mt-12 grid gap-10 md:mt-14 lg:grid-cols-12 lg:gap-12">
          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="min-w-0 border border-line bg-paper/80 p-5 sm:p-8">
              <p className="font-display text-xl font-bold tracking-tight text-ink">
                Start a conversation
              </p>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                Share your inquiry, project idea, or collaboration opportunity,
                and I’ll get back to you as soon as possible.
              </p>
              <div className="mt-6">
                <ContactForm />
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.12} className="flex flex-col justify-between gap-8 lg:col-span-5">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                Prefer another channel
              </p>
              <ul className="mt-5 space-y-4">
                <li>
                  <a
                    href={`mailto:${site.email}`}
                    className="group block"
                  >
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                      Email
                    </span>
                    <span className="mt-1 block text-sm font-semibold text-ink transition-colors group-hover:text-accent">
                      {site.email}
                    </span>
                  </a>
                </li>
                <li>
                  <a href={`tel:${site.phone.replace(/\s|-/g, "")}`} className="group block">
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                      Phone
                    </span>
                    <span className="mt-1 block text-sm font-semibold text-ink transition-colors group-hover:text-accent">
                      {site.phone}
                    </span>
                  </a>
                </li>
                <li>
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                      Location
                    </span>
                    <span className="mt-1 block text-sm font-semibold text-ink">
                      {site.location}
                    </span>
                  </div>
                </li>
                <li>
                  <a
                    href={site.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block"
                  >
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                      LinkedIn
                    </span>
                    <span className="mt-1 block text-sm font-semibold text-ink transition-colors group-hover:text-accent">
                      Connect on LinkedIn
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href={site.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block"
                  >
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                      GitHub
                    </span>
                    <span className="mt-1 block text-sm font-semibold text-ink transition-colors group-hover:text-accent">
                      View GitHub profile
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href={site.resume}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block"
                  >
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                      Resume
                    </span>
                    <span className="mt-1 block text-sm font-semibold text-accent transition-opacity group-hover:opacity-80">
                      Download resume
                    </span>
                  </a>
                </li>
              </ul>
            </div>

            <p className="border-t border-line pt-6 text-sm leading-relaxed text-muted">
              Submissions are delivered to my inbox with a confirmation on this
              page.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
