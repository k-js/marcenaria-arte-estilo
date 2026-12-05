// Conteúdo e contatos centralizados da página.
// Os contatos são os mesmos que já estavam publicados no site (página Contato antiga).

const img = (nome) => `${process.env.PUBLIC_URL}/images/site/${nome}`;

export const CONTATO = {
  telefone: "+55 (11) 95925-4021",
  telefoneHref: "tel:+5511959254021",
  email: "arteestilo40@gmail.com",
  endereco: "Av. Marechal João Batista Mascarenhas de Moraes, 1480 - Osasco, São Paulo",
  instagram: "https://www.instagram.com/arteestilo3/",
};

// Canal único de orçamento usado em todos os botões da página: WhatsApp do número já publicado no site.
export const WHATSAPP_NUMERO = "5511959254021";
const mensagem = "Olá, Arte & Estilo! Gostaria de um orçamento de marcenaria sob medida.";

export const ORCAMENTO_HREF = `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(mensagem)}`;

// Propriedades comuns dos links de orçamento (abre o WhatsApp em nova aba/app).
export const ORCAMENTO_LINK = {
  href: ORCAMENTO_HREF,
  target: "_blank",
  rel: "noopener noreferrer",
};

export const HERO = {
  src: img("hero-cozinha-1800.webp"),
  srcSet: `${img("hero-cozinha-960.webp")} 960w, ${img("hero-cozinha-1800.webp")} 1800w`,
  alt: "Cozinha planejada com armários em madeira nogueira, ilha branca e quatro banquetas de madeira",
};

export const AMBIENTES = [
  {
    id: "cozinhas",
    nome: "Cozinhas",
    thumb: img("card-cozinhas-720.webp"),
    full: img("card-cozinhas-1400.webp"),
    alt: "Cozinha com cristaleira de vidro, painéis de madeira e bancada com banqueta verde",
    descricao:
      "Ilhas, cristaleiras e armários até o teto desenhados para o seu jeito de cozinhar. Ferragens com amortecimento e acabamentos que resistem ao uso diário.",
  },
  {
    id: "salas",
    nome: "Salas",
    thumb: img("card-salas-720.webp"),
    full: img("card-salas-1400.webp"),
    alt: "Sala de TV revestida em painéis de madeira com rack suspenso e sofá em L",
    descricao:
      "Painéis para TV, racks suspensos e nichos iluminados que escondem fios, organizam equipamentos e deixam a sala pronta para receber.",
  },
  {
    id: "closets",
    nome: "Closets",
    thumb: img("card-closets-720.webp"),
    full: img("card-closets-1400.webp"),
    alt: "Closet em madeira com cabideiros, prateleiras e iluminação de LED integrada",
    descricao:
      "Cabideiros, gaveteiros e prateleiras dimensionados para as suas peças, com iluminação de LED para encontrar tudo com facilidade.",
  },
];

// Coordenadas em % sobre a foto (proporção fixa 1,8:1), apontando para detalhes reais da imagem.
export const EXPLORAR = {
  foto: {
    src: img("explorar-sala-1600.webp"),
    srcSet: `${img("explorar-sala-900.webp")} 900w, ${img("explorar-sala-1600.webp")} 1600w`,
    alt: "Sala com painel ripado de madeira, painel central para TV, fita de LED embutida e rack suspenso com gavetas",
    width: 1600,
    height: 888,
  },
  detalhes: [
    {
      id: "acabamento",
      aba: "Acabamento",
      numero: 1,
      x: 14,
      y: 30,
      titulo: "Madeira natural",
      descricao: "Veio autêntico, textura sofisticada e durabilidade para um móvel atemporal.",
      imagem: img("detalhe-madeira-800.webp"),
      alt: "Textura de madeira marrom com veios naturais aparentes",
      ponto: "painel ripado de madeira",
    },
    {
      id: "ferragens",
      aba: "Ferragens",
      numero: 2,
      x: 54,
      y: 86,
      titulo: "Ferragens de qualidade",
      descricao:
        "Corrediças com fechamento suave e puxadores metálicos que abrem e fecham as gavetas sem esforço, por muitos anos.",
      imagem: img("detalhe-ferragens-800.webp"),
      alt: "Puxadores metálicos em portas de armário de madeira",
      ponto: "gavetas do rack",
    },
    {
      id: "iluminacao",
      aba: "Iluminação",
      numero: 3,
      x: 64,
      y: 63,
      titulo: "LED embutido",
      descricao:
        "Fita de LED em tom quente realça o veio da madeira e cria uma luz indireta aconchegante para a noite.",
      imagem: img("detalhe-iluminacao-800.webp"),
      alt: "Fita de LED quente iluminando o painel ripado acima do rack",
      ponto: "fita de LED sob o painel",
    },
  ],
};

export const COMERCIAL = {
  src: img("gaveta-1400.webp"),
  srcSet: `${img("gaveta-800.webp")} 800w, ${img("gaveta-1400.webp")} 1400w`,
  alt: "Close de gavetas internas em madeira sendo abertas em um balcão planejado",
};

export const INSPIRACOES = [
  {
    id: "home-office",
    nome: "Home office",
    thumb: img("insp-home-office-720.webp"),
    full: img("insp-home-office-1600.webp"),
    alt: "Home office com estante de nichos em madeira iluminados por LED e mesa de trabalho",
  },
  {
    id: "hall",
    nome: "Hall de entrada",
    thumb: img("insp-hall-720.webp"),
    full: img("insp-hall-1600.webp"),
    alt: "Hall de entrada com porta de madeira e parede revestida em ripas de madeira avermelhada",
  },
  {
    id: "closet",
    nome: "Closet",
    thumb: img("insp-closet-720.webp"),
    full: img("insp-closet-1600.webp"),
    alt: "Closet com painéis ripados de madeira, portas de vidro e iluminação quente",
  },
];

export const CTA_IMG = {
  src: img("cta-madeira-900.webp"),
  alt: "",
};
