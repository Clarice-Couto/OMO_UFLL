import { useState } from 'react'
import heroTablePhoto from '@/imports/nova-linha/pacotes-trio-mesa.png'
import manhaDeSolPo from '@/imports/nova-linha/manha-de-sol-po.png'
import pausaSerenaPo from '@/imports/nova-linha/pausa-serena-po.png'
import abracoMacioPo from '@/imports/nova-linha/abraco-macio-po.png'
import manhaDeSolLiquido from '@/imports/nova-linha/manha-de-sol-liquido.png'
import pausaSerenaLiquido from '@/imports/nova-linha/pausa-serena-liquido.png'
import abracoMacioLiquido from '@/imports/nova-linha/abraco-macio-liquido.png'

type ProductsPageProps = {
  onBack?: () => void
  onParticipate: () => void
}

type Product = {
  key: string
  title: string
  vibe: string
  notes: string[]
  description: string
  badgeColor: string
  swatch: string
  poImage: string
  liquidoImage: string
}

const productsData: Product[] = [
  {
    key: 'manha-de-sol',
    title: 'Manhã de Sol',
    vibe: 'Vibe de sol entrando pela janela',
    notes: ['Flor de laranjeira', 'Limão siciliano', 'Musk branco'],
    description: 'Uma explosão cítrica que desperta os sentidos, com o frescor da laranjeira e o brilho do limão siciliano, suavizados por um fundo aveludado de musk branco.',
    badgeColor: '#E5A020',
    swatch: '#F5D06B',
    poImage: manhaDeSolPo,
    liquidoImage: manhaDeSolLiquido,
  },
  {
    key: 'pausa-serena',
    title: 'Pausa Serena',
    vibe: 'Vibe de uma tarde calma de descanso',
    notes: ['Chá branco', 'Camomila', 'Baunilha branca'],
    description: 'Uma fragrância tranquilizante que traz a leveza do chá branco e o aconchego da camomila, finalizada com o doce abraço da baunilha branca.',
    badgeColor: '#8FA876',
    swatch: '#EFE7C9',
    poImage: pausaSerenaPo,
    liquidoImage: pausaSerenaLiquido,
  },
  {
    key: 'abraco-macio',
    title: 'Abraço Macio',
    vibe: 'Textura macia que reconforta a pele',
    notes: ['Coco', 'Amêndoas', 'Flor de algodão'],
    description: 'Um cheirinho envolvente de coco e amêndoas, equilibrado pela suavidade da flor de algodão, para roupas com toque macio e perfume que abraça.',
    badgeColor: '#B08968',
    swatch: '#E8D2B0',
    poImage: abracoMacioPo,
    liquidoImage: abracoMacioLiquido,
  },
]

export default function ProductsPage({ onParticipate }: ProductsPageProps) {
  const [activeFormat, setActiveFormat] = useState<Record<string, 'po' | 'liquido'>>({})

  const formatFor = (key: string) => activeFormat[key] ?? 'po'

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(180deg, var(--omo-white) 0%, var(--omo-off-white) 100%)',
      paddingTop: '0px',
    }}>
      {/* Hero bar */}
      <div style={{
        background: 'linear-gradient(135deg, var(--omo-blue) 0%, rgba(17, 25, 52, 0.85) 100%)',
        padding: '120px 24px 60px',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          background: 'radial-gradient(ellipse at 30% 50%, rgba(229,35,32,0.15) 0%, transparent 60%)',
          pointerEvents: 'none',
        }} />

        <div className="hero-grid" style={{
          maxWidth: '1100px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '40px',
          alignItems: 'center',
          position: 'relative',
          zIndex: 2,
        }}>
          {/* Left: Text & CTA */}
          <div style={{ textAlign: 'left' }}>
            <div style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'rgba(255,255,240,0.6)', marginBottom: '16px' }}>
              Nova Linha OMO
            </div>
            <h1 style={{
              fontSize: 'clamp(32px, 4.5vw, 54px)',
              fontWeight: 900,
              letterSpacing: '-0.04em',
              color: 'var(--omo-white)',
              lineHeight: 1.1,
              marginBottom: '16px',
            }}>
              Inspirada{' '}
              <span style={{
                color: 'var(--omo-red)',
              }}>
                na Natureza
              </span>
            </h1>
            <p style={{ fontSize: '16px', color: 'rgba(255,255,240,0.75)', marginBottom: '32px', lineHeight: 1.65, maxWidth: '460px' }}>
              Três fragrâncias exclusivas, feitas com notas naturais, para um cuidado e um perfume que perduram em cada lavagem.
            </p>
            <button className="btn-red" onClick={onParticipate} style={{ padding: '15px 36px', fontSize: '14px', cursor: 'pointer' }}>
              Participar da Campanha →
            </button>
          </div>

          {/* Right: The combined photo */}
          <div style={{
            borderRadius: '24px',
            overflow: 'hidden',
            boxShadow: '0 24px 60px rgba(17,25,52,0.15)',
            border: '1.5px solid var(--omo-white)',
            position: 'relative',
          }}>
            <img
              src={heroTablePhoto}
              alt="Nova Linha OMO - Inspirada na Natureza"
              style={{ width: '100%', height: 'auto', display: 'block', maxHeight: '380px', objectFit: 'cover' }}
            />
            <div style={{
              position: 'absolute', bottom: 0, left: 0, right: 0,
              background: 'linear-gradient(0deg, rgba(17,25,52,0.85) 0%, transparent 100%)',
              padding: '16px 20px',
              color: 'var(--omo-white)',
              fontSize: '11px',
              fontWeight: 700,
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
            }}>
              Cuidado e Perfume que Perduram
            </div>
          </div>
        </div>
      </div>

      {/* Products side-by-side */}
      <div className="products-section" style={{
        maxWidth: '1100px',
        margin: '0 auto',
        padding: '80px 32px',
      }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '24px',
          marginBottom: '40px',
        }}>
          {productsData.map((p) => (
            <ProductCard
              key={p.key}
              product={p}
              format={formatFor(p.key)}
              onFormatChange={(f) => setActiveFormat(prev => ({ ...prev, [p.key]: f }))}
            />
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .hero-grid { grid-template-columns: 1fr !important; text-align: center !important; }
          .hero-grid > div { text-align: center !important; }
        }
        @media (max-width: 640px) {
          .products-section { padding: 48px 16px !important; }
        }
      `}</style>
    </div>
  )
}

function ProductCard({
  product,
  format,
  onFormatChange,
}: {
  product: Product
  format: 'po' | 'liquido'
  onFormatChange: (f: 'po' | 'liquido') => void
}) {
  const [hovered, setHovered] = useState(false)
  const image = format === 'po' ? product.poImage : product.liquidoImage

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered ? 'var(--omo-off-white)' : 'var(--omo-white)',
        border: `1.5px solid ${hovered ? 'var(--omo-red)' : 'var(--omo-blue)'}`,
        borderRadius: '24px',
        overflow: 'hidden',
        boxShadow: hovered ? '0 16px 60px rgba(17,25,52,0.12)' : '0 4px 24px rgba(17,25,52,0.04)',
        transition: 'all 0.4s cubic-bezier(0.4,0,0.2,1)',
        transform: hovered ? 'translateY(-4px)' : 'none',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Image area */}
      <div style={{
        background: `linear-gradient(135deg, ${product.swatch}55 0%, var(--omo-white) 100%)`,
        padding: format === 'po' ? '28px' : '0',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '240px',
        transition: 'background 0.4s ease',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {format === 'po' ? (
          <img
            src={image}
            alt={`OMO ${product.title} - Pó`}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              borderRadius: '14px',
              filter: 'drop-shadow(0 12px 28px rgba(17,25,52,0.1))',
              transform: hovered ? 'scale(1.04)' : 'none',
              transition: 'transform 0.4s cubic-bezier(0.4,0,0.2,1)',
            }}
          />
        ) : (
          <>
            {/* Blurred background layer for portrait liquid image */}
            <img
              src={image}
              alt=""
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                filter: 'blur(16px) brightness(0.95)',
                opacity: 0.45,
                transform: 'scale(1.15)',
                pointerEvents: 'none',
              }}
            />
            {/* Crisp centered bottle */}
            <img
              src={image}
              alt={`OMO ${product.title} - Líquido`}
              style={{
                position: 'relative',
                height: '90%',
                width: '52%',
                objectFit: 'cover',
                objectPosition: 'center 65%',
                borderRadius: '20px',
                filter: 'drop-shadow(0 10px 28px rgba(17,25,52,0.18))',
                transform: hovered ? 'scale(1.04)' : 'none',
                transition: 'transform 0.4s cubic-bezier(0.4,0,0.2,1)',
                zIndex: 2,
              }}
            />
          </>
        )}
      </div>

      {/* Content */}
      <div style={{ padding: '28px 28px 32px', display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'space-between' }}>
        <div>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '12px',
          }}>
            <div style={{
              display: 'inline-block',
              background: `${product.badgeColor}18`,
              border: `1px solid ${product.badgeColor}35`,
              borderRadius: '100px',
              padding: '4px 12px',
              fontSize: '10px',
              fontWeight: 700,
              color: product.badgeColor,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
            }}>
              Novo
            </div>
          </div>
          <h3 style={{ fontSize: '22px', fontWeight: 800, letterSpacing: '-0.03em', color: 'var(--omo-blue)', marginBottom: '4px' }}>
            OMO {product.title}
          </h3>
          <div style={{ fontSize: '12px', color: 'rgba(17,25,52,0.55)', marginBottom: '14px', fontWeight: 600, fontStyle: 'italic' }}>
            {product.vibe}
          </div>
          <p style={{ fontSize: '14px', color: 'rgba(17,25,52,0.7)', lineHeight: 1.7, marginBottom: '18px' }}>
            {product.description}
          </p>

          {/* Fragrance notes */}
          <div style={{ marginBottom: '20px' }}>
            <div style={{ fontSize: '11px', fontWeight: 650, color: 'rgba(17,25,52,0.5)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '10px' }}>
              Notas do Perfume
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {product.notes.map(note => (
                <span
                  key={note}
                  style={{
                    fontSize: '12px',
                    fontWeight: 650,
                    color: 'var(--omo-blue)',
                    background: `${product.swatch}55`,
                    border: `1px solid ${product.badgeColor}40`,
                    borderRadius: '100px',
                    padding: '5px 12px',
                  }}
                >
                  {note}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Format picker */}
        <div>
          <div style={{ fontSize: '11px', fontWeight: 650, color: 'rgba(17,25,52,0.5)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '10px' }}>
            Formato
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button
              onClick={() => onFormatChange('po')}
              style={{
                flex: 1,
                padding: '8px 12px',
                borderRadius: '100px',
                fontSize: '12.5px',
                fontWeight: 700,
                border: `1.5px solid ${format === 'po' ? 'var(--omo-blue)' : 'rgba(17,25,52,0.2)'}`,
                background: format === 'po' ? 'var(--omo-blue)' : 'transparent',
                color: format === 'po' ? 'var(--omo-white)' : 'var(--omo-blue)',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}
            >
              Sabão em Pó
            </button>
            <button
              onClick={() => onFormatChange('liquido')}
              style={{
                flex: 1,
                padding: '8px 12px',
                borderRadius: '100px',
                fontSize: '12.5px',
                fontWeight: 700,
                border: `1.5px solid ${format === 'liquido' ? 'var(--omo-blue)' : 'rgba(17,25,52,0.2)'}`,
                background: format === 'liquido' ? 'var(--omo-blue)' : 'transparent',
                color: format === 'liquido' ? 'var(--omo-white)' : 'var(--omo-blue)',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}
            >
              Líquido
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
