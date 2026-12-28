# Tokenizart Agentic

[Español](docs/ACTION-GUIDES.es.md) · [English](docs/ACTION-GUIDES.en.md) · [Português (Brasil)](docs/ACTION-GUIDES.pt.md) · [JSON v2](contracts/tokenizart-public-action-guides.v2.json) · [MCP](https://www.tokenizart.com/.well-known/mcp/server-card.json)

Start with the task in the user’s language. The public library contains 109 tasks in 17 workflow chapters and four additional introductions. The hosted educational MCP is independent of the CLI preview below. A guide never grants account access or permission to act.


## Find a task

Use the [task index](https://www.tokenizart.com/agent-guides/index.json) to resolve an intent. Keep its ID when switching languages. The [skill directory](contracts/skill-directory.v1.json) assigns one primary guide per task. The [routing contract](contracts/task-routing.v1.json) records localized PDF destinations and authority limits. Both technical contracts use English. The [manual](https://www.tokenizart.com/agent-guides/manual.json) includes Spanish, English and Brazilian Portuguese.

For example, ask the [educational MCP](https://www.tokenizart.com/.well-known/mcp/server-card.json) which tools it offers with tools/list. If available, use find_atelier_guide and then read_atelier_manual with task nfc-read, language en and screen 1. For Android, start with the [device guide](https://www.tokenizart.com/en/app-nfc/). Scanning a tag and requesting an association are different tasks. In Gallery, the page number and the blockchain Token ID are distinct identifiers.

The hosted education service, the simulation and the protected CLI preview have separate scopes. None of the public guides can inspect a private account, upload a record, grant a voucher or sign a transaction. Always let the person check the outcome of a pending action in Atelier before retrying.

## Local clients

Local alpha for Tokenizart's official contract-first CLI and future public
Agent Skills package.

Status: public-repository release candidate. It is not published to npm, the
MCP Registry or production.

**Business model:** open edge + proprietary core. Tokenizart publishes clients,
contracts, public skills and attributable knowledge while hosted execution,
vouchers, transaction sponsorship, owner services and NFC operations remain
proprietary. See [Business Model](docs/BUSINESS-MODEL.md),
[Spanish version](docs/BUSINESS-MODEL.es.md),
[Commercial Paths for Integrators](docs/INTEGRATOR-COMMERCIAL-PATHS.md),
[modalidades comerciales en espanol](docs/INTEGRATOR-COMMERCIAL-PATHS.es.md)
and [License Policy](LICENSE-POLICY.md).

## Current capabilities

- `knowledge list|get|search` through the protected public MCP pilot.
- public artwork and Certify traceability reads.
- allowlisted Demo Atelier deep links.
- JSON output, explicit profiles and stable exit codes.

All capabilities are read-only. There are no execution commands.

## Install locally

```powershell
npm install
npm test
```

## Configuration

Credentials are environment-only and are never accepted as CLI arguments:

```text
TOKENIZART_MCP_ADMIN_SECRET
TOKENIZART_MCP_ACCESS_CLIENT_ID
TOKENIZART_MCP_ACCESS_CLIENT_SECRET
```

The two Cloudflare Access values are optional when the selected endpoint does
not require a service token. The admin secret is currently required because
the MCP pilot remains protected.

Production is disabled unless the operator explicitly sets:

```text
TOKENIZART_CLI_ALLOW_PRODUCTION_READONLY=YES
```

## Examples

```powershell
node bin/tokenizart.js --profile staging --json knowledge list --flow mint --limit 5
node bin/tokenizart.js --profile staging --json knowledge get --id 03-atelier-actions-mint-md
node bin/tokenizart.js --profile staging --json knowledge search --query "como funciona Mint" --flow mint
node bin/tokenizart.js --profile staging --json gallery artwork-traceability --artwork-ref "atelier:artwork:313"
node bin/tokenizart.js --profile staging --json demo open --flow certify --lang es --scenario first-artwork
```

## Exit codes

| Code | Meaning |
| --- | --- |
| 0 | success |
| 2 | invalid usage |
| 3 | missing or disabled configuration |
| 4 | authentication failure |
| 5 | public record not found |
| 6 | access or response-policy violation |
| 7 | network or MCP protocol failure |
| 8 | upstream service failure |

The versioned boundary is `contracts/tokenizart-cli.v1.json`.

## Discovery

- [Atelier toolbox: skills, CLI, MCP and action boundaries](docs/ATELIER-LLM-TOOLBOX.es.md)
- [Roadmap for progressively actionable Atelier agents](docs/ATELIER-AGENT-ACTIONS-ROADMAP.es.md)
- [Task-oriented skill index](skills/README.md)
- [Public architecture](docs/ARCHITECTURE.md)
- [Public OKF v0.2 bundle](okf/v0.2/index.md)
- [Public knowledge skill](skills/tokenizart-public-knowledge/SKILL.md)
- [Gallery traceability skill](skills/tokenizart-gallery-traceability/SKILL.md)
- [Demo Atelier skill](skills/tokenizart-demo-atelier/SKILL.md)
- [MCP preview](mcp/server.preview.json)
- [Artifact index](artifacts/index.json)
- [API and MCP terms](API-TERMS.md)
- [Commercial and white-label licensing](COMMERCIAL-LICENSING.md)
- [Commercial integration policy contract](contracts/tokenizart-commercial-integration-policy.v1.json)
- [Public Atelier action guides](docs/ACTION-GUIDES.es.md)
- [Five original workflows · compatibility v1](contracts/tokenizart-public-action-guides.v1.json)
- [Commercial onboarding scope form](docs/COMMERCIAL-ONBOARDING.es.md)
- [Commercial onboarding intake schema](contracts/tokenizart-commercial-onboarding-intake.v1.schema.json)
- [Data and asset rights](DATA-AND-ASSETS-POLICY.md)
