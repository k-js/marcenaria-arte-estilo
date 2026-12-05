import React from "react";
import { FaEnvelope, FaInstagram, FaMapMarkerAlt, FaPhone, FaWhatsapp } from "react-icons/fa";
import { CONTATO, ORCAMENTO_LINK } from "../data/conteudo";

function Footer() {
  return (
    <footer className="rodape">
      <div className="container rodape-interno">
        <ul className="rodape-contatos">
          <li>
            <FaPhone aria-hidden="true" />
            <a href={CONTATO.telefoneHref}>{CONTATO.telefone}</a>
          </li>
          <li>
            <FaWhatsapp aria-hidden="true" />
            <a {...ORCAMENTO_LINK}>WhatsApp</a>
          </li>
          <li>
            <FaEnvelope aria-hidden="true" />
            <a href={`mailto:${CONTATO.email}`}>{CONTATO.email}</a>
          </li>
          <li>
            <FaInstagram aria-hidden="true" />
            <a href={CONTATO.instagram} target="_blank" rel="noopener noreferrer">
              @arteestilo3
            </a>
          </li>
          <li>
            <FaMapMarkerAlt aria-hidden="true" />
            <span>{CONTATO.endereco}</span>
          </li>
        </ul>
        <p className="rodape-legal">
          &copy; {new Date().getFullYear()} Marcenaria Arte &amp; Estilo. Todos os direitos reservados. Fotos
          ilustrativas: Unsplash.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
