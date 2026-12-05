import React from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Ambientes from "./components/Ambientes";
import Explorador from "./components/Explorador";
import Comercial from "./components/Comercial";
import Inspiracoes from "./components/Inspiracoes";
import ChamadaFinal from "./components/ChamadaFinal";
import Footer from "./components/Footer";
import "./styles/site.css";

function App() {
  return (
    <>
      <a className="pular" href="#conteudo">
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo">
        <Hero />
        <Ambientes />
        <Explorador />
        <Comercial />
        <Inspiracoes />
        <ChamadaFinal />
      </main>
      <Footer />
    </>
  );
}

export default App;
