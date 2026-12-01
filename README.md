# PlanoCerto — Comparador de Assinaturas e Simulador de Gastos

[![CI](https://github.com/MatheusAquinoo/projeto-final-ci/actions/workflows/ci.yml/badge.svg)](https://github.com/MatheusAquinoo/projeto-final-ci/actions/workflows/ci.yml)
[![CD — GitHub Pages](https://github.com/MatheusAquinoo/projeto-final-ci/actions/workflows/cd.yml/badge.svg)](https://github.com/MatheusAquinoo/projeto-final-ci/actions/workflows/cd.yml)
[![CodeQL SAST](https://github.com/MatheusAquinoo/projeto-final-ci/actions/workflows/codeql.yml/badge.svg)](https://github.com/MatheusAquinoo/projeto-final-ci/actions/workflows/codeql.yml)
[![Monitoramento Pós-Deploy](https://github.com/MatheusAquinoo/projeto-final-ci/actions/workflows/monitor.yml/badge.svg)](https://github.com/MatheusAquinoo/projeto-final-ci/actions/workflows/monitor.yml)
[![Docker — Build, Scan & GHCR](https://github.com/MatheusAquinoo/projeto-final-ci/actions/workflows/docker.yml/badge.svg)](https://github.com/MatheusAquinoo/projeto-final-ci/actions/workflows/docker.yml)

> **Aplicação publicada:** https://matheusaquinoo.github.io/projeto-final-ci/  
> **Repositório:** https://github.com/MatheusAquinoo/projeto-final-ci  
> **Imagem Docker (GHCR):** `ghcr.io/matheusaquinoo/projeto-final-ci:latest`

---

## 1. Sobre o projeto

O **PlanoCerto** é uma **Single Page Application (SPA)** desenvolvida como trabalho final da disciplina de **Integração Contínua**. O foco central do projeto é demonstrar, na prática e de ponta a ponta, um processo completo e automatizado de engenharia de software moderna:

**Código → Git / Branches / PRs → Qualidade & Análise Estática → Testes & Cobertura → Segurança (Deps, SAST, Secrets, SBOM) → Build & Artefato → Deploy Automatizado → Monitoramento Pós-Deploy → Containerização Docker (Bônus)**

O desenvolvimento foi conduzido de forma incremental em três entregas versionadas (`v0.1.0`, `v0.2.0` e `v1.0.0`), com histórico auditável de Pull Requests, execuções de pipeline, bloqueios reais por falhas e correções rastreáveis.

---

## 2. Serviço proposto

O **PlanoCerto** oferece um serviço Web utilitário voltado ao controle financeiro de assinaturas digitais (streaming de vídeo, música, armazenamento em nuvem, jogos e produtividade). O usuário pode explorar planos disponíveis, filtrar conforme seu orçamento, comparar opções lado a lado e simular o impacto mensal, anual e compartilhado do seu combo.

**Potencial de monetização previsto na interface:**

- **Banner patrocinado** no topo (`SponsoredBanner`), reservado para campanhas de parceiros ou cashback afiliado;
- **Cards com selo `Parceiro em Destaque` / `Oferta Patrocinada`** no catálogo, ordenados prioritariamente no modo de ordenação por **Relevância**.

Não há cobrança ou integração de pagamento implementada — a monetização é representada visualmente como parte da proposta de produto.

---

## 3. Funcionalidades

- **Catálogo de assinaturas digitais** (`src/data/plans.json`) com 12 planos em 5 categorias (`Streaming`, `Música`, `Nuvem`, `Jogos`, `Produtividade`);
- **Busca textual instantânea** por provedor, nome do plano, categoria ou benefícios;
- **Filtros combinados** por categoria, teto de preço mensal (`R$ 25`, `R$ 40`, `R$ 60`), opção _Apenas sem anúncios_ e redefinição rápida;
- **Ordenação** por relevância (mantendo itens patrocinados em destaque), menor preço, maior preço e melhor avaliação;
- **Simulador de Combo**:
  - Alternância entre cobrança **Mensal** e **Anual**;
  - Cálculo automático de total mensal efetivo, total anual e **economia no plano anual**;
  - **Rateio por pessoa** (1 a 6 pessoas);
  - Persistência automática do combo em `localStorage` com tratamento seguro para dados corrompidos;
- **Comparador Lado a Lado** para até 3 planos simultâneos, com indicador automático de **Melhor custo-benefício** baseado em avaliação, ausência de anúncios e custo por tela/conta.

---

## 4. Tecnologias utilizadas

| Camada                           | Tecnologia                                                                                         | Finalidade                                                                           |
| -------------------------------- | -------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| **Interface (SPA)**              | React 19, TypeScript 5.8, Vite 6, Tailwind CSS 4, Lucide Icons                                     | Construção da SPA responsiva e tipada                                                |
| **Testes & Cobertura**           | Vitest 5, React Testing Library, `user-event`, `@vitest/coverage-v8`, jsdom                        | Testes unitários, integração e _quality gate_ de cobertura ≥ 80%                     |
| **Qualidade & Análise Estática** | ESLint 9, `typescript-eslint`, `eslint-plugin-sonarjs`, `eslint-plugin-jsx-a11y`, Prettier, `tsc`  | Padronização, acessibilidade, complexidade cognitiva e checagem de tipos             |
| **Segurança**                    | `npm audit`, Dependency Review Action, Dependabot, CodeQL SAST, Gitleaks, `npm sbom` (SPDX), Trivy | Análise de dependências, SAST, _secret scanning_, _supply chain_ e scan de container |
| **CI/CD & Hospedagem**           | GitHub Actions + GitHub Pages (`build_type: workflow`)                                             | Automação completa de validação, build, artefato e deploy                            |
| **Observabilidade**              | GitHub Actions (`schedule` cron) + GitHub Issues API                                               | Monitoramento contínuo pós-deploy com alertas automáticos                            |
| **Containerização (Bônus)**      | Docker multi-stage (`node:22-alpine` → `nginx-unprivileged:alpine-slim`), Docker Compose, GHCR     | Empacotamento portátil, endurecido (não-root) e publicado em registry                |

---

## 5. Arquitetura da aplicação

A aplicação é 100% client-side (SPA estática) e separa claramente **camada de domínio pura** (`src/domain/`), **gerenciamento de estado/persistência** (`src/hooks/`) e **componentes de apresentação** (`src/components/`), facilitando testes unitários e de integração.

```mermaid
flowchart TD
  Data["src/data/plans.json (Catálogo Estático)"] --> App["src/App.tsx"]
  App --> FiltersDomain["src/domain/filters.ts (Busca, Filtros, Ordenação)"]
  App --> Hook["src/hooks/useCombo.ts (Estado + localStorage)"]
  Hook --> CalcDomain["src/domain/calculations.ts (Totais, Economia, Rateio, Custo-Benefício)"]
  App --> UI["Componentes UI (Header, SponsoredBanner, SearchFilters, ComboSummary, ComparePanel, PlanCard, Footer)"]
```

### Como executar localmente

```bash
# 1. Instalar dependências respeitando o lockfile
npm ci

# 2. Iniciar servidor de desenvolvimento
npm run dev

# 3. Executar toda a suíte de qualidade, testes, cobertura e build
npm run check
```

---

## 6. Estratégia de branches e versionamento

O repositório adota o **GitHub Flow**, adequado a entregas contínuas em SPA com deploy automatizado:

- A branch **`main`** representa sempre o código pronto para produção e possui **Branch Protection** ativa (5 _status checks_ obrigatórios + `enforce_admins: true`, bloqueio de _force push_ e deleção).
- Toda alteração nasce em uma branch curta e semântica (`feat/*`, `fix/*`, `test/*`, `ci/*`, `docs/*`) e é integrada à `main` exclusivamente via **Pull Request** usando o template `.github/pull_request_template.md`.
- Os commits seguem **Conventional Commits** (`feat:`, `fix:`, `test:`, `ci:`, `docs:`, `chore:`).
- O versionamento segue **SemVer** com tags anotadas e GitHub Releases:
  - `v0.1.0` — Fundação da SPA, catálogo, simulador, comparador, lint e testes locais;
  - `v0.2.0` — Pipelines de CI, CodeQL, Dependabot, proteção da `main`, evidência de bloqueio e deploy no GitHub Pages;
  - `v1.0.0` — Monitoramento pós-deploy, bônus Docker + Trivy + GHCR e documentação consolidada.

```mermaid
flowchart LR
  Main0["main (v0.1.0)"] --> Branch["branch curta (feat/*, ci/*, docs/*)"]
  Branch --> PR["Pull Request"]
  PR --> Checks{"Checks obrigatórios (CI + CodeQL)"}
  Checks -- "Falha" --> Fix["Correção na branch"]
  Fix --> PR
  Checks -- "Sucesso" --> Merge["Merge na main"]
  Merge --> CD["CD (GitHub Pages) + Docker (GHCR)"]
```

---

## 7. Pipeline CI/CD

O projeto organiza a automação em **5 workflows especializados** em `.github/workflows/`:

1. **`ci.yml` (`CI`)**: dispara em `push` e `pull_request` na `main` (e `workflow_dispatch`). Executa em paralelo os jobs `Qualidade e Análise Estática`, `Testes e Cobertura` e `Segurança (Deps, Secrets e SBOM)`. Somente se os três passarem (`needs: [quality, test, security]`), executa `Build e Artefato`.
2. **`codeql.yml` (`CodeQL SAST`)**: análise estática de segurança em `push`, `pull_request` e agendamento semanal.
3. **`cd.yml` (`CD — GitHub Pages`)**: dispara via `workflow_run` somente quando o workflow `CI` conclui com sucesso em um `push` na `main`. Baixa o artefato `plano-certo-dist` já validado e o publica no GitHub Pages sem rebuildar.
4. **`monitor.yml` (`Monitoramento Pós-Deploy`)**: verifica periodicamente a aplicação publicada a cada 30 minutos (`cron: '*/30 * * * *'`).
5. **`docker.yml` (`Docker — Build, Scan & GHCR`)**: valida build multi-stage, executa smoke test do container, faz scan com Trivy e publica no GHCR na `main` e em tags `v*`.

```mermaid
flowchart LR
  Event["Commit / Pull Request"] --> Q["Qualidade (Prettier + ESLint + tsc)"]
  Event --> T["Testes + Cobertura >= 80%"]
  Event --> S["Segurança (npm audit + Dep Review + Gitleaks + SBOM)"]
  Event --> CQL["CodeQL SAST"]
  Q --> B["Build e Artefato (dist/ + SHA-256)"]
  T --> B
  S --> B
  B -- "Push na main (workflow_run)" --> CD["CD — GitHub Pages (sem rebuild)"]
  CD --> Live["Aplicação Pública"]
  Mon["Monitoramento Cron (30 min)"] --> Live
```

Qualquer falha relevante em formatação, lint, tipagem, teste, cobertura, vulnerabilidade `HIGH`/`CRITICAL`, _secret scanning_ ou análise SAST **interrompe o pipeline**, impede a geração do artefato e bloqueia o merge na `main`.

---

## 8. Testes automatizados

Os testes utilizam **Vitest 5** com ambiente `jsdom` e **React Testing Library**:

- **Testes unitários de domínio:**
  - `src/domain/filters.test.ts` — formatação BRL, desconto anual e casos de borda, busca textual, filtros combinados e ordenação (incluindo prioridade de itens patrocinados);
  - `src/domain/calculations.test.ts` — cálculo mensal/anual, economia anual, rateio com _clamping_ de limites, alternância de listas com teto máximo e algoritmo de melhor custo-benefício;
- **Testes de integração de interface:**
  - `src/App.test.tsx` — renderização completa, filtros, estado vazio, persistência e recuperação de `localStorage` corrompido, comparador lado a lado (limite de 3 planos) e versão no rodapé.

### Critério automatizado de cobertura (Quality Gate)

Configurado em `vitest.config.ts` com `@vitest/coverage-v8`: **mínimo obrigatório de 80%** em _Statements_, _Branches_, _Functions_ e _Lines_. Caso a cobertura caia abaixo de 80%, o comando `npm run test:coverage` falha e interrompe o pipeline.

| Métrica        | Cobertura Atual | Mínimo Exigido |
| -------------- | --------------- | -------------- |
| **Statements** | **98,68%**      | 80%            |
| **Branches**   | **96,85%**      | 80%            |
| **Functions**  | **97,10%**      | 80%            |
| **Lines**      | **98,58%**      | 80%            |

O pipeline publica a tabela de cobertura no `$GITHUB_STEP_SUMMARY` e armazena o relatório completo (`HTML` + `lcov` + `json-summary`) no artefato `coverage-report`.

---

## 9. Qualidade de código

O job `Qualidade e Análise Estática` valida automaticamente todos os arquivos do projeto:

- **Prettier (`npm run format:check`)**: garante estilo consistente entre Windows e Linux (com `.gitattributes` forçando `LF`);
- **ESLint 9 (`npm run lint` com `--max-warnings=0`)**:
  - `@eslint/js` + `typescript-eslint`: regras estritas para JS/TS;
  - `eslint-plugin-sonarjs`: análise estática de _code smells_, duplicação de strings e limite de complexidade cognitiva (`<= 15`);
  - `eslint-plugin-jsx-a11y`: análise estática de acessibilidade (rótulos, botões semânticos, atributos ARIA);
  - `eslint-plugin-react-hooks` e `eslint-plugin-react-refresh`;
- **TypeScript (`npm run typecheck`)**: compilação estrita (`strict: true`, `noUnusedLocals`, `noUnusedParameters`) sem emissão de arquivos.

---

## 10. Segurança

A segurança foi incorporada em múltiplas camadas ao repositório e ao pipeline:

| Mecanismo                         | Ferramenta                                                                                                | Justificativa                                                                                                 |
| --------------------------------- | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| **Análise de dependências**       | `npm audit --audit-level=high` + **Dependabot** (`.github/dependabot.yml`)                                | Detecta vulnerabilidades conhecidas no lockfile (`npm ci`) e abre PRs automáticos de atualização semanalmente |
| **Revisão de dependências em PR** | `actions/dependency-review-action@v4`                                                                     | Bloqueia antes do merge qualquer nova dependência ou GitHub Action com CVE `HIGH`/`CRITICAL`                  |
| **SAST**                          | **GitHub CodeQL** (`.github/workflows/codeql.yml`)                                                        | Análise semântica de código JS/TS com suítes `security-extended` e `security-and-quality`                     |
| **Secret Scanning**               | **Gitleaks** (`gitleaks/gitleaks-action@v2`) + GitHub Secret Scanning & Push Protection                   | Inspeciona todo o histórico de commits (`fetch-depth: 0`) impedindo vazamento de chaves e tokens              |
| **Supply Chain (SBOM)**           | `npm sbom --sbom-format spdx`                                                                             | Gera inventário padronizado de componentes (`sbom.spdx.json`) publicado como artefato `sbom-spdx`             |
| **Scan de imagem Docker**         | **Trivy** (`aquasecurity/trivy-action@v0.36.0`)                                                           | Bloqueia imagens com CVEs `HIGH`/`CRITICAL` corrigíveis antes da publicação no GHCR                           |
| **Segredos e menor privilégio**   | `permissions:` explícitas por workflow/job + `vars` (`VITE_BASE_PATH`, `APP_PUBLIC_URL`) + `.env.example` | Nenhuma credencial hardcoded; cada job recebe apenas as permissões estritamente necessárias                   |

---

## 11. Build e artefatos

- **Como o build é realizado:** o comando `npm run build` executa primeiro a verificação de projeto TypeScript (`tsc -b`) e em seguida o empacotador **Vite** (`vite build`), aplicando a variável `VITE_BASE_PATH` (`/projeto-final-ci/` para GitHub Pages ou `/` para Docker/local).
- **Quais arquivos constituem o artefato:** o diretório `dist/`, contendo `index.html` e os bundles otimizados/minificados em `dist/assets/index-<hash>.js` e `dist/assets/index-<hash>.css` com _cache busting_ por hash de conteúdo.
- **Em qual etapa é produzido:** no job `Build e Artefato` do workflow `ci.yml`, somente após aprovação de `quality`, `test` e `security`. O workflow gera um manifesto SHA-256 dos arquivos de `dist/` no Job Summary e faz upload do artefato `plano-certo-dist` (`actions/upload-artifact@v4`).
- **Como é utilizado na publicação:** o workflow `cd.yml` baixa exatamente o artefato `plano-certo-dist` da execução aprovada do `CI` (`actions/download-artifact@v4` por `run-id`), empacota-o com `actions/upload-pages-artifact@v3` e publica no GitHub Pages com `actions/deploy-pages@v4` — garantindo que o que vai para produção é **exatamente** o artefato validado, sem rebuild.

---

## 12. Deploy

A aplicação está hospedada no **GitHub Pages** com HTTPS forçado e modo de build via Actions (`build_type: workflow`):

- **URL pública:** https://matheusaquinoo.github.io/projeto-final-ci/
- **Gatilho automatizado:** evento `workflow_run` em `.github/workflows/cd.yml`, disparado apenas quando `CI` termina com `conclusion == 'success'` na branch `main` (também suporta disparo manual via `workflow_dispatch`).

---

## 13. Monitoramento e observabilidade

O monitoramento foi implementado em um workflow independente (`.github/workflows/monitor.yml`), separando claramente as duas responsabilidades:

- **CI/CD (`ci.yml` + `cd.yml`):** garante se uma **nova versão** está válida e pode ser publicada.
- **Monitoramento (`monitor.yml`):** verifica continuamente se a **versão já publicada** permanece disponível e funcional para os usuários.

### Como identifica disponibilidade ou indisponibilidade

1. Executa automaticamente a cada **30 minutos** (`cron: '*/30 * * * *'`) e também sob demanda (`workflow_dispatch`).
2. Faz requisições HTTP à URL pública (`vars.APP_PUBLIC_URL`) com até **3 tentativas** (intervalo de 5s entre falhas para evitar falsos positivos).
3. Considera a aplicação **disponível (`healthy`)** somente quando **todos** os critérios passam simultaneamente:
   - conexão concluída sem erro de rede/timeout (`curl` exit `0`);
   - status HTTP exatamente `200`;
   - presença do marcador esperado da aplicação no HTML (`PlanoCerto`) e do container SPA (`id="root"`).
4. Registra latência, status HTTP, tentativas e timestamp UTC no `$GITHUB_STEP_SUMMARY` e no histórico do GitHub Actions.
5. **Gestão automática de incidentes:** se todas as tentativas falharem, o workflow abre automaticamente uma **GitHub Issue** com as labels `monitoring` e `incident` (ou comenta na Issue já aberta para evitar duplicatas) e falha o job. Assim que uma execução posterior confirmar o restabelecimento, o workflow comenta na Issue e a fecha automaticamente.

---

## 14. Docker (bônus)

A containerização foi implementada como requisito bônus e integrada ao pipeline em `.github/workflows/docker.yml`:

- **`Dockerfile` multi-stage:**
  - Estágio `builder` (`node:22-alpine`): instala dependências com `npm ci` e gera o build estático `dist/` (`VITE_BASE_PATH=/`);
  - Estágio `runtime` (`nginxinc/nginx-unprivileged:alpine-slim`): aplica `apk upgrade --no-cache` para remediar CVEs de pacotes do SO, executa como usuário **não-root (`USER 101`)** na porta `8080`, serve a SPA com `docker/nginx.conf` (`try_files`, gzip, headers de segurança e endpoint `/healthz`) e inclui `HEALTHCHECK` nativo.
- **Pipeline Docker (`docker.yml`):** executa build Buildx com cache, sobe o container no runner para um **smoke test real** (`/healthz` + verificação do HTML em `/`), executa **scan Trivy** (`CRITICAL,HIGH`, bloqueando se houver CVEs corrigíveis) e publica automaticamente a imagem no **GitHub Container Registry (GHCR)** na `main` e em tags `v*`.

### Executando com Docker localmente

```bash
# Opção 1: Via Docker Compose (build local)
docker compose up --build

# Opção 2: Baixando a imagem publicada no GHCR
docker run --rm -p 8080:8080 ghcr.io/matheusaquinoo/projeto-final-ci:latest
```

Acesse em `http://localhost:8080` (e health check em `http://localhost:8080/healthz`).

---

## 15. Evidências

Todas as evidências abaixo são execuções reais e públicas no repositório:

| Evidência                                             | Descrição                                                                                                                                                                                             | Link direto                                                                                                                                                                                                                                                               |
| ----------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Aplicação publicada**                               | SPA PlanoCerto em produção no GitHub Pages                                                                                                                                                            | https://matheusaquinoo.github.io/projeto-final-ci/                                                                                                                                                                                                                        |
| **Bloqueio por falha de teste (CI Gate)**             | PR #18 com falha proposital em `Testes e Cobertura` pulando `Build e Artefato` e ficando `BLOCKED` na `main`, seguido do commit de correção e aprovação                                               | [PR #18](https://github.com/MatheusAquinoo/projeto-final-ci/pull/18) · [Execução falha](https://github.com/MatheusAquinoo/projeto-final-ci/actions/runs/46635162587/job/142599618299)                                                                                     |
| **Bloqueio real de segurança (Supply Chain + Trivy)** | No PR #20, `dependency-review-action` bloqueou `trivy-action@0.30.0` (`GHSA-69fq-xp46-6x23`) e o Trivy bloqueou 75 CVEs na imagem base até o endurecimento com `alpine-slim` + `apk upgrade` (0 CVEs) | [PR #20](https://github.com/MatheusAquinoo/projeto-final-ci/pull/20) · [Bloqueio Supply Chain](https://github.com/MatheusAquinoo/projeto-final-ci/actions/runs/46661114911) · [Trivy 0 CVEs](https://github.com/MatheusAquinoo/projeto-final-ci/actions/runs/46662485617) |
| **Pipeline CI completo + Artefatos**                  | Execução verde na `main` gerando `coverage-report`, `sbom-spdx` e `plano-certo-dist`                                                                                                                  | [CI Run](https://github.com/MatheusAquinoo/projeto-final-ci/actions/runs/46635706288)                                                                                                                                                                                     |
| **Deploy CD reutilizando artefato**                   | `workflow_run` baixando `plano-certo-dist` e publicando no GitHub Pages sem rebuild                                                                                                                   | [CD Run](https://github.com/MatheusAquinoo/projeto-final-ci/actions/runs/46635838921)                                                                                                                                                                                     |
| **CodeQL SAST**                                       | Análise estática JS/TS sem alertas                                                                                                                                                                    | [Workflow CodeQL](https://github.com/MatheusAquinoo/projeto-final-ci/actions/workflows/codeql.yml)                                                                                                                                                                        |
| **Dependabot ativo**                                  | PRs automáticos abertos pelo Dependabot para `npm` e `github-actions`                                                                                                                                 | [Pull Requests](https://github.com/MatheusAquinoo/projeto-final-ci/pulls?q=is%3Apr+author%3Aapp%2Fdependabot)                                                                                                                                                             |
| **Monitoramento Pós-Deploy**                          | Execução real validando `HTTP 200`, latência e conteúdo HTML da SPA                                                                                                                                   | [Monitor Run](https://github.com/MatheusAquinoo/projeto-final-ci/actions/runs/46660826448)                                                                                                                                                                                |
| **Docker no GHCR (Bônus)**                            | Workflow de build, smoke test, Trivy e push da imagem para `ghcr.io`                                                                                                                                  | [Workflow Docker](https://github.com/MatheusAquinoo/projeto-final-ci/actions/workflows/docker.yml)                                                                                                                                                                        |
| **Histórico de Releases**                             | Evolução incremental versionada (`v0.1.0` → `v0.2.0` → `v1.0.0`)                                                                                                                                      | [Releases](https://github.com/MatheusAquinoo/projeto-final-ci/releases)                                                                                                                                                                                                   |
