import type { Project } from '../core/types/project';

export const projectsData: Project[] = [
  {
    id: 'despacha-brasilia',
    title: { pt: 'Despacha, Brasília!', en: 'Despacha, Brasília!' },
    tagline: {
      pt: 'Jogo educativo 3D sobre como uma lei nasce no Brasil',
      en: 'A 3D educational game about how a law is made in Brazil',
    },
    description: {
      pt: 'Um jogo estilo Overcooked ambientado na Praça dos Três Poderes: você corre para despachar projetos de lei pelas etapas reais da tramitação constitucional antes que a paciência acabe. Tem modo carreira, com partidas de 3 minutos e barra de paciência, e modo estudo livre, para aprender cada etapa sem pressa.',
      en: 'An Overcooked-style game set in Praça dos Três Poderes: you rush to process bills through the real steps of constitutional procedure before patience runs out. It has a career mode, with 3-minute rounds and a patience bar, and a free study mode to learn each step at your own pace.',
    },
    highlights: [
      {
        pt: 'Modo carreira: partidas de 3 minutos com barra de paciência',
        en: 'Career mode: 3-minute rounds with a patience bar',
      },
      {
        pt: 'Modo estudo livre, sem relógio, para revisar cada etapa',
        en: 'Free study mode, no clock, to review each step',
      },
      {
        pt: 'Etapas reais da tramitação constitucional brasileira',
        en: 'Real steps of the Brazilian constitutional process',
      },
    ],
    featured: true,
    tags: [{ pt: 'Jogo 3D', en: '3D game' }, { pt: 'Educação', en: 'Education' }, { pt: 'Web', en: 'Web' }],
    image: '/images/despacha-brasilia.svg',
    imageAlt: {
      pt: 'Ilustração da Praça dos Três Poderes com as torres do Congresso',
      en: 'Illustration of Praça dos Três Poderes with the Congress towers',
    },
    liveUrl: 'https://undfavancabsb.vercel.app/',
  },
  {
    id: 'nexus-store',
    title: { pt: 'NEXUS Store', en: 'NEXUS Store' },
    tagline: {
      pt: 'E-commerce de tecnologia, do catálogo ao carrinho',
      en: 'A tech e-commerce store, from catalog to cart',
    },
    description: {
      pt: 'Loja virtual de produtos de tecnologia com busca, filtro por categorias, ordenação e carrinho de compras funcionando. São 6 produtos no catálogo, com a experiência completa de navegar, escolher e fechar a compra.',
      en: 'An online tech store with search, category filters, sorting and a working shopping cart. The catalog has 6 products, with the full experience of browsing, choosing and checking out.',
    },
    highlights: [
      { pt: 'Busca e filtro por categorias', en: 'Search and category filtering' },
      { pt: 'Ordenação por preço e nome', en: 'Sorting by price and name' },
      { pt: 'Carrinho de compras completo', en: 'Full shopping cart' },
    ],
    featured: true,
    tags: [{ pt: 'E-commerce', en: 'E-commerce' }, { pt: 'Web', en: 'Web' }, { pt: 'Carrinho', en: 'Cart' }],
    image: '/images/nexus-store.svg',
    imageAlt: {
      pt: 'Ilustração de vitrine de loja de tecnologia com produtos e carrinho',
      en: 'Illustration of a tech storefront with products and a cart',
    },
    liveUrl: 'https://lojalucas.vercel.app/',
  },
  {
    id: 'forumhub',
    title: { pt: 'ForumHub', en: 'ForumHub' },
    tagline: {
      pt: 'API REST de fórum com autenticação JWT',
      en: 'Forum REST API with JWT authentication',
    },
    description: {
      pt: 'API de um fórum de discussão construída com Java e Spring Boot. Tem cadastro e login com token JWT, criação de tópicos e respostas, e as regras de quem pode editar ou apagar o quê.',
      en: 'A discussion forum API built with Java and Spring Boot. It has sign-up and login with JWT tokens, topic and reply creation, and rules for who can edit or delete what.',
    },
    highlights: [
      { pt: 'Autenticação e autorização com JWT', en: 'Authentication and authorization with JWT' },
      { pt: 'CRUD completo de tópicos e respostas', en: 'Full CRUD for topics and replies' },
      { pt: 'Validações e tratamento de erros da API', en: 'API validation and error handling' },
    ],
    featured: false,
    tags: [{ pt: 'Java', en: 'Java' }, { pt: 'Spring Boot', en: 'Spring Boot' }, { pt: 'JWT', en: 'JWT' }, { pt: 'API REST', en: 'REST API' }],
    image: '/images/forumhub.jpg',
    imageAlt: { pt: 'Imagem do projeto ForumHub', en: 'Image of the ForumHub project' },
    githubUrl: 'https://github.com/lucassoneca/ForumHub-One',
  },
  {
    id: 'literalura',
    title: { pt: 'LiterAlura', en: 'LiterAlura' },
    tagline: {
      pt: 'Catálogo de livros com a API Gutendex',
      en: 'Book catalog powered by the Gutendex API',
    },
    description: {
      pt: 'Aplicação em Java e Spring que busca livros na API pública Gutendex, salva no PostgreSQL e permite consultar por título, autor, idioma e ano. Foi onde pratiquei consumo de API externa e persistência com JPA.',
      en: 'A Java and Spring application that searches books through the public Gutendex API, saves them to PostgreSQL, and lets you query by title, author, language and year. This is where I practiced consuming an external API and JPA persistence.',
    },
    highlights: [
      { pt: 'Consumo da API Gutendex', en: 'Gutendex API consumption' },
      { pt: 'Persistência em PostgreSQL com JPA', en: 'PostgreSQL persistence with JPA' },
      { pt: 'Consultas por autor, idioma e período', en: 'Queries by author, language and period' },
    ],
    featured: false,
    tags: [{ pt: 'Java', en: 'Java' }, { pt: 'Spring', en: 'Spring' }, { pt: 'PostgreSQL', en: 'PostgreSQL' }, { pt: 'Gutendex', en: 'Gutendex' }],
    image: '/images/literalura.jpg',
    imageAlt: { pt: 'Imagem do projeto LiterAlura', en: 'Image of the LiterAlura project' },
    githubUrl: 'https://github.com/lucassoneca/literalura',
  },
  {
    id: 'bot-ofertas-telegram',
    title: { pt: 'Bot de Ofertas no Telegram', en: 'Telegram Deals Bot' },
    tagline: {
      pt: 'Bot que monitora ofertas do Mercado Livre',
      en: 'A bot that monitors Mercado Livre deals',
    },
    description: {
      pt: 'Bot de Telegram que acompanha ofertas do Mercado Livre e manda as boas para o canal, já com imagem do produto, link, validação de cupom e comparação de preço. A ideia era simples: ninguém perder promoção boa por falta de aviso.',
      en: 'A Telegram bot that tracks Mercado Livre deals and posts the good ones to the channel, with product image, link, coupon validation and price comparison. The idea was simple: nobody should miss a good deal for lack of a heads-up.',
    },
    highlights: [
      { pt: 'Monitoramento de ofertas do Mercado Livre', en: 'Mercado Livre deal monitoring' },
      { pt: 'Envio com imagem, link e comparação de preço', en: 'Posts with image, link and price comparison' },
      { pt: 'Validação de cupons antes de postar', en: 'Coupon validation before posting' },
    ],
    featured: false,
    tags: [{ pt: 'Telegram Bot', en: 'Telegram Bot' }, { pt: 'Automação', en: 'Automation' }, { pt: 'Mercado Livre', en: 'Mercado Livre' }],
    image: '/images/bot-ofertas-telegram.svg',
    imageAlt: {
      pt: 'Ilustração de bot de ofertas com etiqueta de preço',
      en: 'Illustration of a deals bot with a price tag',
    },
  },
  {
    id: 'chatbot-typescript',
    title: { pt: 'Chatbot TypeScript', en: 'TypeScript Chatbot' },
    tagline: {
      pt: 'Chatbot em Node.js e Express',
      en: 'A chatbot in Node.js and Express',
    },
    description: {
      pt: 'Chatbot construído com Node.js, Express e TypeScript, respondendo a mensagens por rotas HTTP. Projeto de estudo para praticar TypeScript no backend e organização de um serviço de conversa.',
      en: 'A chatbot built with Node.js, Express and TypeScript, answering messages over HTTP routes. A study project to practice TypeScript on the backend and how to organize a conversation service.',
    },
    highlights: [
      { pt: 'Servidor Node.js com Express e TypeScript', en: 'Node.js server with Express and TypeScript' },
      { pt: 'Respostas por rotas HTTP', en: 'Replies over HTTP routes' },
    ],
    featured: false,
    tags: [{ pt: 'TypeScript', en: 'TypeScript' }, { pt: 'Node.js', en: 'Node.js' }, { pt: 'Express', en: 'Express' }],
    image: '/images/chatbot.jpg',
    imageAlt: { pt: 'Imagem do projeto Chatbot TypeScript', en: 'Image of the TypeScript Chatbot project' },
    githubUrl: 'https://github.com/lucassoneca/chatbot',
  },
  {
    id: 'banco-konoha',
    title: { pt: 'Banco Konoha', en: 'Banco Konoha' },
    tagline: {
      pt: 'Sistema bancário em Java orientado a objetos',
      en: 'An object-oriented banking system in Java',
    },
    description: {
      pt: 'Sistema de banco feito em Java para praticar orientação a objetos de verdade: contas, clientes, depósitos, saques e transferências, com testes unitários em JUnit cobrindo as regras principais.',
      en: 'A banking system built in Java to practice real object-oriented programming: accounts, customers, deposits, withdrawals and transfers, with JUnit unit tests covering the main rules.',
    },
    highlights: [
      { pt: 'Modelagem orientada a objetos de contas e clientes', en: 'Object-oriented modeling of accounts and customers' },
      { pt: 'Depósitos, saques e transferências', en: 'Deposits, withdrawals and transfers' },
      { pt: 'Testes unitários com JUnit', en: 'Unit tests with JUnit' },
    ],
    featured: false,
    tags: [{ pt: 'Java', en: 'Java' }, { pt: 'POO', en: 'OOP' }, { pt: 'JUnit', en: 'JUnit' }],
    image: '/images/banco_konoha.jpg',
    imageAlt: { pt: 'Imagem do projeto Banco Konoha', en: 'Image of the Banco Konoha project' },
    githubUrl: 'https://github.com/lucassoneca/banco-konoha',
  },
  {
    id: 'buscacep',
    title: { pt: 'BuscaCEP', en: 'BuscaCEP' },
    tagline: {
      pt: 'Consulta de endereço por CEP via ViaCEP',
      en: 'Address lookup by ZIP code via ViaCEP',
    },
    description: {
      pt: 'Aplicação Java que consulta endereços pelo CEP usando a API ViaCEP, com HttpClient para as requisições e Gson para ler o JSON de resposta. Pequeno, direto e útil.',
      en: 'A Java application that looks up addresses by Brazilian ZIP code using the ViaCEP API, with HttpClient for requests and Gson to parse the JSON response. Small, direct and useful.',
    },
    highlights: [
      { pt: 'Requisições HTTP com HttpClient', en: 'HTTP requests with HttpClient' },
      { pt: 'Leitura de JSON com Gson', en: 'JSON parsing with Gson' },
      { pt: 'Integração com a API ViaCEP', en: 'ViaCEP API integration' },
    ],
    featured: false,
    tags: [{ pt: 'Java', en: 'Java' }, { pt: 'HttpClient', en: 'HttpClient' }, { pt: 'Gson', en: 'Gson' }, { pt: 'ViaCEP', en: 'ViaCEP' }],
    image: '/images/buscacep.jpg',
    imageAlt: { pt: 'Imagem do projeto BuscaCEP', en: 'Image of the BuscaCEP project' },
    githubUrl: 'https://github.com/lucassoneca/BuscaCep',
  },
];

export const featuredProjects = projectsData.filter((project) => project.featured);
export const otherProjects = projectsData.filter((project) => !project.featured);
