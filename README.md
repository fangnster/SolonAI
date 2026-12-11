# SolonAI｜Web3 链上理财助手

**[查看全部 5 张界面截图 →](#界面预览)**

**[Read the current SolonAI project overview in English →](README.en.md)**

SolonAI 是面向 Solana 用户的链上理财助手，可查看持仓、比较兑换报价并探索 DeFi 方案。

- **投研 Agent** 解读质押、借贷等协议的收益来源和风险。
- **策略 Agent** 按预算、期限和风险偏好提供备选方案。
- **风控 Agent** 提示高风险代币和无限额授权等风险。

## 界面预览

**钱包资产看板**展示资产总览和 SOL、USDC 等代币持仓。图中的余额、收益和风险等级是项目自带的演示数据。

![SolonAI 钱包资产看板，显示样例总资产及 SOL 和 USDC 持仓](docs/images/wallet-dashboard.jpg)

**资产诊断。** 示例页展示已实现和未实现盈亏，并用高风险代币、无限授权等案例说明风险提示。金额、收益率和风险提示均为示例。

![SolonAI 中文资产诊断页，展示示例盈亏和风险提示](docs/images/portfolio-analysis.jpg)

**策略中心**展示代币、金额、风险偏好和期限等输入。图中的收益率区间是界面示例。

![SolonAI 策略表单，显示代币选择、风险偏好和期限](docs/images/strategy-builder.jpg)

**AI 助手**展示对话、知识库入口和快捷提问，输入框里是尚未发送的示例问题。

![SolonAI AI 助手，带知识库入口和一条关于质押与借贷风险的示例提问](docs/images/ai-assistant.jpg)

**AI 知识库。** 面板展示支持的文档格式，以及未连接钱包时的上传状态。

![SolonAI 中文 AI 助手，知识库面板已展开](docs/images/knowledge-base.jpg)

## 解决的问题

- **信息分散。** 钱包持仓、协议知识、报价和风险信息通常分布在不同入口。SolonAI 把这些信息组织到同一个工作台，便于从「我持有什么」继续问到「下一步有哪些选择」。
- **策略建议需要上下文。** Agent 将用户意图、资金约束和风险偏好传给对应的工作流，并通过知识库检索补充协议背景，便于用户理解建议的条件与风险。

## 关键技术

- **金额与时效。** 系统在链上读取、API 和前端之间保留代币原始整数及精度。缓存保留余额的原始读取时间，便于判断数据时效。

| 层级 | 技术与职责 |
| --- | --- |
| 用户界面 | **Next.js、TypeScript、Solana Wallet Adapter** 提供钱包接入、资产看板、AI 对话和策略界面。 |
| 链上数据与报价 | **Solana RPC、Solana SDK、SPL Token** 读取钱包和代币账户。**FastAPI** 统一余额与报价接口，**Jupiter 和 Raydium 适配器**连接报价服务。 |
| AI 编排与知识检索 | **LangGraph、LangChain** 编排意图识别、数据获取、策略分析和风险检查。**RAG 与 FAISS** 从协议及策略文档中检索相关内容。 |
| 数据存储与缓存 | **PostgreSQL、SQLAlchemy** 持久化应用数据。**Redis、Lua** 管理钱包报告时效，避免较早发出的刷新请求晚到后覆盖较新的结果。 |

当前可离线复现**钱包报告和兑换报价的金额校验**。AI 对话、策略和风险模块已包含在代码库中，完整的在线集成仍待验证。

[安装与运行](docs/en/SETUP.md) · [系统架构](docs/en/ARCHITECTURE.md) · [钱包 API](docs/en/API.md) · [报价 API](docs/en/QUOTE_CONTRACT.md) · [离线演示](docs/en/DEMO.md)
