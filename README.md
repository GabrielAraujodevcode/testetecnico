# Cineflix

Este projeto é meu catálogo de filmes, desenvolvido como teste técnico de front-end. A ideia é poder explorar os filmes populares, procurar um título e abrir uma página com mais informações sobre cada filme.
Usei como inspiração as cores e o design da Netflix.


## Como executar

Você vai precisar do Node.js 20.19+ (ou 22.12+) e de um token de leitura da API do [TMDb](https://www.themoviedb.org/settings/api).

1. Instale as dependências:

   ```bash
   npm install
   ```

2. Copie `.env.example` para `.env.local` e coloque seu token no arquivo:

   ```env
   VITE_TMDB_ACCESS_TOKEN=seu_token_de_leitura_do_tmdb
   ```

   O `.env.local` está no `.gitignore`, então suas credenciais não serão enviadas ao repositório.

3. Rode o projeto:

   ```bash
   npm run dev
   ```

Para gerar e visualizar a versão de produção, use `npm run build` e depois `npm run preview`.

## O que você encontra por aqui

- Uma página inicial com filmes populares, destaque e pôsteres com título, ano e avaliação.
- Busca por título, filtrada no navegador com um pequeno debounce.
- Página de detalhes com pôster, sinopse, lançamento, gêneros e duração.
- Carregamento de mais filmes, estados de carregamento, erros e busca sem resultados.
- Interface adaptada para celular e desktop.

O projeto usa React, TypeScript, Vite, Tailwind CSS, TanStack Router e TanStack Query. As informações e imagens vêm da API do TMDb.

## Uso de IA

Usei ferramentas de IA como apoio durante o desenvolvimento para explorar soluções, esclarecer dúvidas e revisar partes da implementação. Tratei as respostas como sugestões e adaptei o que entrou no projeto aos requisitos do teste.

## Uma observação sobre a chave da API

Como o front-end roda no navegador, variáveis com prefixo `VITE_` ficam visíveis no código entregue ao cliente. O token do TMDb serve para este projeto de demonstração; não coloque aqui credenciais privadas de serviços de produção.

## Deploy

O projeto esta disponivel na vercel:
https://testetecnico-f6xr.vercel.app/
