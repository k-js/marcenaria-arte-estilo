import React, { useRef, useState } from "react";
import { EXPLORAR } from "../data/conteudo";

const { foto, detalhes } = EXPLORAR;

function Explorador() {
  const [ativo, setAtivo] = useState(detalhes[0].id);
  const abasRef = useRef({});
  const atual = detalhes.find((d) => d.id === ativo);

  const teclaAbas = (e) => {
    const i = detalhes.findIndex((d) => d.id === ativo);
    let prox = null;
    if (e.key === "ArrowRight") prox = (i + 1) % detalhes.length;
    else if (e.key === "ArrowLeft") prox = (i - 1 + detalhes.length) % detalhes.length;
    else if (e.key === "Home") prox = 0;
    else if (e.key === "End") prox = detalhes.length - 1;
    if (prox === null) return;
    e.preventDefault();
    const id = detalhes[prox].id;
    setAtivo(id);
    abasRef.current[id]?.focus();
  };

  return (
    <section id="como-funciona" className="explorar" aria-labelledby="explorar-titulo">
      <div className="container">
        <div className="explorar-cabecalho">
          <h2 id="explorar-titulo" className="titulo-secao">
            Explore o móvel
          </h2>
          <span className="traco" aria-hidden="true" />
          <p id="explorar-instrucao">Clique nos pontos do móvel e conheça os detalhes que fazem a diferença.</p>
        </div>

        <div className="explorar-grade">
          <figure className="explorar-foto">
            <img
              src={foto.src}
              srcSet={foto.srcSet}
              sizes="(min-width: 900px) 60vw, 100vw"
              alt={foto.alt}
              width={foto.width}
              height={foto.height}
              loading="lazy"
              decoding="async"
            />
            {detalhes.map((d) => (
              <span key={d.id} className="ponto" style={{ left: `${d.x}%`, top: `${d.y}%` }} data-ativo={d.id === ativo}>
                <span className="ponto-alvo" aria-hidden="true" />
                <button
                  type="button"
                  className="ponto-botao"
                  aria-pressed={d.id === ativo}
                  aria-controls="explorar-painel"
                  aria-label={`Ponto ${d.numero}: ${d.aba} (${d.ponto})`}
                  onClick={() => setAtivo(d.id)}
                >
                  {d.numero}
                </button>
              </span>
            ))}
          </figure>

          <div className="explorar-painel-caixa">
            <div className="abas" role="tablist" aria-label="Detalhes do móvel" onKeyDown={teclaAbas}>
              {detalhes.map((d) => (
                <button
                  key={d.id}
                  ref={(el) => {
                    abasRef.current[d.id] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`aba-${d.id}`}
                  aria-selected={d.id === ativo}
                  aria-controls="explorar-painel"
                  tabIndex={d.id === ativo ? 0 : -1}
                  className="aba"
                  onClick={() => setAtivo(d.id)}
                >
                  {d.aba}
                </button>
              ))}
            </div>

            <div
              id="explorar-painel"
              role="tabpanel"
              aria-labelledby={`aba-${atual.id}`}
              aria-live="polite"
              className="explorar-painel"
              tabIndex={0}
            >
              {/* As três fotos ficam carregadas e empilhadas para a troca ser imediata. */}
              <div className="painel-imagens">
                {detalhes.map((d) => (
                  <img
                    key={d.id}
                    src={d.imagem}
                    alt={d.id === ativo ? d.alt : ""}
                    aria-hidden={d.id !== ativo}
                    data-ativo={d.id === ativo}
                    width="800"
                    height="420"
                    loading="lazy"
                    decoding="async"
                  />
                ))}
              </div>
              <div className="painel-conteudo" key={atual.id}>
                <h3>{atual.titulo}</h3>
                <p>{atual.descricao}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Explorador;
