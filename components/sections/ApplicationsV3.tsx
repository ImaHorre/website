import Image from "next/image"
import { Container } from "@/components/layout/Container"

interface ApplicationItem {
  id: string
  title: string
  shortDescription: string
  fullDescription: string
  image?: string
  features?: string[]
  caseStudyLink?: string
  icon?: React.ReactNode
}

interface ApplicationsV3Props {
  title: string
  description: string
  items: ApplicationItem[]
}

export function ApplicationsV3({
  title,
  description,
  items,
}: ApplicationsV3Props) {
  return (
    <section className="section-padding">
      <Container>
        {/* Header */}
        <header className="content-block">
          <h2 style={{
            fontSize: '2.625rem',
            fontWeight: '500',
            lineHeight: '1.25',
            marginBottom: '1.5rem',
            color: 'hsl(var(--neutral-800))'
          }}>
            {title}
          </h2>
          <p style={{
            fontSize: '1.25rem',
            lineHeight: '1.65',
            color: 'hsl(var(--neutral-600))',
            maxWidth: '50rem'
          }}>
            {description}
          </p>
        </header>

        {/* Applications - Continuous Content */}
        <div>
          {items.map((item, index) => (
            <article
              key={item.id}
              className="section-border"
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 2fr',
                gap: '4rem',
                alignItems: 'start'
              }}
            >
              {/* Left: Meta information */}
              <div>
                <div style={{
                  fontSize: '0.875rem',
                  color: 'hsl(var(--neutral-500))',
                  marginBottom: '1rem',
                  fontFamily: 'IBM Plex Mono, monospace',
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em'
                }}>
                  {String(index + 1).padStart(2, '0')}
                </div>

                <h3 style={{
                  fontSize: '2rem',
                  fontWeight: '500',
                  lineHeight: '1.25',
                  marginBottom: '1.5rem',
                  color: 'hsl(var(--neutral-800))'
                }}>
                  {item.title}
                </h3>

                <p style={{
                  fontSize: '1rem',
                  lineHeight: '1.5',
                  color: 'hsl(var(--neutral-600))',
                  marginBottom: '2rem'
                }}>
                  {item.shortDescription}
                </p>

                {item.caseStudyLink && (
                  <a
                    href={item.caseStudyLink}
                    className="link-simple"
                    style={{ fontSize: '1rem' }}
                  >
                    Learn more →
                  </a>
                )}
              </div>

              {/* Right: Main content */}
              <div>
                <p style={{
                  fontSize: '1.0625rem',
                  lineHeight: '1.65',
                  marginBottom: '2rem',
                  color: 'hsl(var(--neutral-600))'
                }}>
                  {item.fullDescription}
                </p>

                {/* Features */}
                {item.features && item.features.length > 0 && (
                  <div style={{ marginBottom: '2rem' }}>
                    <h4 style={{
                      fontSize: '1rem',
                      fontWeight: '500',
                      marginBottom: '1rem',
                      color: 'hsl(var(--neutral-700))',
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em'
                    }}>
                      Key Benefits
                    </h4>
                    <ul style={{
                      listStyle: 'none',
                      padding: 0,
                      margin: 0
                    }}>
                      {item.features.map((feature, idx) => (
                        <li
                          key={idx}
                          style={{
                            marginBottom: '0.75rem',
                            fontSize: '1rem',
                            lineHeight: '1.5',
                            color: 'hsl(var(--neutral-600))',
                            paddingLeft: '1.5rem',
                            position: 'relative'
                          }}
                        >
                          <span
                            style={{
                              position: 'absolute',
                              left: '0',
                              top: '0.5rem',
                              width: '4px',
                              height: '4px',
                              backgroundColor: 'hsl(var(--neutral-400))',
                              borderRadius: '50%'
                            }}
                          />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Image */}
                {item.image && (
                  <figure style={{ marginBottom: '0' }}>
                    <div style={{
                      position: 'relative',
                      height: '300px',
                      backgroundColor: 'hsl(var(--neutral-100))',
                      borderRadius: '0.25rem',
                      overflow: 'hidden'
                    }}>
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        style={{ objectFit: 'cover' }}
                      />
                    </div>
                    <figcaption style={{
                      fontSize: '0.875rem',
                      color: 'hsl(var(--neutral-500))',
                      marginTop: '0.75rem',
                      fontStyle: 'italic'
                    }}>
                      {item.title} application
                    </figcaption>
                  </figure>
                )}
              </div>
            </article>
          ))}
        </div>

        {/* Footer link */}
        <div style={{
          marginTop: 'var(--section-spacing)',
          textAlign: 'center'
        }}>
          <a
            href="/markets"
            className="btn-simple"
          >
            Explore all markets
          </a>
        </div>
      </Container>
    </section>
  )
}