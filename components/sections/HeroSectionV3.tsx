import { Container } from "@/components/layout/Container"

export default function HeroSectionV3() {
  return (
    <section className="section-padding" style={{
      paddingTop: 'calc(5rem + var(--section-spacing))',  // Account for fixed header
      paddingBottom: 'var(--section-spacing)',
      backgroundColor: 'hsl(var(--neutral-50))'
    }}>
      <Container>
        <div className="max-w-5xl">
          {/* Main Content */}
          <div className="mb-12">
            <h1 style={{
              fontSize: '3.5rem',
              fontWeight: '400',
              lineHeight: '1.1',
              letterSpacing: '-0.02em',
              marginBottom: '2rem',
              color: 'hsl(var(--neutral-800))'
            }}>
              Precision mixing at scale
            </h1>

            <div style={{
              fontSize: '1.25rem',
              lineHeight: '1.65',
              marginBottom: '3rem',
              maxWidth: '45rem'
            }}>
              <p style={{ marginBottom: '1.5rem' }}>
                Peak Emulsions develops machines for emulsion manufacturing.
                Enabling consistent, stable, and energy-efficient production
                of advanced formulations across industries requiring precise
                droplet control.
              </p>

              <p>
                Our microfluidic technology delivers uniform droplet sizes
                from 1-100μm with throughput capabilities up to 500 L/h.
              </p>
            </div>

            {/* Simple navigation */}
            <div className="grid-2col" style={{ maxWidth: '32rem', gap: '2rem' }}>
              <div>
                <h3 style={{
                  fontSize: '1rem',
                  fontWeight: '500',
                  marginBottom: '0.75rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                  color: 'hsl(var(--neutral-700))'
                }}>
                  Technology
                </h3>
                <a
                  href="/technology"
                  className="link-simple"
                  style={{ fontSize: '1.125rem' }}
                >
                  How our process works →
                </a>
              </div>

              <div>
                <h3 style={{
                  fontSize: '1rem',
                  fontWeight: '500',
                  marginBottom: '0.75rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                  color: 'hsl(var(--neutral-700))'
                }}>
                  Applications
                </h3>
                <a
                  href="/markets"
                  className="link-simple"
                  style={{ fontSize: '1.125rem' }}
                >
                  Industry applications →
                </a>
              </div>
            </div>
          </div>

          {/* Technical Specifications */}
          <div className="section-border">
            <h2 style={{
              fontSize: '1.125rem',
              fontWeight: '500',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              marginBottom: '2rem',
              color: 'hsl(var(--neutral-700))'
            }}>
              Specifications
            </h2>

            <div className="grid-3col">
              <div>
                <div style={{
                  fontSize: '1.5rem',
                  fontWeight: '500',
                  marginBottom: '0.5rem',
                  fontFamily: 'IBM Plex Mono, monospace',
                  color: 'hsl(var(--neutral-800))'
                }}>
                  1-100μm
                </div>
                <div style={{
                  fontSize: '0.9375rem',
                  color: 'hsl(var(--neutral-600))'
                }}>
                  Droplet size range
                </div>
              </div>

              <div>
                <div style={{
                  fontSize: '1.5rem',
                  fontWeight: '500',
                  marginBottom: '0.5rem',
                  fontFamily: 'IBM Plex Mono, monospace',
                  color: 'hsl(var(--neutral-800))'
                }}>
                  CV &lt; 5%
                </div>
                <div style={{
                  fontSize: '0.9375rem',
                  color: 'hsl(var(--neutral-600))'
                }}>
                  Monodispersity
                </div>
              </div>

              <div>
                <div style={{
                  fontSize: '1.5rem',
                  fontWeight: '500',
                  marginBottom: '0.5rem',
                  fontFamily: 'IBM Plex Mono, monospace',
                  color: 'hsl(var(--neutral-800))'
                }}>
                  500 L/h
                </div>
                <div style={{
                  fontSize: '0.9375rem',
                  color: 'hsl(var(--neutral-600))'
                }}>
                  Maximum throughput
                </div>
              </div>
            </div>

            <div style={{ marginTop: '2rem' }}>
              <a
                href="/contact"
                className="btn-simple"
              >
                Discuss your project
              </a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}