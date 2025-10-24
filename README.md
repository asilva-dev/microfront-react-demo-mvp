# Micro Frontends React – Host & Remote

Arquitetura demonstrativa de Micro-Frontends usando Webpack Module Federation, com foco em simplicidade para palestra e exploração de compartilhamento de UI e tokens de design.

## Objetivos
1. Mostrar isolamento de deploy entre Host e Remote.
2. Compartilhar dependências (React, ReactDOM) como singletons (evita múltiplas cópias).
3. Expor e consumir componentes de UI e um arquivo de tema.
4. Base para evoluir em direção a um design system remoto.

## Tecnologias
- React 18
- Webpack 5 + Module Federation
- React Refresh (Fast Refresh)
- ESLint + Prettier
- CSS Variables

## Arquitetura
```
┌────────────┐          consumo dinâmico           ┌──────────────┐
│    Host    │  import('Remote/App') / Button ==>  │    Remote    │
│ (porta3000)│                                      │ (porta4000) │
└─────┬──────┘                                      └──────┬───────┘
      │ shared(singleton)  react, react-dom               │
      └───────────────────────────────────────────────────┘
```
Remote expõe: `./App`, `./Button`, `./theme` em `moduleEntry.js`.

Exemplo Lazy:
```js
const RemoteApp = React.lazy(() => import('Remote/App'));
```

## Estrutura
```
host/        # App principal (consumidor)
remote/      # App remoto (provedor)
.eslintrc.json
.prettierrc
```

## Execução
```bash
yarn
yarn start
```
URLs:
- Host: http://localhost:3000
- Remote: http://localhost:4000

Scripts úteis:
```bash
yarn lint      # ESLint nas duas apps
yarn format    # Prettier write
```

## Design Tokens
Definidos via CSS Variables nos `index.html` de cada micro-frontend e exportados em `remote/src/theme.js`.

| Token | CSS Var | Valor |
|-------|---------|-------|
| Primária | --color-primary | #11b1ff |
| Primária forte | --color-primary-strong | #006cff |
| Background | --color-bg | #ffffff |
| Texto | --color-text | #9aa1ab |
| Borda | --color-border | #d7dde3 |

### Alterar a Paleta
1. Editar variáveis em `host/public/index.html` e `remote/public/index.html`.
2. (Evolução) Criar micro-frontend `design-system` para centralizar tokens.

## Button
Classes: `.button` & `.button--secondary`.
Estados: hover, active, focus-visible (acessível).

## Fluxo de Navegação
1. Host exibe card local e botão para Remote.
2. Remote exibe card local e botão para Host.

## Troubleshooting
| Problema | Causa | Solução |
|----------|-------|---------|
| Porta em uso | Dev server antigo | `lsof -nP -iTCP:3000` / `kill <pid>` |
| Mudança não recarrega | HMR travado | Reiniciar `yarn start` |
| Duplicação React | Falta singleton | Verificar `shared` no webpack |

## Próximos Passos
- Dark mode com `prefers-color-scheme`.
- Storybook como micro-frontend de documentação.
- Testes de contrato (Pact) entre Host e Remote.
- Lint de boundaries (impedir imports diretos fora de módulos federados).

## Pontos para a Palestra
1. Diferença build-time vs runtime federation.
2. Singletons & compartilhamento de dependências.
3. Evolução para design system remoto.
4. Riscos: version drift, coupling, fallback / graceful degradation.

## Licença
MIT

---
Sugestões e melhorias são bem-vindas.
