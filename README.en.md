# SolonAI | AI-Assisted Solana DeFi Application

[简体中文](README.md) · English

SolonAI brings Solana wallet balances and token swap quotes into one application. Users can inspect holdings in a dashboard, and AI agents can consume the same on-chain data through an API. The project focuses on two problems that can affect trading decisions: **amounts can change when converted between systems**, and **old balances can still look current after a cache hit**.

## What SolonAI solves

- **Incorrect balances or quote amounts.** SOL uses nine decimal places, while standard Solana USDC uses six. An earlier quote endpoint applied nine decimals to every token, so an input of 1 USDC could be interpreted as 1,000 USDC. Wallet reports now carry the raw integer and token precision, and the quote endpoint takes an explicit base-unit string, `amount_raw`. For example, 1 USDC is sent as `"1000000"`, with no floating-point conversion at the quote boundary.
- **Stale balances and out-of-order refreshes.** Wallet reports record when the chain data was read and keep that window on cache hits. The UI expires the report as it ages. If overlapping requests complete out of order, an atomic Redis check prevents a superseded refresh from overwriting the cache.
- **Ambiguous wallet holdings.** One wallet can hold the same token in several accounts. Reports preserve each token account's address, owner, token program, and Solana read-context slot so readers can distinguish and reconcile those accounts.

## How it is built

| Layer | Key technologies and responsibilities |
| --- | --- |
| On-chain data | **Solana RPC, Solana SDK, and SPL Token** read native SOL and Legacy Token Program accounts and validate amounts, precision, and account identity. |
| API and quotes | **Python and FastAPI** expose raw integers and exact decimal text as JSON strings. **Jupiter and Raydium adapters** accept base units, and the API checks the returned quote against the request. |
| Storage and caching | **PostgreSQL and SQLAlchemy** support application data persistence. **Redis and Lua** cache wallet reports and make refresh eligibility and report publication a single atomic operation. |
| UI and agent workflows | **Next.js and TypeScript** validate and display wallet reports, handle out-of-order replies, and expire stale balances. The repository also includes optional **LangGraph and LangChain** orchestration and RAG modules for future on-chain tool integration. |

The reproducible scope covers **wallet reporting and swap quote amount validation**. The offline demo uses controlled quote data. Live provider validation, full authentication, and automated trading remain future work.

## Try the offline demo

The demo exercises the FastAPI quote route with an injected provider. It requires no wallet keys, model credentials, or external quote connection.

```bash
git clone https://github.com/fangnster/SolonAI.git
cd SolonAI
python3.11 -m venv .venv
.venv/bin/python -m pip install -r apps/api/requirements.txt -r requirements-dev.txt
.venv/bin/python scripts/demo_swap_quote.py
```

[Setup and local launch](docs/en/SETUP.md) · [Architecture and implementation status](docs/en/ARCHITECTURE.md) · [Wallet API](docs/en/API.md) · [Swap quote contract](docs/en/QUOTE_CONTRACT.md) · [Testing and reproduction](docs/en/TESTING.md) · [Project history](docs/en/PORTFOLIO.md)
