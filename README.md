# Portfólio — José Ismael Correia

Portfólio profissional de **José Ismael Correia**, Desenvolvedor Full Stack e Analista de Sistemas em Caxias do Sul/RS.
Site estático, rápido e acessível, feito para recrutadores, gestores de tecnologia e empresas.

## Stack

- [Astro 7](https://astro.build) com saída estática e JavaScript mínimo no navegador
- TypeScript em modo strict
- CSS moderno com custom properties (sem framework de CSS)
- Ícones [Lucide](https://lucide.dev) (`@lucide/astro`, renderizados como SVG no build)
- Fontes Geist e JetBrains Mono hospedadas no próprio site (`@fontsource-variable`)
- Astro Assets para imagens responsivas (AVIF/WebP)
- Hospedagem na Vercel

## Arquitetura

```
src/
  config/site.ts          idioma, URL pública, título e descrição de SEO
  data/                   todo o conteúdo profissional, tipado (types.ts)
    profile.ts            nome, textos do hero e do “Sobre mim”, fotos
    skills.ts             competências por área (prática x estudo)
    projects.ts           projetos e estudos de caso
    experience.ts         linha do tempo e LeadForge Digital
    education.ts          formação concluída, estudos e interesses
    process.ts            “Como eu trabalho”
    contact.ts            LinkedIn, GitHub, e-mail, WhatsApp, currículo
    navigation.ts         itens do menu
  i18n/ui.ts              textos fixos da interface (pronto para outra língua)
  components/
    ui/                   Button, Tag, SectionHeading, Photo, ProjectCard, BrandIcon
    sections/             Hero, About, Skills, Projects, HowIWork, Experience, Education, Contact
    Header, Footer, SeoHead, ReadingProgress
  layouts/Base.astro      HTML base, SEO, fontes, entrada suave das seções
  pages/
    index.astro           página única com as seções
    projetos/[slug].astro um estudo de caso estático por projeto
    404.astro, robots.txt.ts
  assets/images/profile/  hero.webp, about.webp, professional.webp
  assets/images/projects/ capas e capturas dos projetos
public/                   favicon.svg, og-image.png, apple-touch-icon.png, documents/
scripts/placeholders.ts   gera as imagens provisórias (nunca sobrescreve as reais)
scripts/screenshots.ts    captura a primeira dobra dos sites publicados dos projetos
scripts/og-image.ts       gera a imagem de compartilhamento com a foto do topo
tests/                    testes do HTML gerado (node --test) e E2E (Playwright + axe)
```

Os componentes só leem os arquivos de `src/data/`. Para mudar conteúdo não é preciso mexer no layout.

## Instalação e execução local

Requer Node.js 22.23 ou mais novo (o projeto usa 24, ver `.nvmrc`).

```bash
npm ci
npm run dev        # http://localhost:4321
```

## Build e verificações

```bash
npm run check      # tipos (astro check, strict)
npm run lint       # ESLint
npm run build      # gera dist/
npm test           # testes sobre o HTML gerado (rode depois do build)
npx playwright install chromium   # uma vez
npm run test:e2e   # responsividade, console, acessibilidade (axe), teclado, filtros
npm run preview    # serve dist/ localmente
```

## Deploy na Vercel

O repositório já está configurado (`vercel.json`): framework Astro, `npm ci`, `npm run build`, saída em `dist/`, URLs limpas e cabeçalhos de segurança.

1. Em [vercel.com/new](https://vercel.com/new), importe o repositório `Ismael1995Developer/portfolio-ismael`.
2. Mantenha as configurações detectadas e clique em **Deploy**.
3. Cada push na `main` publica em produção; cada pull request ganha um preview deployment.
4. Nenhuma variável de ambiente é obrigatória. Durante o build a Vercel informa o endereço de produção (`*.vercel.app`), usado em canonical, Open Graph e sitemap.
5. Quando o domínio `ismaelcode.dev.br` estiver ativo: adicione-o em **Settings → Domains** e crie a variável `SITE_URL=https://ismaelcode.dev.br` em **Settings → Environment Variables**. Depois faça um novo deploy.

Sem URL pública conhecida (por exemplo, build local), o site sai com `noindex` e sem sitemap, para nunca publicar endereço provisório.

## Como substituir as fotografias

As fotos ficam em `src/assets/images/profile/` (retrato 3:4 ou 4:5, pelo menos 960×1200 px):
- `hero.webp`: topo da página (também usada na imagem de compartilhamento)
- `about.webp`: seção “Sobre mim”
- `professional.webp`: seção de contato

1. Substitua o arquivo mantendo o nome. JPG ou PNG também funcionam: mude a extensão no import de `src/data/profile.ts`.
2. Atualize o `alt` da foto em `src/data/profile.ts`.
3. Se trocou `hero.webp`, rode `npm run og` para refazer `public/og-image.png` (prévia do link no LinkedIn/WhatsApp).
4. O Astro gera automaticamente as versões AVIF/WebP em vários tamanhos.

## Como atualizar competências

Edite `src/data/skills.ts`. Cada item tem `level`:
- `'pratica'`: usada em projetos reais ou no trabalho;
- `'estudo'`: em estudo ou experimentação (aparece com borda tracejada).

`span` controla a largura do card no bento grid (2, 3, 4 ou 6 de 6 colunas no desktop).

## Como cadastrar projetos

1. Adicione um objeto em `src/data/projects.ts` com `slug`, textos, `categories`, `status`, `tech` etc.
2. Capa:
   - **Projeto com site publicado:** inclua o endereço em `sites` de `scripts/screenshots.ts` e rode
     `npm run screenshots` (ou `npm run screenshots -- <nome>` para só um). O script abre o site no Chrome,
     esconde avisos de cookies, pop-ups e botões flutuantes e salva a primeira dobra em
     `src/assets/images/projects/sites/<nome>.webp`. Depois importe a imagem em `projects.ts` como `cover`
     e preencha `coverAlt`. Rode de novo sempre que o site mudar.
   - **Projeto sem site público:** use uma imagem própria ou a capa abstrata (`npm run placeholders`, depois de
     incluir o slug na lista `covers` de `scripts/placeholders.ts`).
3. Capturas de tela: importe as imagens e liste em `screenshots` com `alt`, `caption` e, se houver, `url` do site. **Use só telas sem dados de clientes.**
4. `results` só com números comprovados e autorizados. Listas vazias não aparecem no site.
5. A página `/projetos/<slug>` é gerada automaticamente.

## Como alterar informações de contato

Edite `src/data/contact.ts`. Campos `null` não aparecem no site:
- `email`: e-mail profissional;
- `whatsapp`: só dígitos, com DDI e DDD (ex.: `5554999999999`);
- `resume`: coloque o PDF em `public/documents/` e informe o caminho (ex.: `/documents/curriculo-jose-ismael-correia.pdf`). O botão “Currículo” aparece no menu e no contato.

## Privacidade e segurança

- Sem rastreamento, cookies ou formulários com backend.
- Sem segredos no repositório (`.env*` ignorado).
- CSP gerada pelo Astro com hashes dos scripts e estilos, mais cabeçalhos de segurança no `vercel.json`.

## Licença

Todos os direitos reservados. Nenhuma licença de uso foi concedida até decisão do proprietário.
