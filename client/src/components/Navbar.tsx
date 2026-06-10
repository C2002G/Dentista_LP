/*
 * DESIGN: Organic Modernism — Navbar
 * Fundo transparente que transiciona para branco/creme ao scroll
 * Logo: ícone de dente + nome da clínica em Cormorant Garamond
 * Links: Nunito Sans, peso 600, hover com sublinhado verde-menta
 */

import { useState, useEffect } from "react";
import { Menu, X, Phone } from "lucide-react";

const navLinks = [
  { label: "Início", href: "#inicio" },
  { label: "Serviços", href: "#servicos" },
  { label: "Sobre", href: "#sobre" },
  { label: "Equipe", href: "#equipe" },
  { label: "Contato", href: "#contato" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-[#EDE8E0]"
          : "bg-transparent"
      }`}
    >
      <div className="container">
        <nav className="flex items-center justify-between h-18 py-4">
          {/* Logo */}
          <a
            href="#inicio"
            onClick={(e) => { e.preventDefault(); handleNavClick("#inicio"); }}
            className="flex items-center gap-3 group"
          >
            {/* Ícone dente SVG */}
            <div className="w-10 h-10 rounded-full bg-[#0B4F6C] flex items-center justify-center shadow-md group-hover:bg-[#1A7A9A] transition-colors duration-200">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2C9.5 2 7.5 3.5 6.5 5.5C5.5 3.5 3.5 2 2 4C0.5 6 1.5 9 3 11C4 12.5 4.5 14 4.5 16C4.5 18 5 22 7 22C8.5 22 9 20 9.5 18C10 16 10.5 15 12 15C13.5 15 14 16 14.5 18C15 20 15.5 22 17 22C19 22 19.5 18 19.5 16C19.5 14 20 12.5 21 11C22.5 9 23.5 6 22 4C20.5 2 18.5 3.5 17.5 5.5C16.5 3.5 14.5 2 12 2Z" fill="white" stroke="white" strokeWidth="0.5" strokeLinejoin="round"/>
              </svg>
            </div>
            <div className="flex flex-col leading-tight">
              {/* [PERSONALIZAR] Nome da clínica */}
              <span
                className={`font-serif text-xl font-semibold tracking-tight transition-colors duration-300 ${
                  scrolled ? "text-[#0B4F6C]" : "text-white"
                }`}
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                Clínica Sorriso
              </span>
              <span
                className={`text-xs font-light tracking-widest uppercase transition-colors duration-300 ${
                  scrolled ? "text-[#4ECDC4]" : "text-[#4ECDC4]"
                }`}
                style={{ fontFamily: "'Nunito Sans', sans-serif" }}
              >
                Odontologia
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                className={`text-sm font-semibold tracking-wide relative group transition-colors duration-200 ${
                  scrolled ? "text-[#1E2A32] hover:text-[#0B4F6C]" : "text-white/90 hover:text-white"
                }`}
                style={{ fontFamily: "'Nunito Sans', sans-serif" }}
              >
                {link.label}
                <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-[#4ECDC4] group-hover:w-full transition-all duration-300 rounded-full" />
              </a>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="tel:+5511999999999"
              className={`flex items-center gap-2 text-sm font-semibold transition-colors duration-200 ${
                scrolled ? "text-[#0B4F6C]" : "text-white/90 hover:text-white"
              }`}
              style={{ fontFamily: "'Nunito Sans', sans-serif" }}
            >
              <Phone size={15} />
              {/* [PERSONALIZAR] Telefone */}
              (11) 9 9999-9999
            </a>
            <a
              href="#contato"
              onClick={(e) => { e.preventDefault(); handleNavClick("#contato"); }}
              className="btn-press px-5 py-2.5 rounded-full bg-[#4ECDC4] text-[#0B4F6C] text-sm font-bold hover:bg-[#3DBDB4] transition-all duration-200 shadow-md hover:shadow-lg"
              style={{ fontFamily: "'Nunito Sans', sans-serif" }}
            >
              Agendar Consulta
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`md:hidden p-2 rounded-lg transition-colors duration-200 ${
              scrolled ? "text-[#0B4F6C]" : "text-white"
            }`}
            aria-label="Menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          mobileOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        } bg-white border-t border-[#EDE8E0]`}
      >
        <div className="container py-4 flex flex-col gap-1">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
              className="py-3 px-2 text-[#1E2A32] font-semibold text-base border-b border-[#EDE8E0] last:border-0 hover:text-[#0B4F6C] transition-colors"
              style={{ fontFamily: "'Nunito Sans', sans-serif" }}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contato"
            onClick={(e) => { e.preventDefault(); handleNavClick("#contato"); }}
            className="mt-3 btn-press px-5 py-3 rounded-full bg-[#0B4F6C] text-white text-sm font-bold text-center hover:bg-[#1A7A9A] transition-all duration-200"
            style={{ fontFamily: "'Nunito Sans', sans-serif" }}
          >
            Agendar Consulta
          </a>
        </div>
      </div>
    </header>
  );
}
