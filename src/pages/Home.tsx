import { Link } from 'react-router-dom'
import { Coffee, Package, GraduationCap } from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const shopCards = [
  {
    name: 'COLOMBIA — HUILA',
    origin: 'Finca El Paraíso · 1.750 msnm',
    notes: 'Notas: panela, ciruela, chocolate',
    price: '14,90 €',
    image: '/tsE4u.jpeg',
    bgCream: false,
  },
  {
    name: 'ETIOPÍA — YIRGACHEFFE',
    origin: 'Kochere · Lavado · 1.900 msnm',
    notes: 'Notas: jazmín, bergamota, limón',
    price: '16,50 €',
    image: '/6gMTv.jpeg',
    bgCream: true,
  },
  {
    name: 'BRASIL — CERRADO',
    origin: 'Minas Gerais · Natural · 1.100 msnm',
    notes: 'Notas: nuez, caramelo, cacao',
    price: '12,90 €',
    image: '/Q3Y66.jpeg',
    bgCream: false,
  },
  {
    name: 'GUATEMALA — ANTIGUA',
    origin: 'Finca La Soledad · Lavado · 1.600 msnm',
    notes: 'Notas: manzana verde, miel, canela',
    price: '15,90 €',
    image: '/2BKOg.jpeg',
    bgCream: true,
  },
]

const services = [
  {
    icon: Coffee,
    title: 'CAFETERÍA DE ESPECIALIDAD',
    desc: 'Espresso, filtrado y métodos manuales preparados al momento con granos de origen único.',
    bgCream: false,
  },
  {
    icon: Package,
    title: 'VENTA DE CAFÉ ONLINE',
    desc: 'Café recién tostado cada semana enviado directamente a tu puerta desde nuestro obrador.',
    bgCream: true,
  },
  {
    icon: GraduationCap,
    title: 'TALLERES DE BARISTA',
    desc: 'Aprende a preparar café como un profesional en sesiones prácticas con nuestros baristas.',
    bgCream: false,
  },
]

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero */}
      <section className="flex flex-col md:flex-row w-full border-b-2 border-black md:h-[750px]">
        {/* Hero Left */}
        <div className="flex-1 bg-black flex flex-col pt-[32px] px-[20px] pb-[40px] md:px-[56px] md:py-[60px] md:h-full">
          {/* Tag — top */}
          <div className="inline-flex w-fit px-[14px] py-[6px] border-2 border-black bg-accent-green">
            <span className="font-body text-[10px] md:text-[11px] font-bold tracking-[1.5px] text-text-primary">
              DESDE 2019 — VALENCIA
            </span>
          </div>
          {/* Spacer — fixed 16px on mobile, flexible on desktop */}
          <div className="h-[16px] md:flex-1" />
          {/* Headline */}
          <h1 className="font-display text-[64px] md:text-[130px] font-black text-[#00ff00] leading-[0.92] whitespace-pre-line">
            {'CAFÉ.\nSIN\nFILTROS.'}
          </h1>
          {/* Subtext */}
          <p className="font-body text-[16px] md:text-[20px] text-[#BBBBBB] font-normal leading-[1.2] md:leading-[1.5]">
            Grano de especialidad. Tostado en Valencia. Sin atajos.
          </p>
          {/* Spacer before CTAs */}
          <div className="h-[24px] md:h-[32px]" />
          {/* CTA — vertical on mobile, horizontal on desktop */}
          <div className="flex flex-col gap-3 md:flex-row md:gap-0">
            <Link
              to="#"
              className="flex items-center justify-center bg-accent-green text-text-primary font-body text-[14px] md:text-[15px] leading-[1.2] font-bold tracking-[1.5px] px-[36px] py-[16px] md:py-[18px] border-2 border-black no-underline w-full md:w-auto"
            >
              COMPRAR CAFÉ
            </Link>
            <Link
              to="/cafe"
              className="flex items-center justify-center bg-transparent text-text-inverse font-body text-[14px] md:text-[15px] leading-[1.2] font-bold tracking-[1.5px] px-[36px] py-[16px] md:py-[18px] border-2 border-white no-underline w-full md:w-auto"
            >
              VER CARTA →
            </Link>
          </div>
        </div>
        {/* Hero Right — fixed 648px, image fill, hidden on mobile */}
        <div
          className="hidden md:block w-[648px] h-full shrink-0 bg-cover bg-center"
          style={{
            backgroundImage:
              'url(/Zypsm.jpeg)',
          }}
        />
      </section>

      {/* Shop Highlight */}
      <section className="w-full bg-white border-b-2 border-black">
        {/* Shop Header */}
        <div className="flex items-end justify-between px-5 py-6 md:px-12 md:py-10">
          <h2 className="font-display text-[40px] md:text-[64px] font-black leading-none">TIENDA</h2>
          <Link to="#" className="font-display text-sm md:text-base font-black tracking-[1px] leading-none text-black no-underline">
            VER TODA LA TIENDA →
          </Link>
        </div>

        {/* Card Grid */}
        <div className="flex flex-col md:flex-row w-full">
          {shopCards.map((card, i) => (
            <div
              key={card.name}
              className={`flex-1 flex flex-col ${card.bgCream ? 'bg-bg-cream' : 'bg-white'} ${
                i < shopCards.length - 1 ? 'md:border-r-2 border-black' : ''
              } border-b-2 md:border-b-0 border-black`}
            >
              <div
                className="w-full h-[200px] md:h-[280px] bg-cover bg-center"
                style={{ backgroundImage: `url(${card.image})` }}
              />
              <div className="h-0.5 bg-black w-full" />
              <div className="flex flex-col gap-2 p-5">
                <span className="font-display text-xl font-black leading-none">{card.name}</span>
                <span className="font-body text-xs text-text-muted">{card.origin}</span>
                <span className="font-body text-[13px] italic leading-[1.5]">{card.notes}</span>
                <span className="font-mono text-[22px] font-bold">{card.price}</span>
                <button className="w-full flex items-center justify-center bg-black text-white font-body text-[13px] font-bold tracking-[1.5px] px-6 py-3.5 border-2 border-black cursor-pointer mt-1">
                  COMPRAR
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Shipping Bar */}
        <div className="w-full bg-accent-green flex items-center justify-center px-5 py-4 md:px-12 md:py-5 border-t-2 border-black">
          <span className="font-display text-base md:text-[22px] font-black tracking-[1px] text-center">
            ENVÍO GRATIS A PARTIR DE 30€
          </span>
        </div>
      </section>

      {/* Services */}
      <section className="w-full flex flex-col md:flex-row">
        {services.map((svc) => (
          <div
            key={svc.title}
            className={`flex-1 flex flex-col gap-3 py-6 px-5 md:gap-4 md:p-8 border-2 border-black ${
              svc.bgCream ? 'bg-bg-cream' : 'bg-white'
            }`}
          >
            <svc.icon size={28} className="text-text-primary md:w-8 md:h-8" />
            <h3 className="font-display text-[20px] md:text-[22px] font-black leading-none">{svc.title}</h3>
            <p className="font-body text-[13px] md:text-sm leading-[1.5]">{svc.desc}</p>
            <span className="font-display text-[12px] md:text-[13px] font-black text-accent-green leading-none cursor-pointer">
              SABER MÁS →
            </span>
          </div>
        ))}
      </section>

      {/* Workshop Banner */}
      <section className="w-full bg-black flex flex-col items-center gap-4 px-5 py-8 md:flex-row md:justify-between md:px-8 md:py-6 border-y-2 border-black">
        <div className="flex flex-col items-center gap-4 md:flex-row md:gap-6">
          <div className="inline-flex px-3 py-1.5 border-[1.5px] border-accent-green">
            <span className="font-body text-[11px] font-bold tracking-[0.5px] leading-none text-accent-green">
              PRÓXIMO TALLER
            </span>
          </div>
          <span className="font-display text-[22px] md:text-[28px] font-black text-white leading-none text-center md:text-left">
            INTRODUCCIÓN AL CAFÉ DE ESPECIALIDAD
          </span>
          <span className="font-mono text-[13px] md:text-sm text-accent-green tracking-[1.5px] leading-none">
            22 MARZO 2026
          </span>
        </div>
        <Link
          to="#"
          className="flex items-center bg-accent-green text-text-primary font-display text-base font-black leading-none px-7 py-3.5 border-2 border-black no-underline"
        >
          RESERVAR PLAZA
        </Link>
      </section>

      {/* Manifesto */}
      <section className="w-full flex flex-col md:flex-row border-y-2 border-black">
        {/* Mobile manifesto image — above text on mobile */}
        <div
          className="md:hidden w-full h-[250px] bg-cover bg-center"
          style={{
            backgroundImage:
              'url(/BGbi5.jpeg)',
          }}
        />
        <div className="flex-1 flex flex-col gap-5 py-8 px-5 md:gap-6 md:px-12 md:py-20 bg-white md:w-[850px] md:shrink-0">
          <div className="inline-flex w-fit px-3 py-1.5 border-[1.5px] border-accent-green">
            <span className="font-body text-[10px] md:text-[11px] font-bold tracking-[0.5px] leading-none text-accent-green">
              NUESTRA FILOSOFÍA
            </span>
          </div>
          <h2 className="font-display text-[36px] md:text-[72px] font-black leading-[0.95]">
            NO HACEMOS CAFÉ BONITO. HACEMOS CAFÉ HONESTO.
          </h2>
          <p className="font-body text-sm md:text-base leading-[1.5]">
            Cada grano tiene historia. Lo tostamos con respeto, lo servimos con intención. Sin trucos, sin siropes,
            sin atajos. Solo café que habla por sí mismo.
          </p>
          <span className="font-display text-sm md:text-base font-black leading-none cursor-pointer">CONÓCENOS →</span>
        </div>
        <div
          className="hidden md:block flex-1 min-h-[400px] bg-cover bg-center border-l-2 border-black"
          style={{
            backgroundImage:
              'url(/BGbi5.jpeg)',
          }}
        />
      </section>

      <Footer />
    </div>
  )
}
