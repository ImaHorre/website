import Image from "next/image"
import { Container } from "@/components/layout/Container"

interface Logo {
  name: string
  imageUrl: string
  width?: number
  height?: number
}

interface CredibilityRowProps {
  title?: string
  logos: Logo[]
}

export function CredibilityRow({ title, logos }: CredibilityRowProps) {
  return (
    <section className="py-12 lg:py-16 bg-brand-neutral-50">
      <Container>
        {title && (
          <h2 className="text-center text-body-lg text-brand-neutral-600 mb-8">
            {title}
          </h2>
        )}

        {/* Logo Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center justify-items-center">
          {logos.map((logo) => (
            <div
              key={logo.name}
              className="relative grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
            >
              <Image
                src={logo.imageUrl}
                alt={logo.name}
                width={logo.width || 120}
                height={logo.height || 60}
                className="object-contain"
              />
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
