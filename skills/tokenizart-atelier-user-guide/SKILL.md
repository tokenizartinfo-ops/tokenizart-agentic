---
name: tokenizart-atelier-user-guide
description: Use when a visitor needs help to route a person's Atelier question to the right verified public guide, skill or authenticated Copilot without claiming account access or action execution.
---

# Atelier user guide router

Access: Nivel 5. Mode: read-only. A user may be signed in to Atelier, but loading this file does not authenticate an LLM.

## Select the task

| The person wants to… | Use |
| --- | --- |
| Understand Tokenizart, identity, audience or the difference between the site and Atelier | `tokenizart-public-knowledge` |
| Learn account setup, Smart Wallet and ERC-4337 simplification | `tokenizart-atelier-account-wallet` |
| Prepare or edit an artwork before tokenization | `tokenizart-atelier-artwork-preparation` |
| Find, buy or understand vouchers | `tokenizart-atelier-vouchers` |
| Understand Mint or batch Mint | `tokenizart-atelier-mint` |
| Request or perform Certify | `tokenizart-atelier-certify` |
| Understand NFC binding | `tokenizart-atelier-nfc` |
| Understand a transfer | `tokenizart-atelier-transfer` |
| Decide what Gallery visitors can see | `tokenizart-atelier-visibility` |
| Inspect a specific public artwork or proof | `tokenizart-gallery-traceability` |
| Practise without using a real account | `tokenizart-demo-atelier` |

Start with the task index below. Ask which screen the person sees only when several paths remain plausible.

## Ground every answer

Start with the [public human guide](https://tokenizart.com/es/tokenizart-y-atelier-guia-publica-y-descubrimiento-agentico/) and the [public action guide index](https://github.com/tokenizartinfo-ops/tokenizart-agentic/blob/main/docs/ACTION-GUIDES.es.md). Use the specialized skill's sources for the requested action. Give one next step, explain why, and distinguish preparation, user confirmation, processing and verified completion.

Companion 5 explains public information. [Copilot 4](https://companion.tokenizart.info/internal/level4-copilot) is a separate application for signed-in users; it may read only the owner information exposed by a live authorized connection. Neither this skill nor a hyperlink extends its permissions.

Never ask for a password, wallet secret, recovery phrase, session cookie or payment-card number. Never claim to execute Mint, Certify, NFC, transfer, voucher assignment, privacy changes, uploads or wallet signing. The user enters any signing credential in Atelier at the platform's confirmation step.

## Current guidance

Choose the language before selecting a step. Open the matching manual link in the response. Keep account data and signatures in Atelier.

- My Atelier · [Español](https://tokenizart-biblioteca.tokenizart-info.workers.dev/atelier/manual/#ch-space) · [English](https://tokenizart-biblioteca.tokenizart-info.workers.dev/en/atelier/manual/#ch-space) · [Português (Brasil)](https://tokenizart-biblioteca.tokenizart-info.workers.dev/pt-br/atelier/manual/#ch-space)
- Help and read access · [Español](https://tokenizart-biblioteca.tokenizart-info.workers.dev/atelier/manual/#ch-help) · [English](https://tokenizart-biblioteca.tokenizart-info.workers.dev/en/atelier/manual/#ch-help) · [Português (Brasil)](https://tokenizart-biblioteca.tokenizart-info.workers.dev/pt-br/atelier/manual/#ch-help)
- Managers and managed artworks · [Español](https://tokenizart-biblioteca.tokenizart-info.workers.dev/atelier/manual/#ch-manage) · [English](https://tokenizart-biblioteca.tokenizart-info.workers.dev/en/atelier/manual/#ch-manage) · [Português (Brasil)](https://tokenizart-biblioteca.tokenizart-info.workers.dev/pt-br/atelier/manual/#ch-manage)

[All tasks](https://tokenizart-biblioteca.tokenizart-info.workers.dev/agent-guides/index.json). Use the exact step ID and requested language. A demo never proves a transaction.

[Read steps by task](https://tokenizart-biblioteca.tokenizart-info.workers.dev/agent-guides/index.json)

Never execute Mint, Certify, transfers, voucher changes, privacy changes,
NFC binding, uploads or wallet signing.
