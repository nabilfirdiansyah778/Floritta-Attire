import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, MessageCircle, Sparkles } from 'lucide-react';
import { BUSINESS_INFO } from '../data/products';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  const navLinks = [
    { name: 'Beranda', path: '/' },
    { name: 'Katalog', path: '/koleksi' },
    { name: 'Rules & S&K', path: '/snk' },
    { name: 'Testimoni', path: '/testimoni' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#FFF8FA]/90 backdrop-blur-xl border-b border-[#F4D6E1]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5 sm:gap-3 group min-w-0">
          <div className="relative shrink-0">
            <img
              src="/logo.webp"
              alt="Florita Attire Logo"
              onError={(e) => { e.currentTarget.style.display = 'none'; }}
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-full object-cover border-2 border-[#D46A92] shadow-sm group-hover:scale-105 transition"
            />
            <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-[#D46A92] rounded-full border-2 border-white flex items-center justify-center">
              <Sparkles size={8} className="text-white" />
            </span>
          </div>
          <div className="truncate">
            <span className="block font-serif text-lg sm:text-xl font-bold tracking-wide text-[#3A1E2B] leading-none">
              {BUSINESS_INFO.brandUpper}
            </span>
            <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.2em] text-[#C2547E] font-semibold">
              Timeless Kebaya Rental
            </span>
          </div>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-7 lg:gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-sm font-semibold tracking-wide transition relative py-1 ${
                pathname === link.path
                  ? 'text-[#C2547E] after:content-[""] after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-[#D46A92] after:rounded-full'
                  : 'text-[#6D4758] hover:text-[#C2547E]'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <a
            href={`https://wa.me/${BUSINESS_INFO.waNumber}?text=Halo%20Admin%20Florita%20Attire,%20saya%20ingin%20tanya%20ketersediaan%20kebaya`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-[#C2547E] to-[#9E355E] hover:from-[#3A1E2B] hover:to-[#3A1E2B] text-white text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded-full transition-all shadow-md shadow-[#C2547E]/25"
          >
            <MessageCircle size={15} /> Hubungi Admin
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden p-2 rounded-xl bg-white border border-[#F4D6E1] text-[#3A1E2B] shadow-sm active:scale-95 transition"
          aria-label="Toggle Menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div className="md:hidden bg-[#FFF8FA] border-b border-[#F4D6E1] px-4 py-4 space-y-2 shadow-xl">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setOpen(false)}
              className={`block py-3 px-4 rounded-xl text-sm font-bold transition ${
                pathname === link.path
                  ? 'bg-[#FCE8F0] text-[#9E355E]'
                  : 'text-[#6D4758] hover:bg-white'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <a
            href={`https://wa.me/${BUSINESS_INFO.waNumber}?text=Halo%20Admin%20Florita%20Attire,%20saya%20ingin%20tanya%20ketersediaan%20kebaya`}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-2 w-full bg-gradient-to-r from-[#C2547E] to-[#9E355E] text-white py-3.5 rounded-xl text-sm font-bold shadow-md mt-2"
          >
            <MessageCircle size={16} /> Chat WhatsApp Admin
          </a>
        </div>
      )}
    </nav>
  );
}