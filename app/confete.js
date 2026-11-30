"use client";

import dynamic from "next/dynamic";
import { useState, useSyncExternalStore } from "react";

// Carrega o react-confetti sob demanda, fora do bundle inicial da página.
const Confetti = dynamic(() => import("react-confetti"), { ssr: false });

const CONSULTA_MOVIMENTO_REDUZIDO = "(prefers-reduced-motion: reduce)";

function assinarRedimensionamento(aoMudar) {
  window.addEventListener("resize", aoMudar);
  return () => window.removeEventListener("resize", aoMudar);
}

function assinarMovimentoReduzido(aoMudar) {
  const consulta = window.matchMedia(CONSULTA_MOVIMENTO_REDUZIDO);
  consulta.addEventListener("change", aoMudar);
  return () => consulta.removeEventListener("change", aoMudar);
}

const lerLargura = () => window.innerWidth;
const lerAltura = () => window.innerHeight;
const lerMovimentoReduzido = () =>
  window.matchMedia(CONSULTA_MOVIMENTO_REDUZIDO).matches;

// No servidor não existe janela: nada é renderizado até a hidratação.
const semValorNoServidor = () => null;

export default function Confete() {
  const [concluido, setConcluido] = useState(false);

  // Depois que a animação termina, desmonta o canvas e remove os listeners.
  if (concluido) return null;

  return <ConfeteAnimado aoConcluir={() => setConcluido(true)} />;
}

function ConfeteAnimado({ aoConcluir }) {
  const largura = useSyncExternalStore(
    assinarRedimensionamento,
    lerLargura,
    semValorNoServidor,
  );
  const altura = useSyncExternalStore(
    assinarRedimensionamento,
    lerAltura,
    semValorNoServidor,
  );
  const movimentoReduzido = useSyncExternalStore(
    assinarMovimentoReduzido,
    lerMovimentoReduzido,
    semValorNoServidor,
  );

  // Respeita quem prefere menos animações (e poupa CPU nesses dispositivos).
  if (largura === null || movimentoReduzido !== false) return null;

  return (
    <Confetti
      width={largura}
      height={altura}
      recycle={false}
      numberOfPieces={500}
      onConfettiComplete={aoConcluir}
      style={{ position: "fixed", inset: 0, pointerEvents: "none" }}
    />
  );
}
