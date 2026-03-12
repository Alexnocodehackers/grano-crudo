import { Link, useLocation } from 'react-router-dom'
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

export default function Navbar() {
  const location = useLocation()
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <nav className="w-full bg-white border-b-[3px] border-black">
      {/* Desktop */}
      <div className="hidden md:flex items-center justify-between h-16 px-12">
        <Link to="/" className="font-display text-2xl font-black tracking-[2px] text-black no-underline">
          GRANO CRUDO
        </Link>
        <div className="flex items-center gap-9">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              to={link.href}
              className={`font-body text-xs tracking-[2px] text-black no-underline ${
                location.pathname === link.href ? 'font-extrabold' : 'font-bold'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>
        <div className="flex items-center gap-5">
          <Link
            to="#"
            className="flex items-center gap-2 bg-black text-white px-4 py-2 border-2 border-black no-underline"
          >
            <ShoppingCart size={18} />
            <span className="font-body text-[11px] font-bold tracking-[1px]">CARRITO (0)</span>
          </Link>
        </div>
      </div>

      {/* Mobile */}
      <div className="flex md:hidden items-center justify-between h-14 px-5">
        <button onClick={() => setMobileOpen(!mobileOpen)} className="bg-transparent border-none cursor-pointer">
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
        <Link to="/" className="font-display text-lg font-black tracking-[2px] text-black no-underline">
          GRANO CRUDO
        </Link>
        <Link
          to="#"
          className="flex items-center gap-1.5 bg-black text-white px-3.5 py-2 border-2 border-black no-underline"
        >
          <ShoppingCart size={14} className="text-white" />
          <span className="font-body text-[10px] font-bold tracking-[1px]">0</span>
        </Link>
      </div>

      {/* Mobile menu */}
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
  )
}
