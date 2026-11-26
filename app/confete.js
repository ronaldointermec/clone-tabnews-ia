"use client";

import dynamic from "next/dynamic";
import { startTransition, useEffect, useState } from "react";

// Carrega o react-confetti sob demanda, fora do bundle inicial da página.
const Confetti = dynamic(() => import("react-confetti"), { ssr: false });

export default function Confete() {
  const [tamanho, setTamanho] = useState(null);
  const [concluido, setConcluido] = useState(false);

  useEffect(() => {
    if (concluido) return;

    // Respeita quem prefere menos animações (e poupa CPU nesses dispositivos).
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    function lerTamanho() {
      return { largura: window.innerWidth, altura: window.innerHeight };
    }

    // Redimensionar a janela dispara muitos eventos seguidos: marca a
    // atualização como não urgente para não travar a interface.
    function aoRedimensionar() {
      startTransition(() => setTamanho(lerTamanho()));
    }

    setTamanho(lerTamanho());
    window.addEventListener("resize", aoRedimensionar);
    return () => window.removeEventListener("resize", aoRedimensionar);
  }, [concluido]);

  // Depois que a animação termina, desmonta o canvas e remove o listener.
  if (!tamanho || concluido) return null;

  return (
    <Confetti
      width={tamanho.largura}
      height={tamanho.altura}
      recycle={false}
      numberOfPieces={500}
      onConfettiComplete={() => setConcluido(true)}
      style={{ position: "fixed", inset: 0, pointerEvents: "none" }}
    />
  );
}
