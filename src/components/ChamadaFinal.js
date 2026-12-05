import React from "react";
import { CTA_IMG, ORCAMENTO_LINK } from "../data/conteudo";
import { Seta } from "./Icones";

function ChamadaFinal() {
  return (
    <section id="contato" className="chamada" aria-labelledby="chamada-titulo">
      <div className="chamada-foto" aria-hidden="true">
        <img src={CTA_IMG.src} alt={CTA_IMG.alt} width="900" height="420" loading="lazy" decoding="async" />
      </div>
      <div className="container chamada-interno">
        <div className="chamada-texto">
          <h2 id="chamada-titulo">Vamos planejar seu espaço?</h2>
          <p>
            Conte com a Arte &amp; Estilo para criar móveis sob medida que unem design, funcionalidade e o seu
            estilo.
          </p>
        </div>
        <a className="btn btn-primario btn-grande" {...ORCAMENTO_LINK}>
          Pedir orçamento <Seta />
        </a>
      </div>
    </section>
  );
}

export default ChamadaFinal;
