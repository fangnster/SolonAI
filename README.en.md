# SolonAI | AI-Assisted DeFi Workspace for Solana

**[View all 5 interface screenshots →](#interface-preview)**

[简体中文](README.md) · English

SolonAI is an AI-assisted DeFi application for Solana users. It brings **wallet holdings, swap quotes, strategy analysis, and risk information** into one workspace. Users can see what their wallet holds, estimate what a swap would return, and understand the risks to consider before taking action.

## What users can do

| Feature | What it offers |
| --- | --- |
| Wallet dashboard | Connect a Solana wallet, view SOL and SPL token balances, distinguish separate accounts for the same token, and see when balances were read. |
| Swap quotes | Specify the tokens and input amount through a quote API, estimate the output amount, and set a slippage tolerance. |
| AI chat and strategy exploration | Ask questions about DeFi protocols in plain language. The strategy module uses an investment amount, risk preference, and time horizon to generate options for review. |
| Risk review | View risk assessments, alerts, transaction history, and token approvals together to identify activity that warrants a closer look. |

## Interface preview

**Wallet dashboard.** The overview shows SOL and USDC holdings. Balances, returns, and risk labels come from the application's built-in demo data.

![SolonAI wallet dashboard showing sample portfolio totals and SOL and USDC holdings](docs/images/wallet-dashboard-en.jpg)

**Portfolio analysis.** The demo screen breaks out realized and unrealized returns and illustrates risk flags such as high-risk tokens and unlimited token approvals. All figures and alerts are examples.

![SolonAI portfolio analysis showing sample returns and risk flags in English](docs/images/portfolio-analysis-en.jpg)

**Strategy builder.** The form takes a token, amount, risk preference, and time horizon. The displayed APY ranges are illustrative.

![SolonAI strategy form showing the token selector, risk preferences, and time horizon](docs/images/strategy-builder-en.jpg)

**AI assistant.** The workspace includes a knowledge-base entry point, suggested prompts, and an example question in the composer before submission.

![SolonAI chat workspace with a knowledge-base button and a draft question about staking and lending risk](docs/images/ai-assistant-en.jpg)

**AI knowledge base.** The panel shows supported document formats and the upload state before a wallet is connected.

![SolonAI AI assistant with the English knowledge-base panel open](docs/images/knowledge-base-en.jpg)

## Problems it addresses

- **Fragmented information.** Wallet holdings, protocol documentation, quotes, and risk information often live in different tools. SolonAI puts them in one workspace so users can move from understanding their holdings to exploring what they could do next.
- **Incorrect amounts and stale balances.** Token decimal precision varies. SolonAI preserves integer amounts and token precision from chain reads through the API and UI. Cached reports retain the original read time so users can tell how current the displayed balance is.
- **Strategy suggestions need context.** The agent workflow uses the user's intent, budget, and risk preference. It retrieves relevant protocol information to help explain the assumptions and risks behind the options it presents.

## Key technologies

| Layer | Design |
| --- | --- |
| User interface | **Next.js, TypeScript, and Solana Wallet Adapter** power wallet connection, the holdings dashboard, chat, and strategy screens. |
| On-chain data and quotes | **Solana RPC, the Solana SDK, and SPL Token** provide wallet and token account data. **FastAPI** exposes wallet and quote endpoints, with **Jupiter and Raydium adapters** for quote providers. |
| Agent orchestration and retrieval | **LangGraph and LangChain** orchestrate intent recognition, data retrieval, strategy analysis, and risk checks. **Retrieval-augmented generation (RAG) with FAISS** brings in relevant protocol and strategy documents. |
| Storage and caching | **PostgreSQL and SQLAlchemy** persist application data. **Redis and Lua** manage wallet report freshness and keep superseded refreshes from overwriting newer results. |

**Wallet reporting and swap amount validation** can be reproduced offline. The repository also includes chat, strategy, and risk modules. Their end-to-end live integration remains to be validated.

[Setup](docs/en/SETUP.md) · [System architecture](docs/en/ARCHITECTURE.md) · [Wallet API](docs/en/API.md) · [Quote API](docs/en/QUOTE_CONTRACT.md) · [Offline demo](docs/en/DEMO.md)
