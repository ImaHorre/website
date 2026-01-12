// app/about/page.tsx
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import PeopleGrid from "@/components/sections/PeopleGrid";
import { aboutContent } from "@/content/about";

export default function AboutPage() {
  const { hero, team, advisory, directors } = aboutContent;

  return (
    <main id="main-content">
      {/* HERO SECTION */}
      <Section backgroundColor="white" spacing="lg" id="about-hero">
        <Container size="wide">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            {/* LEFT COLUMN */}
            <div className="lg:col-span-6">
              <p className="text-sm font-medium tracking-wide text-[#1f7a83]">
                {hero.eyebrow}
              </p>

              <h1 className="mt-3 text-4xl font-semibold tracking-tight text-neutral-900 sm:text-5xl lg:text-[56px]">
                {hero.title}
              </h1>

              <p className="mt-5 text-base leading-relaxed text-neutral-700 sm:text-lg">
                {hero.intro}
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/consultation"
                  className="inline-flex items-center justify-center rounded-xl bg-[#1f7a83] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:opacity-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1f7a83] focus-visible:ring-offset-2"
                >
                  Schedule a technical consultation
                </Link>

                <a
                  href="mailto:co@peakemulsions.com"
                  className="inline-flex items-center justify-center rounded-xl border border-neutral-200 bg-white px-6 py-3 text-sm font-semibold text-neutral-900 shadow-sm transition hover:bg-neutral-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1f7a83] focus-visible:ring-offset-2"
                >
                  Contact us
                </a>
              </div>
            </div>

            {/* RIGHT COLUMN (IMAGE) */}
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-50 shadow-sm">
                <div className="relative aspect-[5/6]">
                  <Image
                    src={hero.heroImage.src}
                    alt={hero.heroImage.alt}
                    fill
                    priority
                    className="object-cover object-[50%_30%]"
                    sizes="(min-width: 1024px) 50vw, 100vw"
                  />
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* TEAM */}
      <Section backgroundColor="muted" spacing="lg" id="team">
        <Container size="wide">
          <PeopleGrid
            title="Team"
            //subtitle="The core group driving R&D, validation, and partnerships."
            people={team}
          />
        </Container>
      </Section>

      {/* ADVISORY */}
      <Section backgroundColor="white" spacing="lg" id="advisory">
        <Container size="wide">
          <PeopleGrid
            title="Advisory board"
           //subtitle="Specialists supporting strategy, science, and scale."
            people={advisory}
          />
        </Container>
      </Section>

      {/* DIRECTORS */}
      <Section backgroundColor="muted" spacing="lg" id="directors">
        <Container size="wide">
          <PeopleGrid
            title="Board of directors"
            //subtitle="Governance and long-term strategic oversight."
            people={directors}
          />
        </Container>
      </Section>
    </main>
  );
}
