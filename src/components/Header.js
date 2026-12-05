import React, { useEffect, useState } from "react";
import { ORCAMENTO_LINK } from "../data/conteudo";

const LINKS = [
  { href: "#ambientes", rotulo: "Ambientes" },
  { href: "#como-funciona", rotulo: "Como funciona" },
  { href: "#contato", rotulo: "Contato" },
];

function Header() {
  const [aberto, setAberto] = useState(false);

  useEffect(() => {
    if (!aberto) return undefined;
    const tecla = (e) => {
      if (e.key === "Escape") setAberto(false);
    };
    // Fecha o menu se a tela passar para a versão desktop.
    const mudou = () => window.innerWidth >= 900 && setAberto(false);
    document.addEventListener("keydown", tecla);
    window.addEventListener("resize", mudou);
    return () => {
      document.removeEventListener("keydown", tecla);
      window.removeEventListener("resize", mudou);
    };
  }, [aberto]);

  const fechar = () => setAberto(false);

  return (
    <header className="topo" data-aberto={aberto}>
      <div className="container topo-interno">
        <a href="#inicio" className="marca" onClick={fechar}>
          <span className="marca-nome">Arte &amp; Estilo</span>
          <span className="marca-sub">Marcenaria</span>
        </a>

        <button
          type="button"
          className="menu-botao"
          aria-expanded={aberto}
          aria-controls="menu-principal"
          aria-label={aberto ? "Fechar menu" : "Abrir menu"}
          onClick={() => setAberto((v) => !v)}
        >
          <span className="menu-barras" aria-hidden="true" />
        </button>

        <nav id="menu-principal" className="menu" aria-label="Navegação principal">
          <ul>
            {LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={fechar}>
                  {l.rotulo}
                </a>
              </li>
            ))}
          </ul>
          <span className="menu-divisor" aria-hidden="true" />
          <a className="btn btn-primario" {...ORCAMENTO_LINK} onClick={fechar}>
            Pedir orçamento
          </a>
        </nav>
      </div>
    </header>
  );
}

export default Header;
