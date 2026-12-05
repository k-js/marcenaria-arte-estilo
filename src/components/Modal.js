import React, { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { Fechar } from "./Icones";

const FOCAVEIS =
  'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])';

// Diálogo acessível: prende o foco, fecha com Esc ou clique no fundo e devolve o foco ao gatilho.
function Modal({ aberto, aoFechar, tituloId, className = "", children, onKeyDown }) {
  const ref = useRef(null);
  const fecharRef = useRef(aoFechar);
  const teclaRef = useRef(onKeyDown);
  fecharRef.current = aoFechar;
  teclaRef.current = onKeyDown;

  useEffect(() => {
    if (!aberto) return undefined;
    const anterior = document.activeElement;
    const no = ref.current;
    const inicial = no.querySelector("[data-autofocus]") || no.querySelector(FOCAVEIS);
    if (inicial) inicial.focus();

    const tecla = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        fecharRef.current();
        return;
      }
      if (e.key === "Tab") {
        const itens = Array.from(no.querySelectorAll(FOCAVEIS));
        if (!itens.length) return;
        const primeiro = itens[0];
        const ultimo = itens[itens.length - 1];
        if (e.shiftKey && document.activeElement === primeiro) {
          e.preventDefault();
          ultimo.focus();
        } else if (!e.shiftKey && document.activeElement === ultimo) {
          e.preventDefault();
          primeiro.focus();
        }
        return;
      }
      if (teclaRef.current) teclaRef.current(e);
    };

    document.addEventListener("keydown", tecla);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", tecla);
      document.body.style.overflow = overflow;
      if (anterior && typeof anterior.focus === "function") anterior.focus();
    };
  }, [aberto]);

  if (!aberto) return null;

  return createPortal(
    <div
      className="modal-fundo"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) aoFechar();
      }}
    >
      <div ref={ref} role="dialog" aria-modal="true" aria-labelledby={tituloId} className={`modal ${className}`}>
        <button type="button" className="modal-fechar" onClick={aoFechar} aria-label="Fechar" data-autofocus>
          <Fechar />
        </button>
        {children}
      </div>
    </div>,
    document.body
  );
}

export default Modal;
