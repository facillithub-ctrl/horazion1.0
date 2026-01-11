"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { MegaMenu } from "./MegaMenu";

/* ===============================
   COMPONENTES AUXILIARES (CLEAN WHITE + LINHAS FINAS)
================================ */

const NavItem = ({ 
  children, 
  isActive, 
  onClick 
}: { 
  children: React.ReactNode; 
  isActive?: boolean;
  onClick?: () => void;
}) => (
  <span
    onClick={onClick}
    className={`
      flex items-center gap-1.5 text-[14px] font-bold 
      cursor-pointer relative py-3 px-3 rounded-full transition-all select-none
      ${isActive 
        ? "text-[#B6192E]" 
        : "text-gray-600 hover:text-[#B6192E]"
      }
    `}
  >
    {children}
  </span>
);

const Card = ({
  icon,
  title,
  desc,
  badge,
}: {
  icon: string;
  title: string;
  desc: string;
  badge?: string;
}) => (
  <div
    className="
      relative p-6 
      rounded-[24px]
      bg-white
      border border-transparent
      hover:border-gray-100 hover:shadow-[0_10px_40px_-10px_rgba(0,0,0,0.05)]
      transition-all duration-300 group h-full flex flex-col
    "
  >
    {badge && (
      <span
        className={`
          absolute top-5 right-5 text-[9px] px-2.5 py-1 rounded-full font-extrabold uppercase tracking-wide
          ${
            badge === "NOVO" ? "bg-emerald-50 text-emerald-600" :
            badge === "IA" ? "bg-purple-50 text-purple-600" :
            badge === "CORE" ? "bg-blue-50 text-blue-600" :
            "bg-red-50 text-[#B6192E]"
          }
        `}
      >
        {badge}
      </span>
    )}
    <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-5 border border-gray-100 text-[#B6192E] group-hover:bg-[#B6192E] group-hover:text-white group-hover:border-[#B6192E] transition-all duration-300">
      <span className="material-symbols-outlined text-[26px]">
        {icon}
      </span>
    </div>
    <h4 className="font-bold text-[15px] text-gray-900 mb-2 group-hover:text-[#B6192E] transition-colors">
      {title}
    </h4>
    <p className="text-[13px] text-gray-500 leading-relaxed font-medium">
      {desc}
    </p>
  </div>
);

const Extra = ({ icon, title, desc }: { icon: string; title: string; desc: string }) => (
  <div className="flex gap-4 items-center p-3 rounded-2xl hover:bg-gray-50/50 cursor-pointer group transition-all">
    <div className="bg-white p-2.5 rounded-xl border border-gray-100 group-hover:border-[#B6192E]/20 text-[#B6192E]">
      <span className="material-symbols-outlined text-xl">
        {icon}
      </span>
    </div>
    <div>
      <p className="text-sm font-bold text-gray-800 flex items-center gap-1">
        {title}
        <span className="material-symbols-outlined text-[14px] opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-[#B6192E]">
          chevron_right
        </span>
      </p>
      <p className="text-xs text-gray-400">{desc}</p>
    </div>
  </div>
);

/* ===============================
   MOBILE COMPONENTS (LINHAS FINAS)
================================ */

const MobileAccordion = ({ 
  title, 
  icon, 
  children 
}: { 
  title: string; 
  icon: string; 
  children: React.ReactNode 
}) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-gray-100 last:border-0">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between py-5 px-2 text-left group"
      >
        <div className="flex items-center gap-3">
          <span className="material-symbols-outlined text-[#B6192E] bg-white border border-gray-100 p-2 rounded-lg">{icon}</span>
          <span className={`font-bold text-lg ${isOpen ? 'text-[#B6192E]' : 'text-gray-800'}`}>{title}</span>
        </div>
        <span className={`material-symbols-outlined transition-transform duration-300 ${isOpen ? 'rotate-180 text-[#B6192E]' : 'text-gray-300'}`}>
          expand_more
        </span>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="pb-6 px-4 space-y-2">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const MobileLink = ({ title, desc }: { title: string; desc?: string }) => (
  <Link href="#" className="block p-4 rounded-xl bg-white border border-gray-100 active:scale-95 transition-transform shadow-sm">
    <div className="font-semibold text-gray-900 flex items-center justify-between">
      {title}
      <span className="material-symbols-outlined text-sm text-gray-300">arrow_forward</span>
    </div>
    {desc && <p className="text-xs text-gray-400 mt-1">{desc}</p>}
  </Link>
);

/* ===============================
   NAVBAR MAIN
================================ */

export default function NavbarPublica() {
  const [open, setOpen] = useState<string | null>(null);
  const [locked, setLocked] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const timer = useRef<NodeJS.Timeout | null>(null);

  // LOGICA HOVER & CLICK
  const handleMouseEnter = (id: string) => {
    if (timer.current) clearTimeout(timer.current);
    if (!locked) setOpen(id);
  };

  const handleMouseLeave = () => {
    if (locked) return;
    timer.current = setTimeout(() => setOpen(null), 400); 
  };

  const handleClick = (id: string) => {
    if (open === id && locked) {
      setLocked(false);
      setOpen(null);
    } else {
      if (timer.current) clearTimeout(timer.current);
      setOpen(id);
      setLocked(true);
    }
  };

  const handleCloseAll = () => {
    setLocked(false);
    setOpen(null);
  };

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [mobileOpen]);

  return (
    <>
      {/* =======================
          NAVBAR CONTAINER
      ======================= */}
      <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-[600] w-[95%] max-w-[1400px]">
        <div 
          className="
            bg-white/90 backdrop-blur-xl 
            rounded-full 
            px-8 py-3 
            shadow-[0_10px_40px_-10px_rgba(0,0,0,0.05)] 
            border border-gray-100 ring-1 ring-black/5
            flex items-center justify-between
          "
        >
          {/* LEFT */}
          <div className="hidden md:flex items-center gap-1">
            <div onMouseEnter={() => handleMouseEnter("eco")} onMouseLeave={handleMouseLeave}>
              <NavItem isActive={open === "eco"} onClick={() => handleClick("eco")}>
                Ecossistema
                <span className={`material-symbols-outlined text-lg transition-transform duration-300 ${open === "eco" ? "rotate-180" : ""}`}>expand_more</span>
              </NavItem>
            </div>

            <div onMouseEnter={() => handleMouseEnter("sol")} onMouseLeave={handleMouseLeave}>
              <NavItem isActive={open === "sol"} onClick={() => handleClick("sol")}>
                Soluções
                <span className={`material-symbols-outlined text-lg transition-transform duration-300 ${open === "sol" ? "rotate-180" : ""}`}>expand_more</span>
              </NavItem>
            </div>

            <div onMouseEnter={() => handleMouseEnter("rec")} onMouseLeave={handleMouseLeave}>
              <NavItem isActive={open === "rec"} onClick={() => handleClick("rec")}>
                Recursos
                <span className={`material-symbols-outlined text-lg transition-transform duration-300 ${open === "rec" ? "rotate-180" : ""}`}>expand_more</span>
              </NavItem>
            </div>
            
            <div onMouseEnter={() => handleMouseEnter("emp")} onMouseLeave={handleMouseLeave}>
              <NavItem isActive={open === "emp"} onClick={() => handleClick("emp")}>
                Empresa
                <span className={`material-symbols-outlined text-lg transition-transform duration-300 ${open === "emp" ? "rotate-180" : ""}`}>expand_more</span>
              </NavItem>
            </div>
          </div>

          {/* LOGO */}
          <Link href="/" className="hover:opacity-80 transition-opacity">
            <Image
              src="/images/logo/isologo/iconred.svg"
              alt="Horazion"
              width={40}
              height={40}
              priority
            />
          </Link>

          {/* RIGHT */}
          <div className="hidden md:flex items-center gap-1">
            <div onMouseEnter={() => handleMouseEnter("plat")} onMouseLeave={handleMouseLeave}>
              <NavItem isActive={open === "plat"} onClick={() => handleClick("plat")}>
                Plataforma
                <span className={`material-symbols-outlined text-lg transition-transform duration-300 ${open === "plat" ? "rotate-180" : ""}`}>expand_more</span>
              </NavItem>
            </div>

            <div onMouseEnter={() => handleMouseEnter("precos")} onMouseLeave={handleMouseLeave}>
              <NavItem isActive={open === "precos"} onClick={() => handleClick("precos")}>
                Preços
                <span className={`material-symbols-outlined text-lg transition-transform duration-300 ${open === "precos" ? "rotate-180" : ""}`}>expand_more</span>
              </NavItem>
            </div>

            {/* NOVO MENU: CONTEÚDOS */}
            <div onMouseEnter={() => handleMouseEnter("cont")} onMouseLeave={handleMouseLeave}>
              <NavItem isActive={open === "cont"} onClick={() => handleClick("cont")}>
                Conteúdos
                <span className={`material-symbols-outlined text-lg transition-transform duration-300 ${open === "cont" ? "rotate-180" : ""}`}>expand_more</span>
              </NavItem>
            </div>

            <div onMouseEnter={() => handleMouseEnter("acc")} onMouseLeave={handleMouseLeave} className="ml-2">
              <button 
                onClick={() => handleClick("acc")}
                className="bg-[#B6192E] text-white px-6 py-2.5 rounded-full text-sm font-bold flex items-center gap-2 shadow-lg shadow-red-900/10 hover:bg-black transition-all hover:-translate-y-0.5"
              >
                Conta
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </button>
            </div>
          </div>

          {/* MOBILE TOGGLE */}
          <button
            className="md:hidden text-[#B6192E] p-2 bg-white border border-gray-100 rounded-full hover:bg-gray-50 transition"
            onClick={() => setMobileOpen(true)}
          >
            <span className="material-symbols-outlined text-2xl">menu</span>
          </button>
        </div>
      </nav>

      {/* =======================
          MOBILE MENU (PURE WHITE)
      ======================= */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: "100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[999] bg-white overflow-y-auto"
          >
            <div className="sticky top-0 bg-white/95 backdrop-blur-md z-10 px-6 py-4 flex items-center justify-between border-b border-gray-100">
              <Image
                src="/images/logo/isologo/iconred.svg"
                alt="Horazion"
                width={36}
                height={36}
              />
              <button 
                onClick={() => setMobileOpen(false)}
                className="p-2 bg-white border border-gray-100 rounded-full text-gray-600 hover:bg-gray-50"
              >
                <span className="material-symbols-outlined text-xl">close</span>
              </button>
            </div>

            <div className="px-6 py-6 pb-24">
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-6">Navegação</p>
              
              <MobileAccordion title="Ecossistema" icon="hub">
                <MobileLink title="For Education" />
                <MobileLink title="For Startups" />
                <MobileLink title="For Enterprises" />
              </MobileAccordion>

              <MobileAccordion title="Soluções" icon="grid_view">
                <MobileLink title="Horazion Write" />
                <MobileLink title="Horazion Test" />
                <MobileLink title="Horazion Play" />
              </MobileAccordion>

              <MobileAccordion title="Conteúdos" icon="auto_stories">
                <MobileLink title="Horazion Academy" desc="Cursos e Certificações" />
                <MobileLink title="Tutoriais" desc="Passo a passo" />
                <MobileLink title="Blog" desc="Artigos recentes" />
              </MobileAccordion>

              <MobileAccordion title="Empresa" icon="business">
                <MobileLink title="Sobre Nós" />
                <MobileLink title="Carreiras" />
              </MobileAccordion>

              <div className="mt-8 pt-6 border-t border-gray-100 space-y-4">
                <Link href="#" className="flex items-center justify-between p-4 rounded-xl bg-white border border-gray-100 font-bold text-gray-800">
                  Planos e Preços
                  <span className="material-symbols-outlined">chevron_right</span>
                </Link>
                <Link href="#" className="flex items-center justify-between p-4 rounded-xl bg-white border border-gray-100 font-bold text-gray-800">
                  Fale Conosco
                  <span className="material-symbols-outlined">chevron_right</span>
                </Link>
              </div>

              <div className="mt-8">
                <button className="w-full bg-[#B6192E] text-white py-4 rounded-xl font-bold text-lg shadow-xl shadow-red-900/10 active:scale-[0.98] transition-transform">
                  Acessar Account
                </button>
                <p className="text-center text-gray-300 text-xs mt-6">Horazion Group © 2024</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* =======================
          MEGA MENUS (DESKTOP)
      ======================= */}

      {/* ECOSSISTEMA */}
      <MegaMenu
        isOpen={open === "eco"}
        onHover={() => handleMouseEnter("eco")} 
        onLeave={handleMouseLeave}
        onClose={handleCloseAll}
        title="O Ecossistema"
        message="Uma rede interconectada de tecnologia projetada para impulsionar o futuro."
        highlights={["Integração nativa", "Single Sign-On", "APIs abertas"]}
        linkText="Explorar Ecossistema"
        footer="HORAZION GROUP · ECOSYSTEM"
      >
        <div className="grid grid-cols-2 gap-5 h-full content-start">
          <Card icon="school" title="For Education" desc="Suíte completa de ferramentas LMS e gestão acadêmica." badge="LÍDER" />
          <Card icon="rocket_launch" title="For Startups" desc="Programa de aceleração técnica e créditos." badge="NOVO" />
          <Card icon="corporate_fare" title="For Enterprises" desc="Treinamento corporativo e onboarding." />
          <Card icon="public" title="Global Partners" desc="Rede global de parceiros certificados." />
        </div>
        <div className="mt-8 pt-6 border-t border-gray-100 grid grid-cols-2 gap-4">
          <Extra icon="campaign" title="Seja um Parceiro" desc="Expanda seus negócios." />
          <Extra icon="cast_for_education" title="Casos de Sucesso" desc="Quem confia na Horazion." />
        </div>
      </MegaMenu>

      {/* SOLUÇÕES */}
      <MegaMenu
        isOpen={open === "sol"}
        onHover={() => handleMouseEnter("sol")} 
        onLeave={handleMouseLeave}
        onClose={handleCloseAll}
        title="Nossas Soluções"
        message="Produtos modulares e inteligentes que se adaptam às suas necessidades."
        highlights={["IA Generativa", "Adaptativo (TRI)", "Gamificação"]}
        linkText="Ver Catálogo"
        footer="HORAZION GROUP · PRODUCTS"
      >
        <div className="grid grid-cols-3 gap-4">
          <Card icon="edit_note" title="Horazion Write" desc="Correção automática de redações." badge="IA 2.0" />
          <Card icon="quiz" title="Horazion Test" desc="Gerador de simulados e avaliações." />
          <Card icon="play_circle" title="Horazion Play" desc="Streaming educacional interativo." />
          <Card icon="account_tree" title="Horazion Create" desc="Mapas mentais e flashcards." />
          <Card icon="library_books" title="Horazion Library" desc="Acervo digital licenciado." />
          <Card icon="sports_esports" title="Horazion Games" desc="Gamificação do ensino." />
        </div>
        <div className="mt-8 pt-6 border-t border-gray-100 flex justify-between">
           <Extra icon="auto_awesome" title="Roadmap" desc="Futuro." />
           <Extra icon="science" title="Labs" desc="Beta tests." />
           <Extra icon="arrow_forward" title="Marketplace" desc="Ver tudo." />
        </div>
      </MegaMenu>

      {/* RECURSOS */}
      <MegaMenu
        isOpen={open === "rec"}
        onHover={() => handleMouseEnter("rec")} 
        onLeave={handleMouseLeave}
        onClose={handleCloseAll}
        title="Recursos"
        message="Guias, documentação e suporte para você ir além."
        highlights={["Docs Técnicas", "Suporte 24/7", "Status Page"]}
        linkText="Developer Hub"
        footer="HORAZION GROUP · RESOURCES"
      >
        <div className="grid grid-cols-2 gap-5">
          <Card icon="description" title="Documentação" desc="Guias de integração e APIs." />
          <Card icon="school" title="Horazion Academy" desc="Cursos e certificações." badge="GRÁTIS" />
          <Card icon="support_agent" title="Central de Ajuda" desc="Suporte humano especializado." />
          <Card icon="monitor_heart" title="Status" desc="Monitoramento em tempo real." />
        </div>
        <div className="mt-8 pt-6 border-t border-gray-100">
          <Extra icon="forum" title="Comunidade" desc="Fórum de discussão." />
        </div>
      </MegaMenu>

      {/* EMPRESA */}
      <MegaMenu
        isOpen={open === "emp"}
        onHover={() => handleMouseEnter("emp")} 
        onLeave={handleMouseLeave}
        onClose={handleCloseAll}
        title="Institucional"
        message="Nossa cultura, liderança e compromisso com o futuro da educação."
        highlights={["Global", "ESG", "Inovação"]}
        linkText="Sobre Nós"
        footer="HORAZION GROUP · COMPANY"
      >
        <div className="grid grid-cols-2 gap-5">
          <Card icon="history_edu" title="História" desc="Nossa jornada até aqui." />
          <Card icon="diversity_3" title="Cultura" desc="Valores e pessoas." />
          <Card icon="policy" title="Governança" desc="Transparência e compliance." />
          <Card icon="work_outline" title="Carreiras" desc="Trabalhe conosco." badge="VAGAS" />
        </div>
        <div className="mt-8 pt-6 border-t border-gray-100 grid grid-cols-2 gap-4">
          <Extra icon="newspaper" title="Imprensa" desc="Mídia Kit." />
          <Extra icon="contact_mail" title="Contato" desc="Fale conosco." />
        </div>
      </MegaMenu>

      {/* PLATAFORMA */}
      <MegaMenu
        isOpen={open === "plat"}
        onHover={() => handleMouseEnter("plat")} 
        onLeave={handleMouseLeave}
        onClose={handleCloseAll}
        title="Plataforma"
        message="Infraestrutura robusta, segura e escalável."
        highlights={["SLA 99.9%", "ISO 27001", "Criptografia"]}
        linkText="Arquitetura"
        footer="HORAZION GROUP · CORE"
      >
        <div className="grid grid-cols-3 gap-4">
          <Card icon="fingerprint" title="Identity" desc="SSO e gestão de identidades." badge="CORE" />
          <Card icon="psychology" title="Neural IA" desc="Engine de IA proprietária." badge="AI" />
          <Card icon="dns" title="Cloud" desc="Infraestrutura multi-cloud." />
        </div>
        <div className="mt-8 pt-6 border-t border-gray-100 flex gap-6">
          <Extra icon="lock" title="Segurança" desc="Whitepaper." />
          <Extra icon="api" title="API" desc="Referência." />
        </div>
      </MegaMenu>

      {/* PREÇOS */}
      <MegaMenu
        isOpen={open === "precos"}
        onHover={() => handleMouseEnter("precos")} 
        onLeave={handleMouseLeave}
        onClose={handleCloseAll}
        title="Planos"
        message="Modelos flexíveis para cada tamanho de operação."
        highlights={["Freemium", "Educacional", "Enterprise"]}
        linkText="Comparar"
        footer="HORAZION GROUP · PRICING"
      >
        <div className="grid grid-cols-3 gap-4">
          <Card icon="diamond_shine" title="Freemiun" desc="limitado com anúncios" badge="INDIVIDUAL" />
          <Card icon="diamond" title="Premiun" desc="Mais funções sem anúncios" badge="INDIVIDUAL" />
          <Card icon="crown" title="Pro" desc="Sem restrições." badge="INDIVIDUAL" />
        </div>
        <div className="mt-8 pt-6 border-t border-gray-100">
           <Extra icon="calculate" title="Calculadora" desc="Simule ROI." />
           <Extra icon="domain" title="Schools" desc="Para instituições." />
           <Extra icon="apartment" title="Enterprise" desc="Grandes corporações." />
        </div>
      </MegaMenu>

      {/* NOVO: CONTEÚDOS */}
      <MegaMenu
        isOpen={open === "cont"}
        onHover={() => handleMouseEnter("cont")} 
        onLeave={handleMouseLeave}
        onClose={handleCloseAll}
        title="Conteúdos & Aprenda"
        message="Materiais exclusivos para você dominar a plataforma e evoluir profissionalmente."
        highlights={["Academy Gratuita", "Webinars ao Vivo", "E-books"]}
        linkText="Acessar Blog"
        footer="HORAZION GROUP · KNOWLEDGE CENTER"
      >
        <div className="grid grid-cols-3 gap-4">
          <Card icon="school" title="Horazion Academy" desc="Cursos com certificação oficial para professores e gestores." badge="NOVO" />
          <Card icon="play_lesson" title="Tutoriais em Vídeo" desc="Passo a passo visual para configurar e usar nossas ferramentas." />
          <Card icon="article" title="Artigos do Blog" desc="Tendências em EdTech, IA na educação e gestão escolar." />
          <Card icon="podcasts" title="Podcast" desc="Conversas com líderes da educação mundial." />
          <Card icon="cases" title="Cases de Sucesso" desc="Histórias reais de transformação digital em escolas." />
          <Card icon="download" title="Materiais Ricos" desc="E-books, whitepapers e planilhas para download." />
        </div>
        <div className="mt-8 pt-6 border-t border-gray-100 flex gap-6">
           <Extra icon="calendar_month" title="Agenda de Eventos" desc="Webinars e workshops." />
           <Extra icon="groups" title="Comunidade" desc="Troque experiências." />
        </div>
      </MegaMenu>

      {/* ACCOUNT */}
      <MegaMenu
        isOpen={open === "acc"}
        onHover={() => handleMouseEnter("acc")} 
        onLeave={handleMouseLeave}
        onClose={handleCloseAll}
        title="Horazion ID"
        message="Uma única conta, infinitas possibilidades."
        highlights={["Biometria", "Painel Unificado", "Segurança"]}
        linkText="Dashboard"
        footer="HORAZION GROUP · IDENTITY"
      >
        <div className="grid grid-cols-2 gap-5">
          <div className="col-span-2 bg-horazion-red rounded-2xl p-6 text-white flex justify-between items-center shadow-lg">
            <div>
               <h4 className="font-bold text-white">Bem-vindo de volta</h4>
               <p className="text-sm text-white mt-1">Gerencie seu Horazion Account.</p>
            </div>
            <button className="bg-white text-black px-5 py-2 rounded-xl font-bold text-sm hover:bg-gray-200 transition">Login</button>
          </div>
          
          <Card icon="person_add" title="Criar conta" desc="Comece grátis." badge="RÁPIDO" />
          <Card icon="account_circle" title="Gerenciar contas" desc="Acessar Horazion Account" />
        </div>
        <div className="mt-6 pt-4 border-t border-gray-100">
          <Extra icon="help" title="Ajuda" desc="Recuperar acesso." />
          <Extra icon="badge" title="Dados" desc="Saiba como seus dados são processados" />
        </div>
      </MegaMenu>
    </>
  );
}