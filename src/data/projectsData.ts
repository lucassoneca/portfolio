import type { Project } from '../core/types/project';

export const projectsData: Project[] = [
  {
    id: 'nexus-store',
    title: { pt: 'NEXUS Store', en: 'NEXUS Store' },
    tagline: {
      pt: 'E-commerce de tecnologia, do catálogo ao carrinho',
      en: 'A tech e-commerce store, from catalog to cart',
    },
    description: {
      pt: 'Loja virtual full stack: API em NestJS com PostgreSQL e interface em React. Vai do catálogo com busca e filtros até o pedido, o rastreamento da entrega e o painel administrativo. Pagamento e transportadora são simulados.',
      en: 'A full stack online store: a NestJS API with PostgreSQL and a React interface. It goes from a catalog with search and filters to orders, delivery tracking and an admin panel. Payment and shipping are simulated.',
    },
    highlights: [
      { pt: 'API REST com login JWT e perfis de cliente e administrador', en: 'REST API with JWT login and customer and admin roles' },
      { pt: 'Preço, frete e total calculados no servidor', en: 'Price, shipping and total calculated on the server' },
      { pt: 'Painel com pedidos, estoque e auditoria de acessos', en: 'Dashboard with orders, stock and access audit' },
    ],
    tags: [{ pt: 'NestJS', en: 'NestJS' }, { pt: 'PostgreSQL', en: 'PostgreSQL' }, { pt: 'Prisma', en: 'Prisma' }, { pt: 'React', en: 'React' }, { pt: 'JWT', en: 'JWT' }],
    image: '/images/nexus_store.jpg',
    imageAlt: {
      pt: 'Página inicial da NEXUS Store com um mouse em destaque, preço e especificações',
      en: 'NEXUS Store home page featuring a mouse with its price and specs',
    },
    githubUrl: 'https://github.com/lucassoneca/E-Commerce-base',
    liveUrl: 'https://lojalucas.vercel.app/',
  },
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
    tags: [{ pt: 'JavaScript', en: 'JavaScript' }, { pt: 'Three.js', en: 'Three.js' }, { pt: 'Educação', en: 'Education' }],
    image: '/images/despacha_brasilia.jpg',
    imageAlt: {
      pt: 'Tela do jogo com a Praça dos Três Poderes em 3D',
      en: 'Game screen with Praça dos Três Poderes in 3D',
    },
    githubUrl: 'https://github.com/lucassoneca/democracy-game',
    liveUrl: 'https://undfavancabsb.vercel.app/',
  },
  {
    id: 'forumhub',
    title: { pt: 'ForumHub', en: 'ForumHub' },
    tagline: {
      pt: 'Fórum de dúvidas com login e respostas marcadas como solução',
      en: 'A Q&A forum with login and accepted answers',
    },
    description: {
      pt: 'Fórum de programação full stack: API em Java e Spring Boot com PostgreSQL e telas em React. As pessoas perguntam, respondem e marcam o que resolveu, e cada uma só altera o que é seu.',
      en: 'A full stack programming forum: a Java and Spring Boot API with PostgreSQL and React screens. People ask, answer and mark what solved the problem, and each one can only change their own content.',
    },
    highlights: [
      { pt: 'Login com JWT e perfis de usuário e moderador', en: 'JWT login with user and moderator roles' },
      { pt: 'Busca, filtros e paginação feitos no banco', en: 'Search, filters and pagination done in the database' },
      { pt: 'Testes que passam pela API inteira', en: 'Tests that go through the whole API' },
    ],
    tags: [{ pt: 'Java', en: 'Java' }, { pt: 'Spring Boot', en: 'Spring Boot' }, { pt: 'PostgreSQL', en: 'PostgreSQL' }, { pt: 'React', en: 'React' }, { pt: 'JWT', en: 'JWT' }],
    image: '/images/forumhub.jpg',
    imageAlt: {
      pt: 'Lista de perguntas do ForumHub, com busca e filtros',
      en: 'ForumHub question list with search and filters',
    },
    githubUrl: 'https://github.com/lucassoneca/ForumHub-One',
    liveUrl: 'https://lucas-forumhub.onrender.com',
    slowStart: true,
  },
  {
    id: 'bot-ofertas-telegram',
    title: { pt: 'Bot de Ofertas no Telegram', en: 'Telegram Deals Bot' },
    tagline: {
      pt: 'Bot que publica ofertas do Mercado Livre, com painel',
      en: 'A bot that posts Mercado Livre deals, with a dashboard',
    },
    description: {
      pt: 'Bot de Telegram em Node.js que lê ofertas do Mercado Livre, filtra por categoria e desconto e publica no canal sem repetir produto. Um painel em React mostra o que passa no filtro e como cada mensagem vai chegar.',
      en: 'A Node.js Telegram bot that reads Mercado Livre deals, filters them by category and discount and posts them to a channel without repeating products. A React dashboard shows what passes the filter and how each message will look.',
    },
    highlights: [
      { pt: 'Filtro por palavras inteiras, para “bota” não virar “botão”', en: 'Whole-word filter, so similar words do not get mixed up' },
      { pt: 'Só administradores publicam no canal', en: 'Only administrators can post to the channel' },
      { pt: 'Painel com a prévia de cada mensagem', en: 'Dashboard with a preview of each message' },
    ],
    tags: [{ pt: 'Node.js', en: 'Node.js' }, { pt: 'Express', en: 'Express' }, { pt: 'Telegram Bot', en: 'Telegram Bot' }, { pt: 'React', en: 'React' }],
    image: '/images/bot_ofertas.jpg',
    imageAlt: {
      pt: 'Painel do bot com as ofertas de um lado e a mensagem do canal do outro',
      en: 'Bot dashboard with deals on one side and the channel message on the other',
    },
    githubUrl: 'https://github.com/lucassoneca/botTelegram',
    liveUrl: 'https://lucas-bot-ofertas.onrender.com',
    slowStart: true,
  },
  {
    id: 'literalura',
    title: { pt: 'LiterAlura', en: 'LiterAlura' },
    tagline: {
      pt: 'Estante de livros com linha do tempo dos autores',
      en: 'A bookshelf with an author timeline',
    },
    description: {
      pt: 'Aplicação full stack em Java, Spring e React que busca livros de domínio público e os guarda em uma estante no PostgreSQL. Se o catálogo Gutendex não responde, ela consulta o Open Library no lugar. Começou como desafio da Alura, no terminal.',
      en: 'A full stack Java, Spring and React application that finds public domain books and keeps them on a shelf in PostgreSQL. If the Gutendex catalog does not answer, it uses Open Library instead. It started as an Alura challenge in the terminal.',
    },
    highlights: [
      { pt: 'Troca de fonte quando uma API externa falha', en: 'Switches source when an external API fails' },
      { pt: 'Linha do tempo: quem estava vivo em cada ano', en: 'Timeline: who was alive in each year' },
      { pt: 'Tabelas versionadas com Flyway', en: 'Database tables versioned with Flyway' },
    ],
    tags: [{ pt: 'Java', en: 'Java' }, { pt: 'Spring Boot', en: 'Spring Boot' }, { pt: 'PostgreSQL', en: 'PostgreSQL' }, { pt: 'React', en: 'React' }],
    image: '/images/literalura.jpg',
    imageAlt: {
      pt: 'Estante do LiterAlura com as lombadas dos livros',
      en: 'LiterAlura shelf showing the book spines',
    },
    githubUrl: 'https://github.com/lucassoneca/literalura',
    liveUrl: 'https://lucas-literalura.onrender.com',
    slowStart: true,
  },
  {
    id: 'berserk-vale-de-godo',
    title: { pt: 'Berserk: Vale de Godo', en: 'Berserk: Vale de Godo' },
    tagline: {
      pt: 'Projeto de fã: do Canvas em TypeScript à Godot 4',
      en: 'Fan project: from TypeScript and Canvas to Godot 4',
    },
    description: {
      pt: 'RPG de ação com sprites 2D em cenários 3D. Começou no navegador, com motor próprio em TypeScript e Canvas, e foi refeito na Godot, que assumiu luz, sombra e física. Berserk é obra de Kentaro Miura: este é um projeto de estudo não oficial, sem fins comerciais, com arte gerada com apoio de IA.',
      en: 'An action RPG with 2D sprites in 3D scenes. It started in the browser, with a custom engine in TypeScript and Canvas, and was rebuilt in Godot, which took over light, shadow and physics. Berserk is a work by Kentaro Miura: this is an unofficial, non-commercial study project, with art generated with AI support.',
    },
    highlights: [
      { pt: 'Regiões, inimigos e missões definidos em tabelas de dados', en: 'Regions, enemies and quests defined in data tables' },
      { pt: 'Áreas de combate em ondas e masmorras com chefes', en: 'Wave combat areas and dungeons with bosses' },
      { pt: 'Duas versões do mesmo jogo, para comparar as escolhas', en: 'Two versions of the same game, to compare the choices' },
    ],
    tags: [{ pt: 'Godot 4', en: 'Godot 4' }, { pt: 'GDScript', en: 'GDScript' }, { pt: 'TypeScript', en: 'TypeScript' }],
    image: '/images/berserk.jpg',
    imageAlt: { pt: 'Tela do jogo Berserk: Vale de Godo', en: 'Screen of the game Berserk: Vale de Godo' },
    video: '/videos/berserk.mp4',
    githubUrl: 'https://github.com/lucassoneca/Godot-berserk-game',
    extraLinks: [
      { label: { pt: 'Versão web', en: 'Web version' }, url: 'https://github.com/lucassoneca/game-berserk' },
    ],
  },
  {
    id: 'chatbot-typescript',
    title: { pt: 'Chatbot de Atendimento', en: 'Support Chatbot' },
    tagline: {
      pt: 'Atendente virtual que explica cada resposta',
      en: 'A virtual assistant that explains each answer',
    },
    description: {
      pt: 'Chatbot por regras, sem IA, com API em NestJS e telas em React. Responde dúvidas, consulta pagamentos fictícios passo a passo e mostra, ao lado da conversa, quais palavras levaram a cada resposta.',
      en: 'A rule-based chatbot, with no AI, built with a NestJS API and React screens. It answers questions, checks fictional payments step by step and shows, next to the chat, which words led to each answer.',
    },
    highlights: [
      { pt: 'Respostas editadas em um painel com senha', en: 'Answers edited in a password-protected panel' },
      { pt: 'Entende acentos, plurais e conversas em etapas', en: 'Handles accents, plurals and multi-step conversations' },
      { pt: 'Limite de mensagens e limpeza de conversas antigas', en: 'Message limits and cleanup of old conversations' },
    ],
    tags: [{ pt: 'TypeScript', en: 'TypeScript' }, { pt: 'NestJS', en: 'NestJS' }, { pt: 'PostgreSQL', en: 'PostgreSQL' }, { pt: 'React', en: 'React' }],
    image: '/images/chatbot.jpg',
    imageAlt: {
      pt: 'Conversa com o chatbot ao lado do motivo de cada resposta',
      en: 'Chat next to the reason for each answer',
    },
    githubUrl: 'https://github.com/lucassoneca/chatbot',
    liveUrl: 'https://lucas-chatbot-atendimento.onrender.com',
    slowStart: true,
  },
  {
    id: 'banco-konoha',
    title: { pt: 'Banco Konoha', en: 'Banco Konoha' },
    tagline: {
      pt: 'Conta, transferência e extrato em uma caderneta',
      en: 'Accounts, transfers and statements in a passbook',
    },
    description: {
      pt: 'Banco fictício para praticar orientação a objetos: conta corrente e poupança seguem a mesma interface, cada uma com suas regras. A API em Spring Boot protege o saldo em operações simultâneas, e a tela em React imita uma caderneta.',
      en: 'A fictional bank for practicing object-oriented programming: checking and savings accounts share one interface, each with its own rules. The Spring Boot API protects the balance during simultaneous operations, and the React screen looks like a passbook.',
    },
    highlights: [
      { pt: 'Interface, classe abstrata e regras por tipo de conta', en: 'Interface, abstract class and rules per account type' },
      { pt: 'Teste com 20 operações ao mesmo tempo', en: 'A test with 20 simultaneous operations' },
      { pt: 'Depósito, saque, transferência e extrato', en: 'Deposits, withdrawals, transfers and statements' },
    ],
    tags: [{ pt: 'Java', en: 'Java' }, { pt: 'Spring Boot', en: 'Spring Boot' }, { pt: 'PostgreSQL', en: 'PostgreSQL' }, { pt: 'React', en: 'React' }, { pt: 'JUnit', en: 'JUnit' }],
    image: '/images/banco_konoha.jpg',
    imageAlt: {
      pt: 'Caderneta do Banco Konoha com a conta e o extrato',
      en: 'Banco Konoha passbook with the account and statement',
    },
    githubUrl: 'https://github.com/lucassoneca/banco-konoha',
    liveUrl: 'https://lucas-banco-konoha.onrender.com',
    slowStart: true,
  },
  {
    id: 'buscacep',
    title: { pt: 'BuscaCEP', en: 'BuscaCEP' },
    tagline: {
      pt: 'Endereço por CEP e CEP por rua',
      en: 'Address by ZIP code and ZIP code by street',
    },
    description: {
      pt: 'Consulta de endereços com a API ViaCEP. O backend em Java e Spring Boot valida o CEP, guarda respostas para não repetir chamadas e trata as falhas do serviço externo. A tela em React mostra o resultado em um envelope.',
      en: 'Address lookup with the ViaCEP API. The Java and Spring Boot backend validates the ZIP code, caches answers to avoid repeated calls and handles external service failures. The React screen shows the result on an envelope.',
    },
    highlights: [
      { pt: 'Cache das consultas por 12 horas', en: 'Lookups cached for 12 hours' },
      { pt: 'Mensagens claras quando o ViaCEP falha', en: 'Clear messages when ViaCEP fails' },
      { pt: 'Busca pelo CEP ou pelo nome da rua', en: 'Search by ZIP code or street name' },
    ],
    tags: [{ pt: 'Java', en: 'Java' }, { pt: 'Spring Boot', en: 'Spring Boot' }, { pt: 'React', en: 'React' }, { pt: 'ViaCEP', en: 'ViaCEP' }],
    image: '/images/buscacep.jpg',
    imageAlt: {
      pt: 'Envelope com o endereço encontrado a partir do CEP',
      en: 'Envelope with the address found from the ZIP code',
    },
    githubUrl: 'https://github.com/lucassoneca/BuscaCep',
    liveUrl: 'https://lucas-buscacep.onrender.com',
    slowStart: true,
  },
];
