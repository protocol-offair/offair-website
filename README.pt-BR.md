# OffAir Website

OffAir Website é o site institucional público do ecossistema OffAir. Ele explica produto, sistema de risco, fluxos técnicos, roadmap, camada comunitária de funding e posicionamento público em inglês e português.

Versão em inglês: [README.md](./README.md)

## Escopo

- Página principal pública.
- Página sobre o projeto.
- Página de backlog e roadmap.
- Explicações de tecnologias e fluxos.
- Páginas educativas sobre risco, score, policies e blocklist.
- Páginas de marca/manual.
- Rotas públicas para Gateway e Support quando necessário.

## Desenvolvimento

```bash
npm install
npm run typecheck
npm run build
npm run dev
```

## Posicionamento

OffAir deve ser descrito como infraestrutura de pagamento para Solana online e promessas offline de liquidação com risco limitado. Evite linguagem de banco, conta fiat ou custódia.

## Limites

O site não contém lógica backend de settlement, código mobile ou ferramentas de deploy de contrato inteligente. Esses componentes ficam em repositórios separados.
