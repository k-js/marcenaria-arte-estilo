import React from "react";
import { COMERCIAL, ORCAMENTO_LINK } from "../data/conteudo";

function Comercial() {
  return (
    <section className="comercial" aria-labelledby="comercial-titulo">
      <div className="container comercial-grade">
        <div className="comercial-foto">
          <img
            src={COMERCIAL.src}
            srcSet={COMERCIAL.srcSet}
            sizes="(min-width: 900px) 50vw, 100vw"
            alt={COMERCIAL.alt}
            width="1400"
            height="994"
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className="comercial-texto">
          <h2 id="comercial-titulo" className="titulo-secao">
            Sua casa funciona melhor quando o móvel <span className="destaque">é feito para ela.</span>
          </h2>
          <p>
            Aproveite cantos, organize o que você usa todos os dias e escolha acabamentos que combinam com a
            sua casa. Conte o que você precisa e vamos desenhar uma solução para o seu espaço.
          </p>
          <a className="btn btn-primario" {...ORCAMENTO_LINK}>
            Conversar sobre meu projeto
          </a>
        </div>
      </div>
    </section>
  );
}

export default Comercial;
