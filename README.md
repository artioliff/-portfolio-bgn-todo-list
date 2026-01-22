# Todo List (React + TypeScript + Tailwind)

Projeto simples com foco em organizaÃ§Ã£o de tarefas, mas suficiente para treinar fundamentos importantes de React, TypeScript e UI moderna.

## O que dÃ¡ para aprender aqui

- Estrutura de projeto com Vite + TypeScript
  - Entrypoint (`main.tsx`) e organizaÃ§Ã£o de pastas
  - Build rÃ¡pido e HMR

- Fundamentos de React
  - Componente funcional (`App.tsx`)
  - Estado com `useState`
  - Estado derivado com `useMemo`
  - AtualizaÃ§Ã£o imutÃ¡vel de listas
  - ManipulaÃ§Ã£o de eventos em formulÃ¡rios

- TypeScript no front-end
  - Tipos literais (`Priority`)
  - Tipos de dados (`Todo`)
  - Tipagem de estado e funÃ§Ãµes
  - Tipagem de eventos (`React.FormEvent`)

- LÃ³gica de CRUD simples
  - Adicionar tarefas
  - Marcar como concluÃ­da
  - Remover tarefas
  - Resumo (total, concluÃ­das, pendentes)

- Tailwind CSS na prÃ¡tica
  - Layout responsivo com `md:*` e `lg:*`
  - ComposiÃ§Ã£o visual com cartÃµes e badges
  - Estados de hover e transiÃ§Ãµes
  - Paleta clara com gradientes sutis

- IntegraÃ§Ã£o do Tailwind v4 com Vite
  - Plugin `@tailwindcss/vite`
  - ConfiguraÃ§Ã£o de `tailwind.config.js`
  - Uso do `@import "tailwindcss";` no CSS global

## Como rodar

```bash
npm install
npm run dev
```

## Onde olhar no cÃ³digo

- `src/App.tsx`: UI e lÃ³gica da lista de tarefas
- `src/index.css`: estilos globais e import do Tailwind
- `vite.config.ts`: integraÃ§Ã£o do Tailwind no Vite
- `tailwind.config.js`: caminhos de conteÃºdo do Tailwind

## PrÃ³ximos passos (se quiser evoluir)

- Salvar tarefas no `localStorage`
- Criar filtros (todas / pendentes / concluÃ­das)
- Adicionar ediÃ§Ã£o inline de tarefas
- Criar testes com Vitest + Testing Library
