# Portfólio: José Ismael Correia

Portfólio profissional de **José Ismael Correia** (marca IsmaelCode), Desenvolvedor Full Stack e Analista de Sistemas em Caxias do Sul/RS.
Site rápido, acessível e bilíngue (português e inglês), feito para recrutadores, gestores de tecnologia e empresas.

## Stack

- [Astro 7](https://astro.build): páginas estáticas e JavaScript mínimo no navegador
- `@astrojs/vercel`: serve uma única função, `/api/contact`, para o formulário. O restante continua estático.
- TypeScript em modo strict
- CSS moderno com custom properties e `light-dark()` para os temas, sem framework de CSS
- Ícones [Lucide](https://lucide.dev) (`@lucide/astro`), renderizados como SVG no build
- Fontes Geist e JetBrains Mono hospedadas no próprio site (`@fontsource-variable`)
- Astro Assets para imagens responsivas (AVIF/WebP)
- Hospedagem na Vercel

## Arquitetura

```
src/
  config/
    site.ts               URL pública, indexação, título e descrição de SEO por idioma
    security-headers.ts   cabeçalhos HTTP de segurança (aplicados na Vercel)
  data/                   todo o conteúdo profissional, tipado (types.ts)
    profile.ts            nome, hero, “Sobre mim”, disponibilidade, fotos (PT e EN; getProfile(lang))
    skills.ts             competências por área (prática x estudo) e estudos em andamento
    projects.ts           12 projetos e estudos de caso, em português (getProjects(lang))
    projects.en.ts        textos em inglês dos 12 projetos
    engineering.ts        “Decisões de engenharia” e trechos reais de código (LegisPro, LeadForge, integrações)
    metrics.ts            números da faixa logo abaixo do hero
    diagrams.ts           diagramas de arquitetura dos estudos de caso
    experience.ts         linha do tempo e LeadForge Digital
    education.ts          formação, cursos e idiomas
    process.ts            “Como eu trabalho” (7 etapas)
    contact.ts            canais (liga/desliga), mensagem do WhatsApp, currículos
    resume.ts             recorte do conteúdo usado nos currículos em PDF
    navigation.ts         menu e rotas de cada idioma (alternatePath liga PT ↔ EN)
  i18n/
    langs.ts              idiomas, prefixos de URL, hreflang, langFromPath
    ui.ts                 textos fixos da interface (pt e en)
    terms.ts              tradução de nomes de tecnologias e áreas
  lib/
    contact-validation.ts validação do formulário (navegador e servidor)
    rate-limit.ts         limite de envios e duplicidade (Upstash Redis, via REST)
    contact-handler.ts    lógica do endpoint /api/contact (testável sem rede)
  components/
    ui/                   Button, Tag, SectionHeading, Photo, ProjectCard, BrandIcon
    sections/             Hero, Metrics, About, Projects, Skills, HowIWork, Experience, Education, Contact, ContactForm
    CaseStudy, Gallery, ResumeDoc   estudo de caso, galeria com ampliação e currículo (usados nos dois idiomas)
    Header, Footer, SeoHead, ReadingProgress, ThemeToggle, MotionToggle, WhatsAppFloat, ArchitectureDiagram
  layouts/Base.astro      HTML base, tema sem flash, SEO, entrada das seções
  pages/
    index.astro           página única com as seções (e /sobre, /projetos… com o mesmo conteúdo)
    projetos/[slug].astro um estudo de caso estático por projeto
    curriculo.astro       versão de impressão do currículo (noindex; origem do PDF)
    en/                   versão em inglês: /en, /en/about…, /en/projects/<slug>, /en/resume
    api/contact.ts        única rota dinâmica (formulário)
    404.astro, robots.txt.ts
  styles/tokens.css       tokens de design (cores dos dois temas, espaço, raios, elevação, movimento)
  styles/global.css       base, utilitários e sistema de animação
public/documents/         currículos em PDF (português e inglês)
scripts/
  serve.ts                servidor local que imita a Vercel (rotas, cabeçalhos e a função)
  resume-pdf.ts           gera os PDFs a partir de /curriculo e /en/resume
  screenshots.ts          capturas desktop e celular dos sites publicados
  placeholders.ts         capas abstratas para projetos sem site público (nunca sobrescreve)
  og-image.ts             imagem de compartilhamento
tests/                    testes unitários e do build (node --test)
e2e/                      testes no navegador (Playwright + axe), de 320 a 1920 px
```

Os componentes só leem os arquivos de `src/data/`. Para mudar o conteúdo não é preciso mexer no layout.

## Idiomas (português e inglês)

- O português fica na raiz (`/`, `/sobre`, `/projetos/legispro`) e o inglês em `/en` (`/en`, `/en/about`, `/en/projects/legispro`).
- O idioma vem da URL (`langFromPath`). Os scripts do navegador leem `<html lang>`. Não há detecção automática nem redirecionamento: o visitante escolhe no botão PT/EN do cabeçalho, que mantém a página e a seção em que ele está.
- Os ids das seções são os mesmos nos dois idiomas; só os caminhos mudam (`src/data/navigation.ts`).
- SEO: cada página tem `canonical`, `hreflang` (pt-BR, en e x-default) e `og:locale`; o sitemap traz as alternativas de idioma.
- **Para mudar um texto:** a interface fica em `src/i18n/ui.ts` (as chaves `pt` e `en` precisam ter as mesmas entradas, o TypeScript acusa a falta). O conteúdo fica nos arquivos de `src/data/`, com a versão em inglês ao lado (ou em `projects.en.ts`).
- O formulário responde no idioma da página. O e-mail recebido continua em português e informa o idioma de quem escreveu.

## Instalação e execução local

Requer Node.js 22.23 ou mais novo (o projeto usa a versão 24; ver `.nvmrc`).

```bash
npm ci
npm run dev        # http://localhost:4321 (a API de contato também roda no dev)
```

## Build e verificações

```bash
npm run check      # tipos (astro check, strict)
npm run lint       # ESLint
npm run build      # gera .vercel/output/ (estáticos em static/, função em functions/)
npm test           # validação, API de contato com serviços simulados e HTML gerado (rode depois do build)
npm run preview    # serve .vercel/output em http://localhost:4329, com as mesmas rotas e cabeçalhos da Vercel
npm run test:e2e   # Playwright: 7 larguras (320–1920), dois temas, axe, teclado, filtros, formulário, sem JS
```

O `astro preview` não funciona com o adapter da Vercel. Por isso `npm run preview` usa `scripts/serve.ts`.
O E2E usa o Google Chrome instalado na máquina (`channel: 'chrome'`). Em CI, rode `npx playwright install chromium` e `PW_CHANNEL=chromium npm run test:e2e`.

## Tema claro e escuro

- As cores ficam em `src/styles/tokens.css`, com `light-dark(claro, escuro)`.
- Sem escolha salva, vale a preferência do sistema operacional, inclusive sem JavaScript.
- O botão do cabeçalho grava a escolha em `localStorage`. Um script inline no `<head>` aplica `data-theme` antes da primeira pintura, então não há flash.

## Animações

- **Entrada das seções:** `data-reveal` com escalonamento via `data-i`, controlada por um IntersectionObserver em `Base.astro`. O estado oculto só vale com a classe `reveal-ready`: se o JavaScript falhar, nada fica invisível.
- **Animações contínuas** (brilho do hero, pulsos dos diagramas): têm a classe `ambient` e param com o botão “Pausar animações”. A escolha fica salva.
- **Números da faixa de métricas:** contam de 0 até o valor quando aparecem na tela. Com movimento reduzido ou animações pausadas, o valor aparece direto. O valor final já vem no HTML (funciona sem JavaScript) e o leitor de tela recebe a frase completa.
- **Movimento reduzido:** com `prefers-reduced-motion: reduce`, tudo fica estático e o botão de pausa some.
- **Navegação entre páginas:** usa View Transitions só onde o navegador tem suporte.
- **Ajustes:** durações e easing ficam nos tokens `--dur-*`, `--ease`, `--shift` e `--stagger`.

## Formulário de contato (Resend + Upstash)

O formulário envia para `/api/contact`, que manda um e-mail pelo [Resend](https://resend.com). O limite de envios e a proteção contra duplicidade ficam no [Upstash Redis](https://upstash.com) (plano gratuito). Os dois são acessados por `fetch`, sem SDK.

**Enquanto as variáveis não existirem, o envio fica desligado.** Nesse caso o formulário mostra um aviso e oferece:
- “Enviar pelo WhatsApp”, com a mensagem montada a partir dos campos;
- “Enviar por e-mail” (`mailto:`).

Ele nunca simula sucesso.

**Proteções do endpoint:**
- aceita só POST com JSON de até 10 KB;
- verifica a origem;
- valida no servidor;
- honeypot e tempo mínimo de preenchimento (3 s) contra robôs: nos dois casos a resposta é 200, sem envio;
- chave de idempotência (409 para duplicidade);
- 5 envios por hora por IP, compartilhados entre instâncias (o IP vira um hash HMAC e expira em 1 hora);
- limite global de 40 envios por dia (`GLOBAL_DAILY_LIMIT` em `src/lib/contact-handler.ts`), para conter abuso distribuído e o custo do Resend. Ao atingir, responde 429 e o formulário oferece WhatsApp e e-mail;
- contadores atômicos no Redis (`MULTI/EXEC`: a chave nunca fica sem expiração);
- falha fechada se o Redis estiver fora do ar (503);
- timeout de 8 s no Resend (502 em caso de falha, liberando nova tentativa);
- logs só com código e status.

Destinatário e remetente vêm apenas das variáveis do servidor.

### Ativar o envio

1. **Resend:**
   - crie a conta e verifique um domínio remetente (Domains → Add Domain), com os registros DNS indicados;
   - crie uma API key com permissão **Sending access**.
2. **Upstash:**
   - crie um banco Redis (região próxima de `gru1`/São Paulo, se houver);
   - copie `UPSTASH_REDIS_REST_URL` e `UPSTASH_REDIS_REST_TOKEN` (aba REST API).
3. **Vercel → Settings → Environment Variables (Production e Preview):**

   | Variável | Exemplo |
   | --- | --- |
   | `CONTACT_ENABLED` | `true` |
   | `RESEND_API_KEY` | `re_…` |
   | `CONTACT_FROM_EMAIL` | `Portfólio <contato@seu-dominio.com.br>` |
   | `CONTACT_TO_EMAIL` | caixa que recebe as mensagens |
   | `UPSTASH_REDIS_REST_URL` | `https://….upstash.io` |
   | `UPSTASH_REDIS_REST_TOKEN` | token REST |

4. Faça um novo deploy e envie uma mensagem de teste pela prévia.
   - `GET /api/contact` deve responder `{"enabled":true}`.
   - Para desligar, basta `CONTACT_ENABLED=false`.

Modelo das variáveis: `.env.example`. Nunca coloque valores reais no repositório.

## Deploy na Vercel

- `vercel.json` define só o framework (Astro) e `npm ci`. O build gera `.vercel/output`, que a Vercel publica diretamente.
- Os cabeçalhos de segurança vão para `.vercel/output/config.json` pela integração em `astro.config.ts`. Motivo: na Build Output API, a Vercel ignora `headers` do `vercel.json`.
- O redirecionamento 301 de `/projetos/websites` para `/projetos` fica em `redirects`, no `astro.config.ts`.

1. Cada push na `main` publica em produção; cada pull request ganha uma prévia (protegida por Vercel Authentication).
2. Prévias (`VERCEL_ENV=preview`) e builds locais saem com `noindex`. Só a produção é indexável.
3. Quando o domínio `ismaelcode.dev.br` estiver ativo:
   - adicione-o em **Settings → Domains**;
   - crie `SITE_URL=https://ismaelcode.dev.br`;
   - faça um novo deploy. Canonical, hreflang, Open Graph, JSON-LD, sitemap e robots passam a usar o domínio;
   - configure o endereço antigo (`*.vercel.app`) para redirecionar ao domínio, em **Settings → Domains**.

### Analytics (avaliação, não ativado)

Vercel Web Analytics e Speed Insights não usam cookies e não pedem banner. Mesmo assim, **não estão ativados**: dependem de autorização do proprietário e, no plano Hobby, têm cota mensal de eventos.
Se forem ativados:
- habilite em **Vercel → Analytics / Speed Insights** e adicione `@vercel/analytics` e `@vercel/speed-insights` (componentes Astro);
- confira a CSP (`astro.config.ts`): em produção os scripts vêm de `/_vercel/insights` e `/_vercel/speed-insights`, na mesma origem; teste na prévia antes de publicar;
- **nunca** envie eventos personalizados com conteúdo do formulário, nome, e-mail ou telefone; no máximo o nome do evento (ex.: `contato_whatsapp`).

## Currículo em PDF

Há dois PDFs, gerados a partir das páginas `/curriculo` e `/en/resume`, que leem os mesmos dados do site:
- `public/documents/curriculo-jose-ismael-correia.pdf` (português);
- `public/documents/resume-jose-ismael-correia-en.pdf` (inglês).

Os dois têm no máximo 2 páginas, texto selecionável, links clicáveis e estrutura marcada (tagged PDF), para leitura por ATS.

**Depois de mudar experiência, formação, competências ou projetos, regere os PDFs:**

```bash
npm run build && npm run resume && npm run build
```

O currículo público traz só a cidade, o e-mail e o WhatsApp. Não inclua CPF, endereço residencial nem documentos.

## Como substituir as fotografias

As fotos ficam em `src/assets/images/profile/` (retrato 4:5, pelo menos 960×1200 px):
- `hero.webp`: topo da página e imagem de compartilhamento;
- `about.webp`: seção “Sobre mim”;
- `professional.webp`: hoje fora do layout, mantida para uso futuro (testada na seção de contato, deixava o painel mais alto que o formulário).

1. Substitua o arquivo mantendo o nome. Para JPG ou PNG, mude a extensão no import de `src/data/profile.ts`.
2. Atualize o `alt` em `src/data/profile.ts`. Em fotos produzidas com IA, descreva a pessoa, sem afirmar que o cenário é o local de trabalho real.
3. Se trocou `hero.webp`, rode `npm run og` para refazer `public/og-image.png`.

## Como atualizar competências

Edite `src/data/skills.ts`. Cada item tem `level`:
- `'pratica'`: usada em projetos reais ou no trabalho;
- `'estudo'`: em estudo (borda tracejada).

O grupo `estudos` (`study: true`) lista temas de estudo, que não são apresentados como experiência.

## Como cadastrar projetos

1. Adicione um objeto em `src/data/projects.ts`. Campos:
   - textos: `slug`, `name`, `tagline`, `summary`, `context`, `problem`, `solution`, `role`;
   - funcionalidades: `features.implemented`, `features.experimental` e `features.planned`;
   - demais: `challenges`, `results`, `categories`, `status`, `tech`, `links`, `featured`.
   - Os 6 primeiros com `featured: true` aparecem na home; os outros ficam em “Ver todos”.
2. Diagrama (opcional): acrescente em `src/data/diagrams.ts` e informe o id em `architecture`.
   - Para casos de clientes, use `illustrative: true` e nomes genéricos.
3. Capas e capturas:
   - **Site publicado:** inclua o endereço em `scripts/screenshots.ts` e rode `npm run screenshots -- <nome>`.
     - Para gerar também a captura de celular, ponha o nome em `mobileSites`.
     - Se o site estiver fora do ar, a captura anterior é mantida.
   - **Sem site público:** inclua o slug em `covers` de `scripts/placeholders.ts` e rode `npm run placeholders`.
4. `results` só com números comprovados e autorizados. Nunca publique dados de clientes, prompts proprietários, IDs internos ou credenciais.
5. Inglês: acrescente os textos do projeto em `src/data/projects.en.ts`.
6. As páginas `/projetos/<slug>` e `/en/projects/<slug>` são geradas automaticamente, com navegação para o anterior e o próximo.
7. Galeria: quando o projeto tem mais de uma captura (`screenshots`), o estudo de caso mostra a galeria com ampliação. Use só capturas reais de telas públicas, sem dados de clientes. Vídeos, se um dia entrarem, devem carregar sob demanda e nunca tocar sozinhos.
8. Decisões de engenharia: ficam em `src/data/engineering.ts`. Trechos de código só de repositórios do proprietário, curtos, com link para o arquivo de origem e sem segredos, endereços internos ou código de clientes.

## Como alterar informações de contato

Edite `src/data/contact.ts`. Cada canal tem `enabled`; os desligados não aparecem em lugar nenhum:
- `email.address`;
- `whatsapp.number` (só dígitos, com DDI e DDD); o texto inicial da conversa, em cada idioma, fica em `whatsappMessage()`;
- `linkedin`, `github`, `instagram` (desligado por padrão);
- currículos: `resumePath(lang)`.

O selo “Aberto a oportunidades” é controlado por `availability` em `src/data/profile.ts`.

## Privacidade e segurança

- Sem rastreamento nem cookies. O tema e o rascunho do formulário ficam só no navegador do visitante.
- Sem segredos no repositório (`.env*` ignorado). As chaves do formulário existem só nas variáveis da Vercel.
- CSP gerada pelo Astro com hashes dos scripts e estilos, sem `unsafe-inline`. Cabeçalhos HSTS, X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy e COOP em todas as rotas.

## Como reverter

- **Reverter o código:** `git revert -m 1 <commit do merge>` na `main` e push; a Vercel publica a versão anterior.
- **Reverter só a publicação, na hora:** Vercel → Deployments → deploy anterior → **Promote to Production** (Instant Rollback).
- **Formulário com problema:** defina `CONTACT_ENABLED=false` e faça redeploy. O site volta a oferecer WhatsApp e e-mail.
- **Versão em inglês:** removê-la isolada não é recomendado (links hreflang e sitemap apontam para ela). Prefira reverter o merge inteiro.

## Licença

Todos os direitos reservados. Nenhuma licença de uso foi concedida até decisão do proprietário.
