import { Link } from 'react-router-dom'
import { ShoppingCart, Menu, X } from 'lucide-react'
import { useState } from 'react'

const navLinks = [
  { label: 'HOME', href: '/' },
  { label: 'CAFÉ', href: '/cafe' },
  { label: 'TIENDA', href: '#' },
  { label: 'TALLERES', href: '#' },
  { label: 'NOSOTROS', href: '#' },
  { label: 'CONTACTO', href: '#' },
]

const cafeItems = [
  { name: 'Espresso', desc: 'Shot único, origen rotativo', price: '2,00€' },
  { name: 'Espresso Doble', desc: 'Doble shot para los valientes', price: '2,80€' },
  { name: 'Flat White', desc: 'Doble ristretto con leche texturizada', price: '3,50€' },
  { name: 'Latte', desc: 'Espresso con leche vaporizada suave', price: '3,50€' },
  { name: 'Cappuccino', desc: 'Espresso con espuma densa y cremosa', price: '3,20€' },
  { name: 'V60 / Pour Over', desc: 'Extracción manual, café filtrado de origen', price: '4,00€' },
  { name: 'AeroPress', desc: 'Café de inmersión, cuerpo limpio y dulce', price: '4,00€' },
  { name: 'Cold Brew', desc: 'Infusión en frío 18h, suave y refrescante', price: '4,50€' },
  { name: 'Batch Brew', desc: 'Café del día, preparado en lotes', price: '2,50€' },
]

const acompItems = [
  { name: 'Croissant artesano', price: '3,00€' },
  { name: 'Tostada con tomate', price: '4,50€' },
  { name: 'Banana bread', price: '3,50€' },
  { name: 'Cookie de chocolate', price: '2,50€' },
]

export default function Cafe() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Navbar - Cafe variant */}
      <nav className="w-full bg-white border-b-2 border-black">
        {/* Desktop */}
        <div className="hidden md:flex items-center justify-between px-6 py-4">
          <Link to="/" className="font-display text-[22px] font-black tracking-[1px] text-black no-underline">
            GRANO CRUDO
          </Link>
          <div className="flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.href}
                className="font-body text-[13px] font-bold tracking-[1.5px] text-black no-underline"
              >
                {link.label}
              </Link>
            ))}
          </div>
          <Link to="#" className="text-black no-underline">
            <ShoppingCart size={24} />
          </Link>
        </div>
        {/* Mobile */}
        <div className="flex md:hidden items-center justify-between h-14 px-5">
          <Link to="/" className="font-display text-lg font-black tracking-[1px] text-black no-underline">
            GRANO CRUDO
          </Link>
          <div className="flex items-center gap-4">
            <Link to="#" className="text-black no-underline">
              <ShoppingCart size={20} />
            </Link>
            <button onClick={() => setMobileOpen(!mobileOpen)} className="bg-transparent border-none cursor-pointer">
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
        {mobileOpen && (
          <div className="md:hidden flex flex-col bg-white border-t-2 border-black">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.href}
                onClick={() => setMobileOpen(false)}
                className="px-5 py-3 font-body text-xs tracking-[2px] font-bold text-black no-underline border-b border-gray-200"
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </nav>

      {/* Carta Header */}
      <section className="w-full bg-white px-5 py-8 md:px-12 md:py-12 border-b-2 border-black">
        <div className="flex flex-col gap-2.5 md:gap-3">
          <h1 className="font-display text-[64px] md:text-[96px] font-black leading-none">CARTA</h1>
          <p className="font-body text-sm md:text-base tracking-[0.5px]">
            Café de temporada. Origen rotativo. Sin atajos.
          </p>
        </div>
      </section>

      {/* Café en Barra */}
      <section className="w-full bg-white px-5 py-6 md:px-12 md:py-8">
        <h2 className="font-display text-2xl md:text-[32px] font-black tracking-[1px] leading-none">
          CAFÉ EN BARRA
        </h2>
        <div className="h-4 md:h-6" />

        {/* Table */}
        <div className="w-full border-2 border-black">
          {/* Header Row - Desktop */}
          <div className="hidden md:flex bg-black text-white border-b-2 border-black">
            <div className="flex-1 px-4 py-3">
              <span className="font-body text-[11px] font-bold tracking-[1.5px]">BEBIDA</span>
            </div>
            <div className="flex-1 px-4 py-3">
              <span className="font-body text-[11px] font-bold tracking-[1.5px]">DESCRIPCIÓN</span>
            </div>
            <div className="w-40 px-4 py-3 flex justify-end">
              <span className="font-body text-[11px] font-bold tracking-[1.5px]">PRECIO</span>
            </div>
          </div>
          {/* Header Row - Mobile */}
          <div className="flex md:hidden bg-black text-white border-b-2 border-black">
            <div className="flex-1 px-4 py-3">
              <span className="font-body text-[11px] font-bold tracking-[1.5px]">BEBIDA</span>
            </div>
            <div className="px-4 py-3 flex justify-end">
              <span className="font-body text-[11px] font-bold tracking-[1.5px]">PRECIO</span>
            </div>
          </div>

          {/* Rows */}
          {cafeItems.map((item, i) => (
            <div
              key={item.name}
              className={`flex border-b border-black last:border-b-0 ${
                i % 2 === 1 ? 'bg-bg-cream' : 'bg-white'
              }`}
            >
              {/* Desktop row */}
              <div className="hidden md:flex w-full">
                <div className="flex-1 px-4 py-3">
                  <span className="font-body text-[13px] font-bold">{item.name}</span>
                </div>
                <div className="flex-1 px-4 py-3">
                  <span className="font-body text-[13px]">{item.desc}</span>
                </div>
                <div className="w-40 px-4 py-3 flex justify-end">
                  <span className="font-mono text-[13px] font-bold">{item.price}</span>
                </div>
              </div>
              {/* Mobile row */}
              <div className="flex md:hidden w-full">
                <div className="flex-1 px-4 py-3">
                  <span className="font-body text-[13px] font-bold block">{item.name}</span>
                  <span className="font-body text-[11px] text-text-muted block mt-0.5">{item.desc}</span>
                </div>
                <div className="px-4 py-3 flex items-start justify-end">
                  <span className="font-mono text-[13px] font-bold">{item.price}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Milk Note */}
      <section className="w-full bg-accent-green px-5 py-3 md:px-12 md:py-4 border-y-2 border-black">
        <span className="font-display text-[13px] md:text-lg font-black tracking-[0.3px] md:tracking-[0.5px]">
          Leche de avena, soja o almendra disponible (+0,50€)
        </span>
      </section>

      {/* Acompañamientos */}
      <section className="w-full bg-white px-5 py-6 md:px-12 md:py-8">
        <h2 className="font-display text-2xl md:text-[32px] font-black tracking-[1px] leading-none">
          ACOMPAÑAMIENTOS
        </h2>
        <div className="h-4 md:h-6" />

        <div className="w-full border-2 border-black">
          {/* Header */}
          <div className="flex bg-black text-white border-b-2 border-black">
            <div className="flex-1 px-4 py-3">
              <span className="font-body text-[11px] font-bold tracking-[1.5px]">ARTÍCULO</span>
            </div>
            <div className="w-40 px-4 py-3 flex justify-end">
              <span className="font-body text-[11px] font-bold tracking-[1.5px]">PRECIO</span>
            </div>
          </div>

          {/* Rows */}
          {acompItems.map((item, i) => (
            <div
              key={item.name}
              className={`flex border-b border-black last:border-b-0 ${
                i % 2 === 1 ? 'bg-bg-cream' : 'bg-white'
              }`}
            >
              <div className="flex-1 px-4 py-3">
                <span className="font-body text-[13px] font-bold">{item.name}</span>
              </div>
              <div className="w-40 px-4 py-3 flex justify-end">
                <span className="font-mono text-[13px] font-bold">{item.price}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Transparency Note */}
      <section className="w-full bg-white px-5 py-5 md:px-12 md:py-6 border-y-2 border-black">
        <p className="font-body text-xs md:text-sm italic leading-[1.5] text-text-primary">
          Trabajamos con cafés de temporada. Los orígenes rotan. Pregunta al barista por el café del día.
        </p>
      </section>

      {/* Footer - Cafe variant */}
      <footer className="w-full bg-black text-white">
        {/* Desktop */}
        <div className="hidden md:flex justify-between px-12 py-8">
          <div className="flex flex-col gap-2">
            <span className="font-display text-[22px] font-black tracking-[1px]">GRANO CRUDO</span>
            <span className="font-mono text-[11px] leading-[1.6] whitespace-pre-line">
              {'Café de especialidad\nValencia, España'}
            </span>
          </div>
          <div className="flex flex-col gap-2">
            <span className="font-mono text-[11px] leading-[1.6] whitespace-pre-line">
              {'Calle de la Paz 42\nValencia 46003'}
            </span>
            <span className="font-mono text-[11px] leading-[1.6] whitespace-pre-line">
              {'L-V 8:00-20:00\nS-D 9:00-18:00'}
            </span>
          </div>
          <div className="flex flex-col gap-2 items-end">
            <span className="font-mono text-[11px]">@granocrudo</span>
            <span className="font-mono text-[11px]">hola@granocrudo.es</span>
            <span className="font-mono text-[11px] font-bold tracking-[0.5px]">© 2026 GRANO CRUDO</span>
          </div>
        </div>

        {/* Mobile */}
        <div className="flex md:hidden flex-col gap-5 px-5 py-6">
          <div className="flex flex-col gap-1.5">
            <span className="font-display text-lg font-black tracking-[1px]">GRANO CRUDO</span>
            <span className="font-mono text-[11px] text-text-muted leading-[1.6]">
              Café de especialidad — Valencia
            </span>
          </div>
          <div className="h-px bg-[#333]" />
          <div className="flex flex-col gap-1.5">
            <span className="font-body text-[10px] font-bold tracking-[2px] text-text-muted">DIRECCIÓN</span>
            <span className="font-mono text-[11px] leading-[1.6] whitespace-pre-line">
              {'Calle de la Paz 42\nValencia 46003'}
            </span>
          </div>
          <div className="flex flex-col gap-1.5">
            <span className="font-body text-[10px] font-bold tracking-[2px] text-text-muted">HORARIO</span>
            <span className="font-mono text-[11px] leading-[1.6] whitespace-pre-line">
              {'L-V 8:00-20:00\nS-D 9:00-18:00'}
            </span>
          </div>
          <div className="flex flex-col gap-1.5">
            <span className="font-body text-[10px] font-bold tracking-[2px] text-text-muted">CONTACTO</span>
            <span className="font-mono text-[11px] text-accent-green leading-[1.6] whitespace-pre-line">
              {'hola@granocrudo.es\n+34 961 234 567'}
            </span>
          </div>
          <div className="flex flex-col gap-1.5">
            <span className="font-body text-[10px] font-bold tracking-[2px] text-text-muted">REDES</span>
            <span className="font-mono text-[11px] text-accent-green">@granocrudo</span>
          </div>
          <div className="h-px bg-[#333]" />
          <span className="font-mono text-[9px] tracking-[1px] text-text-muted text-center">
            © 2026 GRANO CRUDO
          </span>
        </div>
      </footer>
    </div>
  )
}
