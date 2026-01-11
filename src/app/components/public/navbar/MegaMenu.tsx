"use client";

import { AnimatePresence, motion } from "framer-motion";
import React from "react";

interface MegaMenuProps {
  isOpen: boolean;
  onHover: () => void;
  onLeave: () => void;
  onClose: () => void;
  title: string;
  message: string;
  highlights?: string[];
  linkText?: string;
  footer?: string;
  children: React.ReactNode;
}

export const MegaMenu = ({
  isOpen,
  onHover,
  onLeave,
  onClose,
  title,
  message,
  highlights,
  linkText,
  footer,
  children,
}: MegaMenuProps) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* BACKDROP INTERATIVO */}
          <div
            className="fixed inset-0 z-[550] bg-transparent"
            onMouseEnter={onLeave}
            onClick={onClose}
          />

          {/* CONTAINER */}
          <motion.div
            initial={{ opacity: 0, y: 8, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: 6, x: "-50%" }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            onMouseEnter={onHover}
            onMouseLeave={onLeave}
            className="
              fixed
              top-[105px] /* AJUSTE: Subiu para ficar mais perto da nav (era 120px) */
              left-1/2
              z-[600]
              w-[96%]
              max-w-[1240px]
            "
          >
            <div
              className="
                bg-white
                rounded-[32px]
                border border-gray-100/80
                shadow-[0_30px_60px_-15px_rgba(0,0,0,0.08)]
                overflow-hidden
                flex
                h-[520px] /* AJUSTE: Altura reduzida para não cortar na tela (era 600px) */
              "
            >
              {/* ESQUERDA (VERMELHO) - COM SCROLL */}
              <div
                className="
                  w-[30%]
                  bg-[#B6192E]
                  p-10
                  flex
                  flex-col
                  relative
                  text-white
                  overflow-y-auto
                  /* CUSTOM SCROLLBAR (White Theme) */
                  [&::-webkit-scrollbar]:w-1.5
                  [&::-webkit-scrollbar-track]:bg-transparent
                  [&::-webkit-scrollbar-thumb]:bg-white/20
                  [&::-webkit-scrollbar-thumb]:rounded-full
                  hover:[&::-webkit-scrollbar-thumb]:bg-white/30
                "
              >
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-bl-[100px] pointer-events-none" />

                <div className="relative z-10 flex flex-col min-h-full justify-between">
                  <div>
                    <h3 className="text-2xl font-bold tracking-tight mb-5 leading-tight text-white">
                      {title}
                    </h3>
                    <p className="text-sm leading-relaxed opacity-90 font-medium text-red-50 mb-6">
                      {message}
                    </p>
                    {highlights && (
                      <div className="space-y-3 mb-6">
                        <p className="text-[10px] font-bold uppercase tracking-widest opacity-60 border-b border-white/20 text-white pb-2">
                          Destaques
                        </p>
                        <ul className="space-y-2.5">
                          {highlights.map((item, idx) => (
                            <li key={idx} className="flex items-start gap-3 text-sm font-medium opacity-95">
                              <span className="material-symbols-outlined text-base bg-white/20 rounded-full p-0.5 mt-[-1px]">
                                check
                              </span>
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  <div>
                    {linkText && (
                      <button className="group flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-white hover:bg-white/10 p-3 -ml-3 rounded-xl transition-all w-full mt-4">
                        <span className="border-b border-white/50 pb-0.5 group-hover:border-white transition">
                          {linkText}
                        </span>
                        <span className="material-symbols-outlined text-base group-hover:translate-x-2 transition-transform">
                          arrow_right_alt
                        </span>
                      </button>
                    )}
                    <div className="mt-5 pt-5 border-t border-white/10">
                      <span className="flex items-center gap-2 text-[9px] uppercase tracking-widest opacity-60 text-white">
                        {footer}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* DIREITA (CONTEÚDO WHITE) - COM SCROLL */}
              <div 
                className="
                  w-[70%] 
                  bg-white 
                  p-8
                  overflow-y-auto
                  /* CUSTOM SCROLLBAR (Grey Theme) */
                  [&::-webkit-scrollbar]:w-2
                  [&::-webkit-scrollbar-track]:bg-transparent
                  [&::-webkit-scrollbar-thumb]:bg-gray-100
                  [&::-webkit-scrollbar-thumb]:rounded-full
                  hover:[&::-webkit-scrollbar-thumb]:bg-gray-200
                "
              >
                {children}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};