import React from "react";
import { HERO, ORCAMENTO_LINK } from "../data/conteudo";
import { Seta } from "./Icones";

function Hero() {
  return (
    <section id="inicio" className="hero" aria-labelledby="hero-titulo">
      <div className="container hero-interno">
        <div className="hero-texto">
          <h1 id="hero-titulo">
            Móveis que vestem <span className="destaque">a casa.</span>
          </h1>
          <p>
            Projetos sob medida, com design autoral, funcionalidade e acabamento impecável para todos os
            ambientes.
          </p>
          <div className="hero-acoes">
            <a className="btn btn-primario" {...ORCAMENTO_LINK}>
              Pedir orçamento
            </a>
            <a className="btn btn-contorno" href="#ambientes">
              Explorar ambientes <Seta />
            </a>
          </div>
        </div>
      </div>

      <div className="hero-foto">
        <img
          src={HERO.src}
          srcSet={HERO.srcSet}
          sizes="(min-width: 900px) 66vw, 100vw"
          alt={HERO.alt}
          width="1800"
          height="1200"
          fetchPriority="high"
          decoding="async"
        />
        <svg className="hero-linha" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <line x1="20" y1="0" x2="0" y2="100" vectorEffect="non-scaling-stroke" />
        </svg>
      </div>

      <svg className="hero-transicao" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 80 L0 74 C 420 74 760 60 1080 32 C 1220 20 1340 8 1440 0 L1440 80 Z" />
      </svg>
    </section>
  );
}

export default Hero;
