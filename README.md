# Portfólio — Lucas Bezerra da Cruz

Portfólio pessoal de Lucas Bezerra da Cruz, desenvolvedor full stack na
SEMOB-DF/SUTINF. Feito com React 19, TypeScript (strict) e Vite, com CSS
vanilla baseado em design tokens — sem framework de CSS e sem CSS-in-JS.

**[Abrir o portfólio](https://lucasbezerra.vercel.app)**

## O que tem aqui

- **PT/EN**: português por padrão, inglês completo (interface e conteúdo),
  com alternância no topo da página.
- **Tema claro/escuro**: segue o `prefers-color-scheme` do sistema e aceita
  troca manual, salva no navegador.
- **Projetos em destaque** com link para o site no ar, e os demais em grade
  numerada com modal de resumo.
- **CV para baixar**: o PDF é carregado sob demanda, só ao clicar no botão.

## Como rodar

```bash
npm ci
npm run dev     # desenvolvimento
npm run build   # tsc -b && vite build
npm run lint    # oxlint
```

## Estrutura

Arquitetura em camadas (variação pragmática de Feature-Sliced Design).
Detalhes em [ARCHITECTURE.md](./ARCHITECTURE.md).

```
src/
├── core/       # tipos, i18n (PT/EN) e tema (claro/escuro)
├── data/       # conteúdo tipado e localizado (perfil, projetos, experiência, habilidades)
├── features/   # hero, about, projects, experience, skills
├── shared/     # ui (Button, Badge, Card, Modal, SectionHeader), components (Navbar, Footer), lib
└── styles/     # tokens (variables.css), reset, animações e entrada global
```

Para editar o conteúdo (texto, projetos, habilidades), mexa só em `src/data/`
— todo texto de conteúdo é `LocalizedText` (`{ pt, en }`), então traduza os
dois lados. Strings de interface ficam em `src/core/i18n/pt.ts` e `en.ts`.
