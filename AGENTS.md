# AGENTS.md

Este arquivo orienta agentes de IA ao trabalhar neste repositório.

## Sobre o projeto

**clone-tabnews-ia** é um clone do [TabNews](https://www.tabnews.com.br) (plataforma brasileira de conteúdo e notícias sobre tecnologia, criada por Filipe Deschamps) implementado com auxílio de IA. Segue a proposta do projeto usado no curso.dev.

## Stack

- **Next.js** com **App Router** (diretório `app/`)
- **React**
- **JavaScript** (sem TypeScript)

As versões das dependências estão em `package.json`.

## Comandos

```bash
npm run dev     # servidor de desenvolvimento
npm run build   # build de produção
npm run start   # servir o build de produção
```

## Convenções

- Idioma do projeto, da interface e das mensagens de commit: **português (pt-BR)**
- Mensagens de commit seguem o padrão [Conventional Commits](https://www.conventionalcommits.org/pt-br/): `tipo(escopo opcional): descrição`, com tipos como `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci` e `chore`. A descrição fica em pt-BR, em minúscula e no imperativo (ex.: `feat: adiciona contador de conteúdos`)
- Branch principal: `main`
