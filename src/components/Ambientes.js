import React, { useCallback, useState } from "react";
import { AMBIENTES, ORCAMENTO_LINK } from "../data/conteudo";
import Modal from "./Modal";
import { Seta } from "./Icones";

function Ambientes() {
  const [ativo, setAtivo] = useState(null);
  const fechar = useCallback(() => setAtivo(null), []);
  const amb = AMBIENTES.find((a) => a.id === ativo);

  return (
    <section id="ambientes" className="ambientes" aria-labelledby="ambientes-titulo">
      <div className="container">
        <h2 id="ambientes-titulo" className="titulo-secao com-traco">
          Marcenaria <em>para cada ambiente</em>
        </h2>

        <ul className="ambientes-lista">
          {AMBIENTES.map((a) => (
            <li key={a.id}>
              <button
                type="button"
                className="ambiente-card"
                aria-haspopup="dialog"
                aria-label={`${a.nome}: ver ambiente`}
                onClick={() => setAtivo(a.id)}
              >
                <span className="ambiente-foto">
                  <img src={a.thumb} alt={a.alt} width="720" height="540" loading="lazy" decoding="async" />
                </span>
                <span className="etiqueta">
                  {a.nome} <Seta />
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <Modal aberto={Boolean(amb)} aoFechar={fechar} tituloId="ambiente-modal-titulo" className="modal-ambiente">
        {amb && (
          <>
            <img className="modal-imagem" src={amb.full} alt={amb.alt} width="1400" height="1050" />
            <div className="modal-texto">
              <h3 id="ambiente-modal-titulo">{amb.nome}</h3>
              <p>{amb.descricao}</p>
              <a className="btn btn-primario" {...ORCAMENTO_LINK}>
                Pedir orçamento
              </a>
            </div>
          </>
        )}
      </Modal>
    </section>
  );
}

export default Ambientes;
