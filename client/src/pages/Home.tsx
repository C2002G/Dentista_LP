/*
 * DESIGN: Organic Modernism — Landing Page Odontológica
 * Seções: Hero | Stats | Serviços | Sobre | Equipe | Depoimentos | Contato | Footer
 * Cores: Azul-petróleo (#0B4F6C) + Creme (#F8F4EF) + Verde-menta (#4ECDC4)
 * Fontes: Cormorant Garamond (headings) + Nunito Sans (body)
 *
 * [PERSONALIZAR] Marcar todos os pontos de personalização por cliente
 */

import { useEffect, useRef, useState } from "react";
import Navbar from "@/components/Navbar";
import {
  Star,
  MapPin,
  Clock,
  Phone,
  Mail,
  Instagram,
  Facebook,
  ChevronRight,
  Shield,
  Award,
  Heart,
  Sparkles,
  Smile,
  Zap,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

// Fotos locais — os arquivos do CDN antigo não carregavam mais.
const IMG_HERO_BG = "/photos/consultation.jpg";
const IMG_HERO_DENTIST = "/photos/clinic.jpg";
const IMG_CLINIC = "/photos/hero-dentist.jpg";
const IMG_CONSULTATION = "/photos/smile.jpg";
const IMG_TEAM = "/photos/team.jpg";
const IMG_DRA = "/photos/dra-female.jpg";
const IMG_DR = "/photos/dr-male.jpg";
const IMG_DRA_2 = "/photos/cand-b.jpg";

// ─── Dados (personalizar por cliente) ────────────────────────────────────────
const SERVICES = [
  {
    icon: Smile,
    title: "Clareamento Dental",
    desc: "Técnicas avançadas para um sorriso até 8 tons mais branco, com resultado duradouro e seguro.",
    color: "#4ECDC4",
  },
  {
    icon: Sparkles,
    title: "Lentes de Contato",
    desc: "Facetas ultra-finas de porcelana que transformam a estética do sorriso com naturalidade.",
    color: "#0B4F6C",
  },
  {
    icon: Shield,
    title: "Implantes Dentários",
    desc: "Reposição de dentes perdidos com implantes de titânio de alta precisão e durabilidade.",
    color: "#4ECDC4",
  },
  {
    icon: Zap,
    title: "Ortodontia",
    desc: "Aparelhos convencionais e alinhadores invisíveis para um sorriso alinhado e harmonioso.",
    color: "#0B4F6C",
  },
  {
    icon: Heart,
    title: "Odontopediatria",
    desc: "Atendimento especializado para crianças, com ambiente acolhedor e técnicas gentis.",
    color: "#4ECDC4",
  },
  {
    icon: Award,
    title: "Próteses Dentárias",
    desc: "Próteses fixas e removíveis personalizadas para restaurar função e estética.",
    color: "#0B4F6C",
  },
];

const TEAM = [
  {
    name: "Dra. Aline",
    role: "Clínica Geral & Estética",
    cro: "CRO-SP 12345",
    img: IMG_DRA,
  },
  {
    name: "Dr. Roberto Santos",
    role: "Implantodontia",
    cro: "CRO-SP 23456",
    img: IMG_DR,
  },
  {
    name: "Dra. Adriana",
    role: "Ortodontia",
    cro: "CRO-SP 34567",
    img: IMG_DRA_2,
  },
];

const TESTIMONIALS = [
  {
    name: "Mariana Oliveira",
    text: "Fiz meu clareamento e fiquei encantada com o resultado! A equipe é super atenciosa e o ambiente é muito agradável. Recomendo demais!",
    stars: 5,
    procedure: "Clareamento Dental",
  },
  {
    name: "Carlos Eduardo",
    text: "Coloquei implante há 6 meses e estou muito satisfeito. Procedimento sem dor, recuperação rápida e resultado perfeito. Profissionais excelentes!",
    stars: 5,
    procedure: "Implante Dentário",
  },
  {
    name: "Fernanda Lima",
    text: "Minha filha tinha muito medo de dentista e aqui ela ficou completamente à vontade. O atendimento infantil é incrível. Obrigada!",
    stars: 5,
    procedure: "Odontopediatria",
  },
];

// ─── Componente principal ─────────────────────────────────────────────────────
export default function Home() {
  const heroRef = useRef<HTMLElement>(null);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    message: "",
  });
  const [formSent, setFormSent] = useState(false);

  // Profundidade no scroll: cada foto anda numa velocidade própria.
  // No celular a amplitude vem do CSS (--parallax-range), bem menor.
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const vh = window.innerHeight || 1;
      document.querySelectorAll<HTMLElement>("[data-parallax]").forEach((el) => {
        const speed = Number(el.dataset.parallax) || 0;
        const rect = el.getBoundingClientRect();
        const rel = (rect.top + rect.height / 2 - vh / 2) / vh;
        const clamped = Math.max(-1, Math.min(1, rel));
        el.style.setProperty("--py", (clamped * speed).toFixed(4));
      });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  // Scroll reveal global
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("visible");
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSent(true);
    setTimeout(() => setFormSent(false), 4000);
    setFormData({ name: "", phone: "", email: "", service: "", message: "" });
  };

  return (
    <div className="min-h-screen overflow-x-hidden" style={{ backgroundColor: "#F8F4EF" }}>
      <Navbar />

      {/* ═══════════════════════════════════════════════════════════
          HERO SECTION
      ═══════════════════════════════════════════════════════════ */}
      <section
        id="inicio"
        ref={heroRef}
        className="relative min-h-[100svh] flex items-center overflow-hidden"
        style={{ background: "#0B4F6C" }}
      >
        <div className="absolute inset-0 overflow-hidden" data-parallax="0.7" aria-hidden="true">
          <img
            src={IMG_HERO_BG}
            alt=""
            width={1400}
            height={900}
            className="parallax-media object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(115deg, rgba(11,79,108,0.94) 0%, rgba(11,79,108,0.86) 48%, rgba(26,122,154,0.74) 100%)",
            }}
          />
        </div>

        {/* Blob decorativo fundo */}
        <div
          data-parallax="0.85"
          className="absolute -top-32 -right-24 sm:-right-32 w-[280px] h-[280px] sm:w-[420px] sm:h-[420px] lg:w-[600px] lg:h-[600px]"
        >
          <div className="parallax-shift blob h-full w-full opacity-10" style={{ background: "#4ECDC4" }} />
        </div>
        <div
          data-parallax="0.4"
          className="absolute -bottom-16 -left-16 w-[220px] h-[220px] sm:w-[320px] sm:h-[320px] lg:w-[400px] lg:h-[400px]"
        >
          <div
            className="parallax-shift blob h-full w-full opacity-10"
            style={{ background: "#4ECDC4", animationDelay: "3s" }}
          />
        </div>

        {/* Padrão de pontos decorativo */}
        <div data-parallax="0.22" className="absolute -inset-10 sm:-inset-16">
          <div
            className="parallax-shift absolute inset-0 opacity-5"
            style={{
              backgroundImage: "radial-gradient(circle, #fff 1px, transparent 1px)",
              backgroundSize: "32px 32px",
            }}
          />
        </div>

        <div className="container relative z-10 pt-24 pb-16">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Texto hero */}
            <div className="text-white">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-sm font-semibold text-[#4ECDC4] mb-6"
                style={{ fontFamily: "'Nunito Sans', sans-serif" }}>
                <span className="w-2 h-2 rounded-full bg-[#4ECDC4] animate-pulse" />
                {/* [PERSONALIZAR] Tag de destaque */}
                Clínica de Excelência em Odontologia
              </div>

              <h1
                className="text-[2.35rem] sm:text-5xl lg:text-7xl font-bold leading-[1.05] mb-6 text-balance"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                {/* [PERSONALIZAR] Headline principal */}
                Seu sorriso
                <br />
                <em className="not-italic text-[#4ECDC4]">merece</em> o
                <br />
                melhor cuidado
              </h1>

              <p
                className="text-lg text-white/75 mb-8 max-w-md leading-relaxed"
                style={{ fontFamily: "'Nunito Sans', sans-serif" }}
              >
                {/* [PERSONALIZAR] Subtítulo */}
                Odontologia de alta precisão com tecnologia de ponta e atendimento humanizado. Transformamos sorrisos e vidas há mais de 15 anos.
              </p>

              <div className="flex flex-wrap gap-4">
                <a
                  href="#contato"
                  onClick={(e) => { e.preventDefault(); document.querySelector("#contato")?.scrollIntoView({ behavior: "smooth" }); }}
                  className="btn-press inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#4ECDC4] text-[#0B4F6C] font-bold text-base hover:bg-[#3DBDB4] transition-all duration-200 shadow-lg hover:shadow-xl"
                  style={{ fontFamily: "'Nunito Sans', sans-serif" }}
                >
                  Agendar Consulta
                  <ArrowRight size={18} />
                </a>
                <a
                  href="#servicos"
                  onClick={(e) => { e.preventDefault(); document.querySelector("#servicos")?.scrollIntoView({ behavior: "smooth" }); }}
                  className="btn-press inline-flex items-center gap-2 px-7 py-3.5 rounded-full border-2 border-white/40 text-white font-semibold text-base hover:bg-white/10 transition-all duration-200"
                  style={{ fontFamily: "'Nunito Sans', sans-serif" }}
                >
                  Nossos Serviços
                </a>
              </div>

              {/* Avaliação Google */}
              <div className="flex items-center gap-3 mt-8 pt-8 border-t border-white/20">
                <div className="flex -space-x-2">
                  {[IMG_DRA, IMG_DR, IMG_DRA_2].map((src, i) => (
                    <img
                      key={i}
                      src={src}
                      alt=""
                      className="w-9 h-9 rounded-full border-2 border-[#0B4F6C] object-cover"
                    />
                  ))}
                </div>
                <div>
                  <div className="flex items-center gap-1">
                    {[1,2,3,4,5].map(i => <Star key={i} size={14} fill="#4ECDC4" stroke="none" />)}
                    <span className="text-white font-bold text-sm ml-1" style={{ fontFamily: "'Nunito Sans', sans-serif" }}>5.0</span>
                  </div>
                  <p className="text-white/60 text-xs" style={{ fontFamily: "'Nunito Sans', sans-serif" }}>
                    +500 pacientes satisfeitos
                  </p>
                </div>
              </div>
            </div>

            {/* Imagem hero — moldura orgânica, visível no celular também */}
            <div className="relative mx-auto w-full max-w-[20rem] sm:max-w-md lg:max-w-none">
              {/* Card flutuante — estatística */}
              <div data-parallax="-0.55" className="absolute left-1 top-6 z-20 sm:-left-6 sm:top-12 lg:-left-8">
              <div className="parallax-shift rounded-2xl bg-white p-3 shadow-xl sm:p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#4ECDC4]/20 flex items-center justify-center">
                    <Award size={20} className="text-[#0B4F6C]" />
                  </div>
                  <div>
                    <p className="text-xl font-bold text-[#0B4F6C]" style={{ fontFamily: "'Cormorant Garamond', serif" }}>15+</p>
                    <p className="text-xs text-gray-500" style={{ fontFamily: "'Nunito Sans', sans-serif" }}>Anos de experiência</p>
                  </div>
                </div>
              </div>
              </div>

              {/* Card flutuante — próxima consulta */}
              <div data-parallax="-0.28" className="absolute right-1 bottom-8 z-20 sm:-right-2 sm:bottom-16 lg:-right-4">
              <div className="parallax-shift max-w-[148px] rounded-2xl bg-white p-3 shadow-xl sm:max-w-[180px] sm:p-4">
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-2 h-2 rounded-full bg-[#4ECDC4] animate-pulse" />
                  <span className="text-xs font-semibold text-[#4ECDC4]" style={{ fontFamily: "'Nunito Sans', sans-serif" }}>Disponível hoje</span>
                </div>
                <p className="text-sm font-bold text-[#0B4F6C]" style={{ fontFamily: "'Nunito Sans', sans-serif" }}>Agende agora</p>
                <p className="text-xs text-gray-400" style={{ fontFamily: "'Nunito Sans', sans-serif" }}>Horários disponíveis</p>
              </div>
              </div>

              {/* Imagem principal com blob */}
              <div className="relative w-full aspect-[4/5] max-w-md mx-auto">
                <div
                  className="absolute inset-0 blob"
                  style={{ background: "rgba(78, 205, 196, 0.2)" }}
                />
                <div
                  data-parallax="0.48"
                  className="absolute inset-4 overflow-hidden rounded-[40%_60%_60%_40%_/_40%_40%_60%_60%] bg-[#EDE8E0]"
                >
                  <img
                    src={IMG_HERO_DENTIST}
                    alt="Dentista mostrando um exame para a paciente"
                    width={1000}
                    height={1000}
                    className="parallax-media object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Wave bottom */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
            <path d="M0 80L1440 80L1440 20C1200 70 960 0 720 30C480 60 240 10 0 40L0 80Z" fill="#F8F4EF"/>
          </svg>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          STATS BAR
      ═══════════════════════════════════════════════════════════ */}
      <section className="py-12" style={{ backgroundColor: "#F8F4EF" }}>
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { value: "15+", label: "Anos de Experiência" },
              { value: "3.500+", label: "Pacientes Atendidos" },
              { value: "98%", label: "Satisfação" },
              { value: "6", label: "Especialidades" },
            ].map((stat, i) => (
              <div
                key={i}
                className={`reveal reveal-delay-${i + 1} text-center p-6 rounded-2xl bg-white shadow-sm border border-[#EDE8E0] hover:shadow-md transition-shadow duration-300`}
              >
                <p
                  className="text-4xl font-bold text-[#0B4F6C] mb-1"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  {stat.value}
                </p>
                <p
                  className="text-sm text-gray-500 font-medium"
                  style={{ fontFamily: "'Nunito Sans', sans-serif" }}
                >
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          SERVIÇOS
      ═══════════════════════════════════════════════════════════ */}
      <section id="servicos" className="py-20" style={{ backgroundColor: "#F8F4EF" }}>
        <div className="container">
          <div className="text-center mb-14">
            <div className="reveal inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#4ECDC4]/15 text-[#0B4F6C] text-sm font-semibold mb-4"
              style={{ fontFamily: "'Nunito Sans', sans-serif" }}>
              <Sparkles size={14} />
              Especialidades
            </div>
            <h2
              className="reveal reveal-delay-1 text-4xl md:text-5xl font-bold text-[#0B4F6C] mb-4"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Cuidado completo para
              <br />
              <em className="not-italic text-[#4ECDC4]">o seu sorriso</em>
            </h2>
            <p
              className="reveal reveal-delay-2 text-gray-500 max-w-xl mx-auto text-base leading-relaxed"
              style={{ fontFamily: "'Nunito Sans', sans-serif" }}
            >
              Oferecemos uma gama completa de tratamentos odontológicos com tecnologia de última geração e profissionais altamente qualificados.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service, i) => {
              const Icon = service.icon;
              return (
                <div
                  key={i}
                  className={`reveal reveal-delay-${(i % 3) + 1} group relative p-7 rounded-3xl bg-white border border-[#EDE8E0] hover:border-[#4ECDC4]/40 hover:shadow-xl transition-all duration-300 overflow-hidden cursor-default`}
                >
                  {/* Blob decorativo no hover */}
                  <div
                    className="absolute -top-8 -right-8 w-24 h-24 rounded-full opacity-0 group-hover:opacity-10 transition-opacity duration-300"
                    style={{ background: service.color }}
                  />

                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110"
                    style={{ background: `${service.color}20` }}
                  >
                    <Icon size={22} style={{ color: service.color }} />
                  </div>

                  <h3
                    className="text-xl font-bold text-[#0B4F6C] mb-2"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  >
                    {service.title}
                  </h3>
                  <p
                    className="text-gray-500 text-sm leading-relaxed mb-4"
                    style={{ fontFamily: "'Nunito Sans', sans-serif" }}
                  >
                    {service.desc}
                  </p>

                  <div className="flex items-center gap-1 text-[#4ECDC4] text-sm font-semibold group-hover:gap-2 transition-all duration-200"
                    style={{ fontFamily: "'Nunito Sans', sans-serif" }}>
                    Saiba mais <ChevronRight size={16} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          SOBRE A CLÍNICA
      ═══════════════════════════════════════════════════════════ */}
      <section
        id="sobre"
        className="py-20 overflow-hidden"
        style={{ background: "linear-gradient(135deg, #0B4F6C 0%, #1A7A9A 100%)" }}
      >
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Imagens em composição orgânica */}
            <div className="relative">
              <div className="relative mx-auto w-full aspect-square max-w-lg">
                {/* Blob fundo */}
                <div data-parallax="0.3" className="absolute inset-0">
                  <div className="parallax-shift blob absolute inset-0 opacity-20" style={{ background: "#4ECDC4" }} />
                </div>

                {/* Imagem principal */}
                <div
                  data-parallax="0.42"
                  className="absolute top-0 left-0 w-3/4 aspect-square overflow-hidden rounded-[40%_60%_60%_40%_/_50%_40%_60%_50%] bg-[#EDE8E0] shadow-2xl"
                >
                  <img
                    src={IMG_CLINIC}
                    alt="Consultório da clínica"
                    width={1200}
                    height={1500}
                    loading="lazy"
                    className="parallax-media object-cover"
                  />
                </div>

                {/* Imagem secundária */}
                <div
                  data-parallax="0.22"
                  className="absolute bottom-0 right-0 w-1/2 aspect-square overflow-hidden rounded-[60%_40%_40%_60%_/_40%_60%_40%_60%] border-4 border-[#0B4F6C] bg-[#EDE8E0] shadow-2xl"
                >
                  <img
                    src={IMG_CONSULTATION}
                    alt="Detalhe de um atendimento odontológico"
                    width={900}
                    height={900}
                    loading="lazy"
                    className="parallax-media object-cover"
                  />
                </div>

                {/* Badge flutuante */}
                <div className="absolute top-1/2 right-4 -translate-y-1/2 bg-[#4ECDC4] text-[#0B4F6C] rounded-2xl p-4 shadow-xl">
                  <p className="text-3xl font-bold" style={{ fontFamily: "'Cormorant Garamond', serif" }}>ISO</p>
                  <p className="text-xs font-bold" style={{ fontFamily: "'Nunito Sans', sans-serif" }}>Certificada</p>
                </div>
              </div>
            </div>

            {/* Texto sobre */}
            <div className="text-white">
              <div className="reveal inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 text-[#4ECDC4] text-sm font-semibold mb-6"
                style={{ fontFamily: "'Nunito Sans', sans-serif" }}>
                <Heart size={14} />
                {/* [PERSONALIZAR] */}
                Nossa História
              </div>

              <h2
                className="reveal reveal-delay-1 text-4xl md:text-5xl font-bold mb-6 leading-tight"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                {/* [PERSONALIZAR] */}
                Mais de uma década
                <br />
                <em className="not-italic text-[#4ECDC4]">cuidando de sorrisos</em>
              </h2>

              <p
                className="reveal reveal-delay-2 text-white/75 text-base leading-relaxed mb-6"
                style={{ fontFamily: "'Nunito Sans', sans-serif" }}
              >
                {/* [PERSONALIZAR] Texto sobre a clínica */}
                Fundada em 2009, a Clínica Sorriso nasceu da paixão por transformar vidas através da odontologia. Nossa missão é oferecer tratamentos de excelência em um ambiente acolhedor, onde cada paciente se sente especial e bem cuidado.
              </p>

              <p
                className="reveal reveal-delay-3 text-white/75 text-base leading-relaxed mb-8"
                style={{ fontFamily: "'Nunito Sans', sans-serif" }}
              >
                Investimos continuamente em tecnologia de ponta e capacitação da nossa equipe para garantir os melhores resultados, com segurança e conforto em cada procedimento.
              </p>

              <div className="reveal reveal-delay-4 grid grid-cols-2 gap-4 mb-8">
                {[
                  "Equipamentos de última geração",
                  "Esterilização rigorosa",
                  "Atendimento humanizado",
                  "Parcelamento facilitado",
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <CheckCircle2 size={16} className="text-[#4ECDC4] flex-shrink-0" />
                    <span className="text-white/80 text-sm" style={{ fontFamily: "'Nunito Sans', sans-serif" }}>{item}</span>
                  </div>
                ))}
              </div>

              <a
                href="#contato"
                onClick={(e) => { e.preventDefault(); document.querySelector("#contato")?.scrollIntoView({ behavior: "smooth" }); }}
                className="reveal reveal-delay-5 btn-press inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#4ECDC4] text-[#0B4F6C] font-bold text-base hover:bg-[#3DBDB4] transition-all duration-200 shadow-lg"
                style={{ fontFamily: "'Nunito Sans', sans-serif" }}
              >
                Conheça nossa clínica
                <ArrowRight size={18} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          EQUIPE
      ═══════════════════════════════════════════════════════════ */}
      <section id="equipe" className="py-20" style={{ backgroundColor: "#F8F4EF" }}>
        <div className="container">
          <div className="text-center mb-14">
            <div className="reveal inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#4ECDC4]/15 text-[#0B4F6C] text-sm font-semibold mb-4"
              style={{ fontFamily: "'Nunito Sans', sans-serif" }}>
              <Award size={14} />
              Especialistas
            </div>
            <h2
              className="reveal reveal-delay-1 text-4xl md:text-5xl font-bold text-[#0B4F6C] mb-4"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Nossa equipe de
              <br />
              <em className="not-italic text-[#4ECDC4]">profissionais</em>
            </h2>
            <p
              className="reveal reveal-delay-2 text-gray-500 max-w-lg mx-auto text-base"
              style={{ fontFamily: "'Nunito Sans', sans-serif" }}
            >
              {/* [PERSONALIZAR] Texto da equipe */}
              Profissionais altamente qualificados, com formação nas melhores universidades e constante atualização em cursos nacionais e internacionais.
            </p>
          </div>

          {/* Foto da equipe full-width */}
          <div
            data-parallax="0.55"
            className="reveal relative mx-auto mb-12 aspect-[4/3] w-full max-w-6xl overflow-hidden rounded-3xl bg-[#EDE8E0] shadow-xl sm:aspect-video sm:max-h-[450px]"
          >
            <img
              src={IMG_TEAM}
              alt="Dentista analisando exames de imagem"
              width={1600}
              height={900}
              loading="lazy"
              className="parallax-media object-cover object-center"
            />
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {TEAM.map((member, i) => (
              <div
                key={i}
                className={`reveal reveal-delay-${i + 1} group text-center`}
              >
                {/* Foto circular com borda orgânica */}
                <div className="relative w-40 h-40 mx-auto mb-5">
                  <div
                    className="absolute inset-0 blob opacity-30 group-hover:opacity-50 transition-opacity duration-300"
                    style={{ background: "#4ECDC4" }}
                  />
                  <div className="absolute inset-2 rounded-full overflow-hidden border-4 border-white shadow-lg">
                    <img
                      src={member.img}
                      alt={member.name}
                      width={800}
                      height={800}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                </div>

                <h3
                  className="text-xl font-bold text-[#0B4F6C] mb-1"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  {member.name}
                </h3>
                <p
                  className="text-[#4ECDC4] font-semibold text-sm mb-1"
                  style={{ fontFamily: "'Nunito Sans', sans-serif" }}
                >
                  {member.role}
                </p>
                <p
                  className="text-gray-400 text-xs"
                  style={{ fontFamily: "'Nunito Sans', sans-serif" }}
                >
                  {member.cro}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          DEPOIMENTOS
      ═══════════════════════════════════════════════════════════ */}
      <section className="py-20" style={{ backgroundColor: "#EDE8E0" }}>
        <div className="container">
          <div className="text-center mb-14">
            <div className="reveal inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0B4F6C]/10 text-[#0B4F6C] text-sm font-semibold mb-4"
              style={{ fontFamily: "'Nunito Sans', sans-serif" }}>
              <Star size={14} fill="#0B4F6C" stroke="none" />
              Depoimentos
            </div>
            <h2
              className="reveal reveal-delay-1 text-4xl md:text-5xl font-bold text-[#0B4F6C]"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              O que nossos pacientes
              <br />
              <em className="not-italic text-[#4ECDC4]">dizem sobre nós</em>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, i) => (
              <div
                key={i}
                className={`reveal reveal-delay-${i + 1} bg-white rounded-3xl p-7 shadow-sm hover:shadow-lg transition-shadow duration-300 border border-[#EDE8E0]`}
              >
                {/* Estrelas */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.stars }).map((_, j) => (
                    <Star key={j} size={16} fill="#4ECDC4" stroke="none" />
                  ))}
                </div>

                <p
                  className="text-gray-600 text-sm leading-relaxed mb-5 italic"
                  style={{ fontFamily: "'Nunito Sans', sans-serif" }}
                >
                  "{t.text}"
                </p>

                <div className="flex items-center gap-3 pt-4 border-t border-[#EDE8E0]">
                  <div className="w-10 h-10 rounded-full bg-[#0B4F6C]/10 flex items-center justify-center">
                    <span className="text-[#0B4F6C] font-bold text-sm" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                      {t.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="font-bold text-[#0B4F6C] text-sm" style={{ fontFamily: "'Nunito Sans', sans-serif" }}>{t.name}</p>
                    <p className="text-xs text-[#4ECDC4] font-semibold" style={{ fontFamily: "'Nunito Sans', sans-serif" }}>{t.procedure}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          CONTATO / AGENDAMENTO
      ═══════════════════════════════════════════════════════════ */}
      <section id="contato" className="py-20" style={{ backgroundColor: "#F8F4EF" }}>
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Informações de contato */}
            <div>
              <div className="reveal inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#4ECDC4]/15 text-[#0B4F6C] text-sm font-semibold mb-6"
                style={{ fontFamily: "'Nunito Sans', sans-serif" }}>
                <Phone size={14} />
                Fale Conosco
              </div>

              <h2
                className="reveal reveal-delay-1 text-4xl md:text-5xl font-bold text-[#0B4F6C] mb-6"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                Agende sua
                <br />
                <em className="not-italic text-[#4ECDC4]">consulta hoje</em>
              </h2>

              <p
                className="reveal reveal-delay-2 text-gray-500 text-base leading-relaxed mb-8"
                style={{ fontFamily: "'Nunito Sans', sans-serif" }}
              >
                Entre em contato conosco e dê o primeiro passo para transformar seu sorriso. Nossa equipe está pronta para atendê-lo.
              </p>

              <div className="reveal reveal-delay-3 space-y-5">
                {[
                  {
                    icon: Phone,
                    label: "Telefone / WhatsApp",
                    value: "(11) 9 9999-9999", // [PERSONALIZAR]
                    href: "tel:+5511999999999",
                  },
                  {
                    icon: Mail,
                    label: "E-mail",
                    value: "contato@clinicasorriso.com.br", // [PERSONALIZAR]
                    href: "mailto:contato@clinicasorriso.com.br",
                  },
                  {
                    icon: MapPin,
                    label: "Endereço",
                    value: "Rua dos Andradas, 123 — Centro, Porto Alegre/RS", // [PERSONALIZAR]
                    href: "#",
                  },
                  {
                    icon: Clock,
                    label: "Horário de Atendimento",
                    value: "Seg–Sex: 8h–18h | Sáb: 8h–13h", // [PERSONALIZAR]
                    href: "#",
                  },
                ].map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={i}
                      href={item.href}
                      className="flex items-start gap-4 p-4 rounded-2xl bg-white border border-[#EDE8E0] hover:border-[#4ECDC4]/40 hover:shadow-md transition-all duration-200 group"
                    >
                      <div className="w-10 h-10 rounded-xl bg-[#0B4F6C]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#4ECDC4]/20 transition-colors duration-200">
                        <Icon size={18} className="text-[#0B4F6C]" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-400 font-semibold uppercase tracking-wide mb-0.5" style={{ fontFamily: "'Nunito Sans', sans-serif" }}>{item.label}</p>
                        <p className="text-[#0B4F6C] font-semibold text-sm" style={{ fontFamily: "'Nunito Sans', sans-serif" }}>{item.value}</p>
                      </div>
                    </a>
                  );
                })}
              </div>

              {/* Redes sociais */}
              <div className="reveal reveal-delay-4 flex items-center gap-4 mt-8">
                <span className="text-gray-400 text-sm" style={{ fontFamily: "'Nunito Sans', sans-serif" }}>Siga-nos:</span>
                {[
                  { icon: Instagram, href: "#", label: "Instagram" },
                  { icon: Facebook, href: "#", label: "Facebook" },
                ].map((social, i) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={i}
                      href={social.href}
                      aria-label={social.label}
                      className="w-10 h-10 rounded-full bg-[#0B4F6C] text-white flex items-center justify-center hover:bg-[#4ECDC4] hover:text-[#0B4F6C] transition-all duration-200"
                    >
                      <Icon size={18} />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Formulário de contato */}
            <div className="reveal reveal-delay-2">
              <div className="bg-white rounded-3xl p-8 shadow-sm border border-[#EDE8E0]">
                <h3
                  className="text-2xl font-bold text-[#0B4F6C] mb-6"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  Solicite seu agendamento
                </h3>

                {formSent ? (
                  <div className="flex flex-col items-center justify-center py-12 text-center">
                    <div className="w-16 h-16 rounded-full bg-[#4ECDC4]/20 flex items-center justify-center mb-4">
                      <CheckCircle2 size={32} className="text-[#4ECDC4]" />
                    </div>
                    <h4 className="text-xl font-bold text-[#0B4F6C] mb-2" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                      Mensagem enviada!
                    </h4>
                    <p className="text-gray-500 text-sm" style={{ fontFamily: "'Nunito Sans', sans-serif" }}>
                      Entraremos em contato em breve para confirmar seu agendamento.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5" style={{ fontFamily: "'Nunito Sans', sans-serif" }}>
                          Nome completo *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl border border-[#EDE8E0] bg-[#F8F4EF] text-[#1E2A32] text-sm focus:outline-none focus:border-[#4ECDC4] focus:ring-2 focus:ring-[#4ECDC4]/20 transition-all duration-200"
                          style={{ fontFamily: "'Nunito Sans', sans-serif" }}
                          placeholder="Seu nome"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5" style={{ fontFamily: "'Nunito Sans', sans-serif" }}>
                          Telefone *
                        </label>
                        <input
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl border border-[#EDE8E0] bg-[#F8F4EF] text-[#1E2A32] text-sm focus:outline-none focus:border-[#4ECDC4] focus:ring-2 focus:ring-[#4ECDC4]/20 transition-all duration-200"
                          style={{ fontFamily: "'Nunito Sans', sans-serif" }}
                          placeholder="(11) 9 9999-9999"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5" style={{ fontFamily: "'Nunito Sans', sans-serif" }}>
                        E-mail
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-[#EDE8E0] bg-[#F8F4EF] text-[#1E2A32] text-sm focus:outline-none focus:border-[#4ECDC4] focus:ring-2 focus:ring-[#4ECDC4]/20 transition-all duration-200"
                        style={{ fontFamily: "'Nunito Sans', sans-serif" }}
                        placeholder="seu@email.com"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5" style={{ fontFamily: "'Nunito Sans', sans-serif" }}>
                        Serviço de interesse
                      </label>
                      <select
                        value={formData.service}
                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-[#EDE8E0] bg-[#F8F4EF] text-[#1E2A32] text-sm focus:outline-none focus:border-[#4ECDC4] focus:ring-2 focus:ring-[#4ECDC4]/20 transition-all duration-200"
                        style={{ fontFamily: "'Nunito Sans', sans-serif" }}
                      >
                        <option value="">Selecione um serviço</option>
                        {SERVICES.map((s) => (
                          <option key={s.title} value={s.title}>{s.title}</option>
                        ))}
                        <option value="Consulta de avaliação">Consulta de avaliação</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5" style={{ fontFamily: "'Nunito Sans', sans-serif" }}>
                        Mensagem
                      </label>
                      <textarea
                        rows={3}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-[#EDE8E0] bg-[#F8F4EF] text-[#1E2A32] text-sm focus:outline-none focus:border-[#4ECDC4] focus:ring-2 focus:ring-[#4ECDC4]/20 transition-all duration-200 resize-none"
                        style={{ fontFamily: "'Nunito Sans', sans-serif" }}
                        placeholder="Conte-nos mais sobre o que você precisa..."
                      />
                    </div>

                    <button
                      type="submit"
                      className="btn-press w-full py-3.5 rounded-xl bg-[#0B4F6C] text-white font-bold text-base hover:bg-[#1A7A9A] transition-all duration-200 shadow-md hover:shadow-lg"
                      style={{ fontFamily: "'Nunito Sans', sans-serif" }}
                    >
                      Enviar Solicitação
                    </button>

                    <p className="text-center text-xs text-gray-400" style={{ fontFamily: "'Nunito Sans', sans-serif" }}>
                      Seus dados estão seguros. Retornaremos em até 24h.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          CTA BANNER
      ═══════════════════════════════════════════════════════════ */}
      <section
        className="py-16 relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #4ECDC4 0%, #1A7A9A 100%)" }}
      >
        <div
          className="absolute -top-16 -right-16 w-64 h-64 blob opacity-20"
          style={{ background: "white" }}
        />
        <div className="container relative z-10 text-center">
          <h2
            className="reveal text-3xl md:text-4xl font-bold text-white mb-4"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            {/* [PERSONALIZAR] */}
            Primeira consulta com avaliação gratuita
          </h2>
          <p
            className="reveal reveal-delay-1 text-white/80 text-base mb-8 max-w-md mx-auto"
            style={{ fontFamily: "'Nunito Sans', sans-serif" }}
          >
            Agende agora e descubra o tratamento ideal para o seu sorriso sem compromisso.
          </p>
          <a
            href="#contato"
            onClick={(e) => { e.preventDefault(); document.querySelector("#contato")?.scrollIntoView({ behavior: "smooth" }); }}
            className="reveal reveal-delay-2 btn-press inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white text-[#0B4F6C] font-bold text-base hover:bg-[#F8F4EF] transition-all duration-200 shadow-xl"
            style={{ fontFamily: "'Nunito Sans', sans-serif" }}
          >
            Agendar Agora — É Gratuito
            <ArrowRight size={18} />
          </a>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          FOOTER
      ═══════════════════════════════════════════════════════════ */}
      <footer style={{ backgroundColor: "#0B4F6C" }} className="pt-16 pb-8">
        <div className="container">
          <div className="grid md:grid-cols-4 gap-10 pb-10 border-b border-white/10">
            {/* Logo e descrição */}
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-[#4ECDC4] flex items-center justify-center">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                    <path d="M12 2C9.5 2 7.5 3.5 6.5 5.5C5.5 3.5 3.5 2 2 4C0.5 6 1.5 9 3 11C4 12.5 4.5 14 4.5 16C4.5 18 5 22 7 22C8.5 22 9 20 9.5 18C10 16 10.5 15 12 15C13.5 15 14 16 14.5 18C15 20 15.5 22 17 22C19 22 19.5 18 19.5 16C19.5 14 20 12.5 21 11C22.5 9 23.5 6 22 4C20.5 2 18.5 3.5 17.5 5.5C16.5 3.5 14.5 2 12 2Z" fill="#0B4F6C" stroke="#0B4F6C" strokeWidth="0.5"/>
                  </svg>
                </div>
                <div>
                  {/* [PERSONALIZAR] Nome da clínica */}
                  <p className="text-white font-bold text-lg" style={{ fontFamily: "'Cormorant Garamond', serif" }}>Clínica Sorriso</p>
                  <p className="text-[#4ECDC4] text-xs tracking-widest uppercase" style={{ fontFamily: "'Nunito Sans', sans-serif" }}>Odontologia</p>
                </div>
              </div>
              <p className="text-white/60 text-sm leading-relaxed max-w-xs" style={{ fontFamily: "'Nunito Sans', sans-serif" }}>
                {/* [PERSONALIZAR] */}
                Cuidando do seu sorriso com excelência, tecnologia e carinho desde 2009.
              </p>
              <div className="flex gap-3 mt-5">
                {[Instagram, Facebook].map((Icon, i) => (
                  <a key={i} href="#" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-[#4ECDC4] hover:text-[#0B4F6C] transition-all duration-200">
                    <Icon size={16} />
                  </a>
                ))}
              </div>
            </div>

            {/* Links rápidos */}
            <div>
              <p className="text-white font-bold mb-4 text-sm uppercase tracking-wide" style={{ fontFamily: "'Nunito Sans', sans-serif" }}>Navegação</p>
              <ul className="space-y-2">
                {([{ label: "Início", href: "#inicio" }, { label: "Serviços", href: "#servicos" }, { label: "Sobre", href: "#sobre" }, { label: "Equipe", href: "#equipe" }, { label: "Contato", href: "#contato" }] as {label: string; href: string}[]).map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={(e) => { e.preventDefault(); document.querySelector(link.href)?.scrollIntoView({ behavior: "smooth" }); }}
                      className="text-white/60 hover:text-[#4ECDC4] text-sm transition-colors duration-200"
                      style={{ fontFamily: "'Nunito Sans', sans-serif" }}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contato */}
            <div>
              <p className="text-white font-bold mb-4 text-sm uppercase tracking-wide" style={{ fontFamily: "'Nunito Sans', sans-serif" }}>Contato</p>
              <ul className="space-y-3">
                <li className="flex items-start gap-2">
                  <Phone size={14} className="text-[#4ECDC4] mt-0.5 flex-shrink-0" />
                  <span className="text-white/60 text-sm" style={{ fontFamily: "'Nunito Sans', sans-serif" }}>(11) 9 9999-9999</span>
                </li>
                <li className="flex items-start gap-2">
                  <MapPin size={14} className="text-[#4ECDC4] mt-0.5 flex-shrink-0" />
                  <span className="text-white/60 text-sm" style={{ fontFamily: "'Nunito Sans', sans-serif" }}>Rua das Flores, 123<br />Centro — São Paulo/SP</span>
                </li>
                <li className="flex items-start gap-2">
                  <Clock size={14} className="text-[#4ECDC4] mt-0.5 flex-shrink-0" />
                  <span className="text-white/60 text-sm" style={{ fontFamily: "'Nunito Sans', sans-serif" }}>Seg–Sex: 8h–18h<br />Sáb: 8h–13h</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/40 text-xs" style={{ fontFamily: "'Nunito Sans', sans-serif" }}>
              © 2024 Clínica Sorriso Odontologia. Todos os direitos reservados.
            </p>
            <p className="text-white/40 text-xs" style={{ fontFamily: "'Nunito Sans', sans-serif" }}>
              CRO-SP · CNPJ 00.000.000/0001-00 {/* [PERSONALIZAR] */}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
