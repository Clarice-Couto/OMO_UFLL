import type React from 'react'
import unileverWhite from '@/imports/unilever-transparent-white.png'

type SocialLink = { icon: (props: { size?: number }) => React.JSX.Element; href: string; label: string }

function InstagramIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

function FacebookIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M13.5 21v-7.2h2.4l.4-2.8h-2.8V9.2c0-.8.2-1.3 1.4-1.3h1.5V5.4c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.1v2.6H7.5v2.8H10V21h3.5z" />
    </svg>
  )
}

function YoutubeIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="2.5" y="6" width="19" height="12" rx="3.5" />
      <path d="M11 9.7v4.6l4-2.3-4-2.3z" fill="currentColor" stroke="none" />
    </svg>
  )
}

function LinkedinIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <line x1="7.5" y1="10.5" x2="7.5" y2="16.5" />
      <circle cx="7.5" cy="7.2" r="0.9" fill="currentColor" stroke="none" />
      <path d="M11.5 16.5v-4.2c0-1.4.9-2.3 2.1-2.3 1.2 0 2 .8 2 2.3v4.2" />
      <line x1="11.5" y1="10.5" x2="11.5" y2="16.5" />
    </svg>
  )
}

const omoSocials: SocialLink[] = [
  { icon: InstagramIcon, href: 'https://www.instagram.com/omobrasil/', label: 'Instagram OMO' },
  { icon: FacebookIcon, href: 'https://www.facebook.com/OMOBrasil/', label: 'Facebook OMO' },
  { icon: YoutubeIcon, href: 'https://www.youtube.com/user/omobrasil', label: 'YouTube OMO' },
]

const unileverSocials: SocialLink[] = [
  { icon: InstagramIcon, href: 'https://www.instagram.com/unileverbrasil/', label: 'Instagram Unilever' },
  { icon: LinkedinIcon, href: 'https://www.linkedin.com/company/unilever/', label: 'LinkedIn Unilever' },
  { icon: FacebookIcon, href: 'https://www.facebook.com/UnileverBrasil/', label: 'Facebook Unilever' },
]

type FooterProps = {
  onProducts: () => void
  onRegulation: () => void
  onParticipate: () => void
  showCTA?: boolean
}

const cols = {
  Produto: ['Linha Pó Herança', 'Linha Líquido Herança', 'Coleção OMO Herança', 'Fragrâncias'],
  Campanha: ['Como Participar', 'Regulamento', 'Histórias', 'Sobre a Ação'],
  Empresa: ['Sobre a OMO', 'Unilever Brasil', 'Sustentabilidade', 'Contato'],
}

export default function Footer({ onProducts, onRegulation, onParticipate, showCTA = true }: FooterProps) {
  return (
    <footer style={{
      background: 'transparent',
    }}>
      {/* Spacer transition when CTA is hidden */}
      {!showCTA && (
        <div style={{
          height: '64px',
          background: 'linear-gradient(180deg, var(--omo-off-white) 0%, var(--omo-blue) 100%)',
        }} />
      )}

      {/* Pre-footer CTA band */}
      {showCTA && (
        <div style={{
          background: 'linear-gradient(180deg, var(--omo-white) 0%, var(--omo-blue) 100%)',
          padding: '80px 40px',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden',
        }}>
          <div style={{
            position: 'absolute', inset: 0,
            background: 'radial-gradient(ellipse at 70% 80%, rgba(229,35,32,0.08) 0%, transparent 60%)',
            pointerEvents: 'none',
          }} />
          <div style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'rgba(17,25,52,0.7)', marginBottom: '20px' }}>
            Não perca a oportunidade
          </div>
          <h2 style={{
            fontSize: 'clamp(26px, 4.5vw, 52px)',
            fontWeight: 900,
            letterSpacing: '-0.04em',
            color: 'var(--omo-blue)',
            lineHeight: 1.08,
            marginBottom: '20px',
            position: 'relative',
          }}>
            Participe agora e eternize
            <br />
            <span style={{ color: 'var(--omo-red)' }}>
              sua história de cuidado.
            </span>
          </h2>
          <p style={{ fontSize: '16px', color: 'rgba(17,25,52,0.8)', maxWidth: '460px', margin: '0 auto 36px', lineHeight: 1.6 }}>
            Válido até 31/12/2026. Participe registrando seu código e compartilhando sua história.
          </p>
          <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button className="btn-red" onClick={onParticipate} style={{ padding: '16px 36px', fontSize: '15px', cursor: 'pointer' }}>
              Participar Agora →
            </button>
            <button className="btn-white" onClick={onRegulation} style={{ padding: '16px 28px', fontSize: '14px', cursor: 'pointer' }}>
              Ver Regulamento
            </button>
          </div>
        </div>
      )}

      {/* Main footer body: navy blue */}
      <div style={{
        background: '#111934',
        padding: '64px 40px 40px',
      }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          {/* Top row */}
          <div style={{
            display: 'flex',
            gap: '48px',
            flexWrap: 'wrap',
            marginBottom: '56px',
          }}>
            {/* Brand col */}
            <div style={{ flex: '1 1 260px', minWidth: '220px' }}>
              {/* Logos */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '20px' }}>
                <div style={{
                  width: '52px', height: '52px',
                  flexShrink: 0,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                  <img
                    src={unileverWhite}
                    alt="Unilever"
                    style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                  />
                </div>
                <div>
                  <div style={{
                    fontSize: '26px',
                    fontWeight: 900,
                    letterSpacing: '-0.04em',
                    color: '#FFFFF0',
                    lineHeight: 1,
                    fontFamily: 'Inter, sans-serif',
                    marginBottom: '2px',
                  }}>
                    OMO
                  </div>
                  <div style={{ fontSize: '9px', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(255,255,240,0.35)' }}>
                    Uma marca Unilever
                  </div>
                </div>
              </div>
              <p style={{
                fontSize: '13px',
                color: 'rgba(255,255,240,0.4)',
                lineHeight: 1.75,
                maxWidth: '280px',
                letterSpacing: '-0.01em',
                marginBottom: '24px',
              }}>
                Mais de 70 anos cuidando do que importa. OMO Herança, uma homenagem às memórias de cuidado que nos formam.
              </p>

              {/* Social media: OMO */}
              <div style={{ marginBottom: '18px' }}>
                <div style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.13em', textTransform: 'uppercase', color: 'rgba(255,255,240,0.35)', marginBottom: '10px' }}>
                  Siga a OMO
                </div>
                <div style={{ display: 'flex', gap: '10px' }}>
                  {omoSocials.map(({ icon: Icon, href, label }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      style={{
                        width: '34px', height: '34px',
                        borderRadius: '50%',
                        background: 'rgba(255,255,240,0.08)',
                        border: '1px solid rgba(255,255,240,0.12)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        color: 'rgba(255,255,240,0.7)',
                        transition: 'all 0.2s ease',
                      }}
                      onMouseEnter={e => { e.currentTarget.style.background = '#E52320'; e.currentTarget.style.color = '#FFFFF0'; e.currentTarget.style.borderColor = '#E52320' }}
                      onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,240,0.08)'; e.currentTarget.style.color = 'rgba(255,255,240,0.7)'; e.currentTarget.style.borderColor = 'rgba(255,255,240,0.12)' }}
                    >
                      <Icon size={16} />
                    </a>
                  ))}
                </div>
              </div>

              {/* Social media: Unilever */}
              <div>
                <div style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.13em', textTransform: 'uppercase', color: 'rgba(255,255,240,0.35)', marginBottom: '10px' }}>
                  Siga a Unilever
                </div>
                <div style={{ display: 'flex', gap: '10px' }}>
                  {unileverSocials.map(({ icon: Icon, href, label }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      style={{
                        width: '34px', height: '34px',
                        borderRadius: '50%',
                        background: 'rgba(255,255,240,0.08)',
                        border: '1px solid rgba(255,255,240,0.12)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        color: 'rgba(255,255,240,0.7)',
                        transition: 'all 0.2s ease',
                      }}
                      onMouseEnter={e => { e.currentTarget.style.background = '#FFFFF0'; e.currentTarget.style.color = '#111934'; e.currentTarget.style.borderColor = '#FFFFF0' }}
                      onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,240,0.08)'; e.currentTarget.style.color = 'rgba(255,255,240,0.7)'; e.currentTarget.style.borderColor = 'rgba(255,255,240,0.12)' }}
                    >
                      <Icon size={16} />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Link cols */}
            {Object.entries(cols).map(([section, items]) => (
              <div key={section} style={{ flex: '1 1 140px', minWidth: '120px' }}>
                <div style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.13em', textTransform: 'uppercase', color: 'rgba(255,255,240,0.35)', marginBottom: '20px' }}>
                  {section}
                </div>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {items.map(item => (
                    <li key={item}>
                      <a
                        href="#"
                        onClick={e => {
                          e.preventDefault()
                          if (item === 'Regulamento') onRegulation()
                          else if (item === 'Como Participar') onParticipate()
                          else if (item.includes('Herança') || item.includes('Fragrâncias') || item.includes('Coleção') || item.includes('Colecionável')) onProducts()
                          else if (item === 'Sobre a OMO') window.open('https://www.omo.com.br', '_blank')
                          else if (item === 'Unilever Brasil') window.open('https://www.unilever.com.br', '_blank')
                          else if (item === 'Contato') window.open('https://www.unilever.com.br/contact/', '_blank')
                        }}
                        style={{
                          fontSize: '13px',
                          color: 'rgba(255,255,240,0.5)',
                          textDecoration: 'none',
                          letterSpacing: '-0.01em',
                          transition: 'color 0.2s ease',
                        }}
                        onMouseEnter={e => { e.currentTarget.style.color = '#FFFFF0' }}
                        onMouseLeave={e => { e.currentTarget.style.color = 'rgba(255,255,240,0.5)' }}
                      >
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Divider */}
          <div style={{ height: '1px', background: 'rgba(255,255,240,0.07)', marginBottom: '28px' }} />

          {/* Bottom bar */}
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '16px',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <img
                src={unileverWhite}
                alt="Unilever"
                style={{ width: '24px', height: '24px', objectFit: 'contain', opacity: 0.35 }}
              />
              <span style={{ fontSize: '11px', color: 'rgba(255,255,240,0.3)', letterSpacing: '-0.01em' }}>
                © 2026 Unilever Brasil Ltda. OMO® é marca registrada. Todos os direitos reservados.
              </span>
            </div>
            <div style={{ display: 'flex', gap: '20px' }}>
              {['Privacidade', 'Termos', 'Cookies', 'LGPD'].map(item => (
                <a
                  key={item}
                  href="#"
                  style={{ fontSize: '11px', color: 'rgba(255,255,240,0.3)', textDecoration: 'none', transition: 'color 0.2s ease' }}
                  onMouseEnter={e => { e.currentTarget.style.color = '#FFFFF0' }}
                  onMouseLeave={e => { e.currentTarget.style.color = 'rgba(255,255,240,0.3)' }}
                >
                  {item}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
