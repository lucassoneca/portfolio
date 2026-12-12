# Arquitetura — Portfólio Lucas Bezerra da Cruz

**Perfil:** desenvolvedor full stack (SEMOB-DF/SUTINF)
**GitHub:** https://github.com/lucassoneca
**LinkedIn:** https://www.linkedin.com/in/lucasbezerradev/

## Camadas

Variação pragmática de Feature-Sliced Design: cada camada só depende das
camadas abaixo dela (`features` → `shared`/`data` → `core`).

```
src/
├── core/                 # núcleo: contratos e contextos globais
│   ├── types/            # LocalizedText, Profile, Project, Skill, Experience, Theme
│   ├── i18n/             # dicionários pt/en + I18nProvider (useI18n: t, l, language)
│   └── theme/            # ThemeProvider claro/escuro (sistema + escolha manual)
│
├── data/                 # conteúdo tipado e localizado, sem JSX
│   ├── profileData.ts    # nome, posicionamento, sobre, fatos, contatos
│   ├── projectsData.ts   # featuredProjects / otherProjects
│   ├── experienceData.ts # experiência + formação
│   ├── skillsData.ts     # habilidades por grupo, nível e anos (sem %)
│   └── cvDocument.ts     # PDF do CV em base64 (import dinâmico no clique)
│
├── features/             # uma pasta por seção, componente + CSS próprio
│   ├── hero/             # apresentação, foto, CTAs, faixa de stack
│   ├── about/            # texto + fatos
│   ├── projects/         # destaques alternados, grade numerada, modal de resumo
│   ├── experience/       # trajetória + formação
│   ├── skills/           # cartões por grupo
│   └── contact/          # bloco escuro de fechamento (e-mail, links, CV)
│
├── shared/               # blocos genéricos, sem regra de negócio
│   ├── ui/               # Button, Badge, Card, Modal, SectionHeader, Icons
│   ├── components/       # Navbar (sticky, PT/EN, tema), Footer
│   └── lib/              # downloadCv (base64 → Blob → download)
│
├── assets/
│   └── profilePhoto.ts   # foto do hero em data URI
│
└── styles/               # Vanilla CSS com design tokens
    ├── variables.css     # cores/tipografia/espaçamento por [data-theme]
    ├── reset.css
    ├── animations.css
    └── index.css         # entrada global + layout de seção
```

## Decisões

- **Conteúdo localizado na camada de dados.** Todo texto de conteúdo é
  `LocalizedText` (`{ pt, en }`) e resolvido com `l()` do `useI18n`;
  strings de interface vivem nos dicionários `core/i18n/pt.ts` e `en.ts`.
  Português é o padrão; a escolha do visitante fica salva no navegador.
- **Tema claro/escuro, só dois.** Tokens em `variables.css` chaveados por
  `[data-theme='light' | 'dark']`. Um script inline no `index.html` aplica
  o tema salvo (ou o do sistema, via `prefers-color-scheme`) antes da
  primeira pintura, sem flash. A troca manual fica salva; sem escolha
  salva, o site acompanha o sistema.
- **Identidade visual.** Off-white quente, bordô (`#7f1d2d`) como acento,
  Bricolage Grotesque nos títulos e Archivo no texto. Cor sólida, borda
  fina e sombra curta — sem gradiente, vidro ou brilho.
- **CV sob demanda.** `cvDocument.ts` (PDF em base64) só entra no bundle
  como chunk separado, carregado por import dinâmico no clique em
  "Baixar CV" (`shared/lib/downloadCv.ts`). Nunca importe esse arquivo de
  forma estática.
- **Foto em data URI.** `assets/profilePhoto.ts` embute a foto recortada
  (4:5). Quando houver upload binário, mover para
  `public/images/profile.jpg` e referenciar por URL.
- **Capas dos projetos em destaque** são ilustrações SVG em
  `public/images/` (`despacha-brasilia.svg`, `nexus-store.svg`,
  `bot-ofertas-telegram.svg`) — capas desenhadas, não capturas de tela.

## Adicionar um projeto

1. Abra `src/data/projectsData.ts` e adicione um objeto seguindo a
   interface `Project` (`src/core/types/project.ts`), com todos os textos
   em `{ pt, en }`.
2. `featured: true` coloca o projeto nos destaques (com selo "No ar" e
   botão para o `liveUrl`); `featured: false` coloca na grade numerada,
   com modal de resumo a partir de `description` e `highlights`.
3. Imagem em `public/images/` e caminho em `image`.

## Verificação

```bash
npm ci
npm run build   # tsc -b (strict) + vite build
npm run lint    # oxlint
```
