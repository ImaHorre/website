import Image from "next/image";
import { cn } from "@/lib/utils";
import type { Person } from "@/content/about";

type Props = {
  title: string;
  subtitle?: string;
  people: Person[];
};

export default function PeopleGrid({ title, subtitle, people }: Props) {
  return (
    <div>
      <div className="flex flex-col gap-3">
        <h2 className="text-3xl font-semibold tracking-tight text-neutral-900 sm:text-[40px]">
          {title}
        </h2>

        {subtitle ? (
          <p className="max-w-3xl text-base leading-relaxed text-neutral-700 sm:text-lg">
            {subtitle}
          </p>
        ) : null}
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {people.map((p) => (
          <article
            key={p.name}
            className={cn(
              "group overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm",
              "transition-transform duration-300 hover:-translate-y-1 hover:shadow-md",
              "focus-within:ring-2 focus-within:ring-[#1f7a83] focus-within:ring-offset-2",
              "flex h-full flex-col"
            )}
          >
            <div className="relative aspect-[4/5] bg-neutral-100">
              <Image
                src={p.imageSrc}
                alt={p.imageAlt}
                fill
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                className={cn(
                  "object-cover transition duration-500",
                  "grayscale group-hover:grayscale-0",
                  "scale-[1.01] group-hover:scale-[1.03]"
                )}
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-black/0 to-black/0" />

              {/* Name + Role */}
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <p className="text-base font-semibold leading-tight text-white sm:text-lg">
                  {p.name}
                </p>
                <p className="mt-0.5 text-sm text-white/90">{p.role}</p>
              </div>
            </div>

            {/* Content */}
            <div className="flex flex-1 flex-col p-5">
              {/* Qualifications section - fixed height */}
              <div className="h-8 flex items-start">
                {p.qualifications ? (
                  <p className="text-xs font-medium tracking-wide text-[#1f7a83] line-clamp-2">
                    {p.qualifications}
                  </p>
                ) : null}
              </div>

              {/* Bio section - fixed height */}
              <div className="h-14 flex items-start">
                <p className="text-sm leading-relaxed text-neutral-700 line-clamp-3">
                  {p.bio}
                </p>
              </div>

              {/* Actions pinned to bottom */}
              <div className="mt-auto pt-3">
                <div className="flex flex-wrap items-center gap-3">
                  {p.linkedin ? (
                    <a
                      href={p.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg border border-neutral-200 px-3 py-2 text-sm font-semibold text-neutral-900 transition hover:bg-neutral-50"
                      aria-label={`LinkedIn profile for ${p.name}`}
                    >
                      <LinkedInIcon className="h-4 w-4" />
                      LinkedIn
                    </a>
                  ) : null}

                  {p.email ? (
                    <a
                      href={`mailto:${p.email}`}
                      className="inline-flex items-center gap-2 rounded-lg border border-neutral-200 px-3 py-2 text-sm font-semibold text-neutral-900 transition hover:bg-neutral-50"
                      aria-label={`Email ${p.name}`}
                    >
                      <MailIcon className="h-4 w-4" />
                      Email
                    </a>
                  ) : null}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.35V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.6 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.067 2.067 0 1 1 0-4.134 2.067 2.067 0 0 1 0 4.134zM6.814 20.452H3.86V9h2.954v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.727v20.545C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.273V1.727C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function MailIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z" />
    </svg>
  );
}
