# SolonAI｜Solana DeFi 智能应用

简体中文 · [English](README.en.md)

SolonAI 把 Solana 钱包余额和代币兑换报价接入同一个应用，让用户查看持仓，也让 AI Agent 能通过接口读取一致的链上数据。项目重点解决两个会影响交易判断的问题：**金额在系统之间传递时被换算错**，以及**钱包余额已经过期，界面却还把它当成最新数据**。

## 它解决什么问题

- **余额和报价金额容易算错。** SOL 使用 9 位小数，常见的 Solana USDC 使用 6 位。过去接口把兑换输入统一按 9 位换算，输入 1 USDC 会被当成 1,000 USDC。现在钱包报告保留原始整数与代币精度，报价接口只接收明确的最小单位字符串 `amount_raw`。例如，1 USDC 传入 `"1000000"`，无需用浮点数推算精度。
- **缓存可能把旧余额显示成新余额。** 钱包报告记录从链上读取数据的时间窗口，缓存命中时保留该时间。界面打开后，报告会随时间过期。多个请求同时刷新时，Redis 在写入前原子检查刷新资格，防止被后续请求取代的任务把旧结果写回缓存。
- **同一种代币可能存在多个账户。** 钱包报告保留代币账户地址、所有者、Token Program 和读取 slot（Solana 的链上读取上下文），让同一代币的不同账户可以分别核对。

## 关键技术

| 层级 | 技术与职责 |
| --- | --- |
| 链上数据 | **Solana RPC、Solana SDK、SPL Token** 读取 SOL 和 Legacy Token Program 账户，校验原始数量、精度与账户身份。 |
| API 与报价 | **Python、FastAPI** 将原始整数和精确小数字符串传给客户端。**Jupiter / Raydium 适配层**接收指定代币的最小单位，API 校验返回报价与请求是否一致。 |
| 存储与缓存 | **PostgreSQL / SQLAlchemy** 提供应用数据持久化。**Redis / Lua** 管理报告缓存，并将刷新资格检查与缓存写入合成一次原子操作。 |
| 界面与 Agent | **Next.js / TypeScript** 校验和呈现钱包报告，并处理慢响应与过期状态。仓库另有 **LangGraph / LangChain** 的可选 Agent 编排及 RAG 模块，为后续链上工具接入提供基础。 |

当前可复现的主线是**钱包报告与兑换报价的金额校验**。离线演示使用受控报价数据。实时提供方联调、完整鉴权和自动交易属于后续工作。

## 快速体验

离线报价演示使用真实 FastAPI 路由和注入的报价服务，无需钱包私钥、模型凭证或外部报价连接。

```bash
git clone https://github.com/fangnster/SolonAI.git
cd SolonAI
python3.11 -m venv .venv
.venv/bin/python -m pip install -r apps/api/requirements.txt -r requirements-dev.txt
.venv/bin/python scripts/demo_swap_quote.py
```

[项目安装与本地启动](docs/en/SETUP.md) · [系统架构与实现范围](docs/en/ARCHITECTURE.md) · [钱包 API](docs/en/API.md) · [兑换报价接口](docs/en/QUOTE_CONTRACT.md) · [测试与复现](docs/en/TESTING.md) · [原有项目资料](docs/README.md)
