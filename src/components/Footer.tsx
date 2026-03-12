import { Instagram } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="w-full bg-black text-white">
      {/* Desktop Footer Top */}
      <div className="hidden md:flex w-full">
        <div className="flex-1 flex items-center gap-4 px-12 py-8 border-t-[3px] border-r-2 border-b-2 border-[#333]">
          <span className="font-display text-[32px] font-black tracking-[2px]">GRANO CRUDO</span>
          <div className="w-2 h-2 bg-accent-green" />
          <span className="font-body text-[11px] font-bold tracking-[2px] text-text-muted">
            CAFÉ DE ESPECIALIDAD — VALENCIA
          </span>
        </div>
        <div className="flex items-center justify-end gap-6 px-12 py-8 border-t-[3px] border-b-2 border-[#333] flex-1">
          <a
            href="https://instagram.com/granocrudo"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-accent-green text-black px-5 py-2.5 border-2 border-black no-underline"
          >
            <Instagram size={16} className="text-black" />
            <span className="font-body text-[11px] font-extrabold tracking-[1px]">@GRANOCRUDO</span>
          </a>
        </div>
      </div>

      {/* Desktop Footer Bottom */}
      <div className="hidden md:flex w-full">
        {[
          {
            label: 'DIRECCIÓN',
            value: 'Calle de la Paz 42\nValencia, 46003\nEspaña',
          },
          {
            label: 'HORARIO',
            value: 'L-V  08:00—20:00\nS-D  09:00—18:00',
          },
          {
            label: 'CONTACTO',
            value: 'hola@granocrudo.es\n+34 961 234 567',
            green: true,
          },
          {
            label: 'NAVEGACIÓN',
            value: 'Home / Café / Tienda\nTalleres / Nosotros\nContacto',
          },
        ].map((col, i) => (
          <div
            key={col.label}
            className={`flex-1 flex flex-col gap-3 px-12 py-6 ${
              i < 3 ? 'border-r-2 border-[#333]' : ''
            }`}
          >
            <span className="font-body text-[10px] font-bold tracking-[2px] text-text-muted">
              {col.label}
            </span>
            <span
              className={`font-mono text-[13px] leading-[1.6] whitespace-pre-line ${
                col.green ? 'text-accent-green' : 'text-white'
              }`}
            >
              {col.value}
            </span>
          </div>
        ))}
      </div>

      {/* Desktop Copyright */}
      <div className="hidden md:flex items-center justify-between px-12 py-4 border-t border-[#333]">
        <span className="font-mono text-[10px] tracking-[1px] text-text-muted">
          © 2026 GRANO CRUDO. TODOS LOS DERECHOS RESERVADOS.
        </span>
        <span className="font-mono text-[10px] tracking-[1px] text-text-muted">
          HECHO CON GRANO EN VALENCIA
        </span>
      </div>

      {/* Mobile Footer */}
      <div className="flex md:hidden flex-col gap-5 px-5 py-6">
        <div className="flex flex-col gap-3 border-b border-[#333] pb-5">
          <span className="font-display text-lg font-black tracking-[2px]">GRANO CRUDO</span>
          <span className="font-mono text-[11px] text-text-muted leading-[1.6]">
            Café de especialidad{'\n'}Valencia, España
          </span>
          <a
            href="https://instagram.com/granocrudo"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-accent-green text-black px-4 py-2 border-2 border-black no-underline w-fit mt-1"
          >
            <Instagram size={14} className="text-black" />
            <span className="font-body text-[10px] font-extrabold tracking-[1px]">@GRANOCRUDO</span>
          </a>
        </div>

        {[
          { label: 'DIRECCIÓN', value: 'Calle de la Paz 42\nValencia, 46003' },
          { label: 'HORARIO', value: 'L-V 08:00—20:00\nS-D 09:00—18:00' },
          { label: 'CONTACTO', value: 'hola@granocrudo.es\n+34 961 234 567', green: true },
          { label: 'REDES', value: '@granocrudo', green: true },
        ].map((col) => (
          <div key={col.label} className="flex flex-col gap-1.5">
            <span className="font-body text-[10px] font-bold tracking-[2px] text-text-muted">
              {col.label}
            </span>
            <span
              className={`font-mono text-[11px] leading-[1.6] whitespace-pre-line ${
                col.green ? 'text-accent-green' : 'text-white'
              }`}
            >
              {col.value}
            </span>
          </div>
        ))}

        <div className="border-t border-[#333] pt-4 flex flex-col items-center gap-1">
          <span className="font-mono text-[9px] tracking-[1px] text-text-muted">
            © 2026 GRANO CRUDO
          </span>
        </div>
      </div>
    </footer>
  )
}
