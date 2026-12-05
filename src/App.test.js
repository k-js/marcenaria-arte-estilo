import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";
import { ORCAMENTO_HREF } from "./data/conteudo";

describe("Página Arte & Estilo", () => {
  test("renderiza seções na ordem do layout aprovado", () => {
    render(<App />);
    const titulos = screen.getAllByRole("heading", { level: 2 }).map((h) => h.textContent);
    expect(titulos).toEqual([
      "Marcenaria para cada ambiente",
      "Explore o móvel",
      "Sua casa funciona melhor quando o móvel é feito para ela.",
      "Inspirações",
      "Vamos planejar seu espaço?",
    ]);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Móveis que vestem a casa.");
  });

  test("navegação aponta para cards, explorador e chamada final", () => {
    render(<App />);
    const nav = screen.getByRole("navigation", { name: "Navegação principal" });
    expect(within(nav).getByRole("link", { name: "Ambientes" })).toHaveAttribute("href", "#ambientes");
    expect(within(nav).getByRole("link", { name: "Como funciona" })).toHaveAttribute("href", "#como-funciona");
    expect(within(nav).getByRole("link", { name: "Contato" })).toHaveAttribute("href", "#contato");
    expect(screen.getByRole("link", { name: /Explorar ambientes/ })).toHaveAttribute("href", "#ambientes");
    expect(screen.getByRole("region", { name: "Marcenaria para cada ambiente" })).toHaveAttribute("id", "ambientes");
    expect(screen.getByRole("region", { name: "Explore o móvel" })).toHaveAttribute("id", "como-funciona");
    expect(screen.getByRole("region", { name: "Vamos planejar seu espaço?" })).toHaveAttribute("id", "contato");
  });

  test("todos os botões de orçamento usam o mesmo canal", () => {
    render(<App />);
    const ctas = screen.getAllByRole("link", { name: /Pedir orçamento|Conversar sobre meu projeto/ });
    expect(ctas.length).toBe(4);
    ctas.forEach((a) => {
      expect(a).toHaveAttribute("href", ORCAMENTO_HREF);
      expect(a).toHaveAttribute("target", "_blank");
      expect(a).toHaveAttribute("rel", "noopener noreferrer");
    });
    expect(ORCAMENTO_HREF).toMatch(/^https:\/\/wa\.me\/5511959254021\?text=/);
  });

  test("menu compacto abre e fecha", async () => {
    render(<App />);
    const botao = screen.getByRole("button", { name: "Abrir menu" });
    expect(botao).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(botao);
    expect(screen.getByRole("button", { name: "Fechar menu" })).toHaveAttribute("aria-expanded", "true");
    await userEvent.click(screen.getByRole("link", { name: "Ambientes" }));
    expect(screen.getByRole("button", { name: "Abrir menu" })).toHaveAttribute("aria-expanded", "false");
  });

  test("card de ambiente abre visualização com foto e descrição", async () => {
    render(<App />);
    await userEvent.click(screen.getByRole("button", { name: /Salas/ }));
    const dialogo = screen.getByRole("dialog", { name: "Salas" });
    expect(within(dialogo).getByRole("img")).toHaveAttribute("src", expect.stringContaining("card-salas-1400"));
    expect(dialogo).toHaveTextContent(/Painéis para TV/);
    await userEvent.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(screen.getByRole("button", { name: /Salas/ })).toHaveFocus();
  });

  test("explorador sincroniza pontos e abas", async () => {
    render(<App />);
    const abaAcabamento = screen.getByRole("tab", { name: "Acabamento" });
    expect(abaAcabamento).toHaveAttribute("aria-selected", "true");
    const painel = screen.getByRole("tabpanel");
    expect(within(painel).getByRole("heading")).toHaveTextContent("Madeira natural");
    expect(screen.getByRole("button", { name: /Ponto 1: Acabamento/ })).toHaveAttribute("aria-pressed", "true");

    await userEvent.click(screen.getByRole("button", { name: /Ponto 3: Iluminação/ }));
    expect(screen.getByRole("tab", { name: "Iluminação" })).toHaveAttribute("aria-selected", "true");
    expect(within(screen.getByRole("tabpanel")).getByRole("heading")).toHaveTextContent("LED embutido");
    expect(screen.getByRole("button", { name: /Ponto 3/ })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("button", { name: /Ponto 1/ })).toHaveAttribute("aria-pressed", "false");

    await userEvent.click(screen.getByRole("tab", { name: "Ferragens" }));
    expect(screen.getByRole("button", { name: /Ponto 2: Ferragens/ })).toHaveAttribute("aria-pressed", "true");

    // teclado nas abas
    screen.getByRole("tab", { name: "Ferragens" }).focus();
    await userEvent.keyboard("{ArrowRight}");
    expect(screen.getByRole("tab", { name: "Iluminação" })).toHaveFocus();
    expect(screen.getByRole("tab", { name: "Iluminação" })).toHaveAttribute("aria-selected", "true");
    await userEvent.keyboard("{Home}");
    expect(screen.getByRole("tab", { name: "Acabamento" })).toHaveAttribute("aria-selected", "true");
  });

  test("galeria de inspirações amplia e navega", async () => {
    render(<App />);
    await userEvent.click(screen.getByRole("button", { name: /Hall de entrada/ }));
    let dialogo = screen.getByRole("dialog", { name: "Hall de entrada" });
    expect(within(dialogo).getByRole("img")).toHaveAttribute("src", expect.stringContaining("insp-hall-1600"));
    await userEvent.click(within(dialogo).getByRole("button", { name: "Próxima foto" }));
    dialogo = screen.getByRole("dialog", { name: "Closet" });
    await userEvent.keyboard("{ArrowRight}");
    expect(screen.getByRole("dialog", { name: "Home office" })).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Fechar" }));
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  test("nenhuma imagem da galeria antiga é referenciada", () => {
    render(<App />);
    const imagens = [...screen.getAllByRole("img"), ...screen.getAllByRole("presentation", { hidden: true })];
    const srcs = imagens.map((i) => `${i.getAttribute("src")} ${i.getAttribute("srcset") || ""}`);
    srcs.forEach((s) => expect(s).not.toMatch(/\/images\/(a|c|d|f|q|w|home)\.jpeg/));
    srcs.forEach((s) => expect(s).toMatch(/\/images\/site\//));
  });
});
