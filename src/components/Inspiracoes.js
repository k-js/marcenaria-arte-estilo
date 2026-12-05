import React, { useCallback, useState } from "react";
import { INSPIRACOES } from "../data/conteudo";
import Modal from "./Modal";
import { Seta, SetaEsquerda } from "./Icones";

function Inspiracoes() {
  const [indice, setIndice] = useState(null);
  const fechar = useCallback(() => setIndice(null), []);
  const total = INSPIRACOES.length;
  const anterior = () => setIndice((i) => (i - 1 + total) % total);
  const proximo = () => setIndice((i) => (i + 1) % total);
  const item = indice === null ? null : INSPIRACOES[indice];

  const tecla = (e) => {
    if (e.key === "ArrowLeft") anterior();
    if (e.key === "ArrowRight") proximo();
  };

  return (
    <section id="inspiracoes" className="inspiracoes" aria-labelledby="inspiracoes-titulo">
      <div className="container">
        <div className="inspiracoes-cabecalho">
          <h2 id="inspiracoes-titulo" className="titulo-secao">
            Inspirações
          </h2>
          <p>Ideias de marcenaria sob medida para transformar a sua casa.</p>
        </div>

        <ul className="inspiracoes-lista">
          {INSPIRACOES.map((f, i) => (
            <li key={f.id}>
              <button type="button" className="inspiracao" aria-haspopup="dialog"
                aria-label={`${f.nome}: ampliar foto`}
                onClick={() => setIndice(i)}
              >
                <img src={f.thumb} alt={f.alt} width="720" height="460" loading="lazy" decoding="async" />
                <span className="etiqueta">
                  {f.nome} <Seta />
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <Modal aberto={item !== null} aoFechar={fechar} tituloId="inspiracao-titulo" className="modal-galeria" onKeyDown={tecla}>
        {item && (
          <>
            <figure className="galeria-figura">
              <img src={item.full} alt={item.alt} />
              <figcaption>
                <span id="inspiracao-titulo">{item.nome}</span>
                <span className="galeria-contador">
                  {indice + 1} / {total}
                </span>
              </figcaption>
            </figure>
            <button type="button" className="galeria-nav galeria-anterior" onClick={anterior} aria-label="Foto anterior">
              <SetaEsquerda />
            </button>
            <button type="button" className="galeria-nav galeria-proxima" onClick={proximo} aria-label="Próxima foto">
              <Seta />
            </button>
          </>
        )}
      </Modal>
    </section>
  );
}

export default Inspiracoes;
