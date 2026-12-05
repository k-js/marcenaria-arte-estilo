import React from "react";

export function Seta({ className = "" }) {
  return (
    <svg className={`icone ${className}`} viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" focusable="false">
      <path d="M3 10h13M11 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function SetaEsquerda({ className = "" }) {
  return (
    <svg className={`icone ${className}`} viewBox="0 0 20 20" width="22" height="22" aria-hidden="true" focusable="false">
      <path d="M17 10H4M9 5l-5 5 5 5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Fechar() {
  return (
    <svg className="icone" viewBox="0 0 20 20" width="22" height="22" aria-hidden="true" focusable="false">
      <path d="M5 5l10 10M15 5L5 15" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}
