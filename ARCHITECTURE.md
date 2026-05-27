# Quanty · 量小白 — 技术架构文档

| 字段 | 内容 |
|---|---|
| 版本 | v0.1 |
| 日期 | 2026-05-27 |
| 状态 | Draft |
| 关联文档 | [PRD.md](./PRD.md) · [BRANDING.md](./BRANDING.md) |

---

## 1. 架构原则

| 原则 | 含义 |
|---|---|
| **数据先行** | 没有干净的数据，一切下游都是噪音。投资 50% 精力在采集层 |
| **离线优先** | 历史数据存本地 Parquet，不依赖第三方"在线查"。降低成本 + 提速 |
| **单语言为主** | Python 一统数据 + API 层，避免胶水代码。前端独立 Next.js |
| **可解释** | 每个信号都能 trace 到原始数据 + 处理步骤，不做黑盒 |
| **渐进复杂度** | MVP 用 SQLite / DuckDB 单机就够；用户上量再上 Postgres / Redis |
| **AI 是组件，不是核心** | LLM 用来做摘要 / 解释，不让它做交易决策 |

---

## 2. 系统全景

```
┌─────────────────────────────────────────────────────────────┐
│                       外部数据源                              │
│  Alpha Vantage · Polygon · yfinance · ccxt · CryptoPanic    │
│  SEC EDGAR · RSS · Reddit · Santiment · FRED               │
└─────────────────┬───────────────────────────────────────────┘
                  │
                  ▼
┌─────────────────────────────────────────────────────────────┐
│                  数据采集层 (Python)                          │
│  collectors/  ←  APScheduler 定时调度                         │
│  ├─ 实时流 (WebSocket): 价格 ticks                            │
│  └─ 批处理 (cron): 新闻 / 财报 / 链上数据                       │
└─────────────────┬───────────────────────────────────────────┘
                  │
                  ▼
┌─────────────────────────────────────────────────────────────┐
│                  处理 / NLP 层                                │
│  transformers/  →  指标计算 (pandas-ta)                       │
│  nlp/           →  FinBERT 情感打分 + Claude 摘要              │
│  signals/       →  情感聚合、事件检测、异常告警                  │
└─────────────────┬───────────────────────────────────────────┘
                  │
                  ▼
┌─────────────────────────────────────────────────────────────┐
│                       存储层                                  │
│  ┌───────────┐  ┌───────────┐  ┌──────────┐  ┌───────────┐  │
│  │  DuckDB   │  │  Parquet  │  │  Redis   │  │ Postgres  │  │
│  │ OLAP 查询  │  │  冷数据    │  │ 热数据 + │  │ 用户 / 自 │  │
│  │           │  │ K 线/新闻  │  │  缓存    │  │ 选股/告警  │  │
│  └───────────┘  └───────────┘  └──────────┘  └───────────┘  │
└─────────────────┬───────────────────────────────────────────┘
                  │
                  ▼
┌─────────────────────────────────────────────────────────────┐
│                   API 层 (FastAPI)                           │
│  REST: /ohlcv, /news, /sentiment, /briefing                 │
│  WebSocket: /ws/price, /ws/alerts                           │
│  Auth: JWT (Clerk / Supabase Auth)                          │
└─────────────────┬───────────────────────────────────────────┘
                  │
                  ▼
┌─────────────────────────────────────────────────────────────┐
│                   前端 (Next.js)                             │
│  app/  →  服务端组件 + ISR (新闻聚合页面)                       │
│  components/charts/  →  TradingView Lightweight + ECharts   │
│  lib/api.ts  →  REST + WebSocket 客户端                       │
└─────────────────────────────────────────────────────────────┘
```

---

## 3. 仓库结构

**单 monorepo，pnpm workspaces + Python uv 双管理**：

```
stocks/
├── PRD.md
├── BRANDING.md
├── ARCHITECTURE.md
├── README.md
├── docker-compose.yml
├── .env.example
├── pnpm-workspace.yaml
│
├── packages/
│   ├── data-pipeline/              # Python 数据 + NLP 包
│   │   ├── pyproject.toml          # uv 管理
│   │   ├── quanty_data/
│   │   │   ├── collectors/
│   │   │   │   ├── equity_yf.py
│   │   │   │   ├── equity_polygon.py
│   │   │   │   ├── crypto_ccxt.py
│   │   │   │   ├── news_alphavantage.py
│   │   │   │   ├── news_cryptopanic.py
│   │   │   │   ├── sec_edgar.py
│   │   │   │   └── rss_feed.py
│   │   │   ├── transformers/
│   │   │   │   ├── ohlcv_cleaner.py
│   │   │   │   ├── indicators.py    # pandas-ta wrappers
│   │   │   │   └── calendar.py      # 交易日历
│   │   │   ├── nlp/
│   │   │   │   ├── finbert.py
│   │   │   │   ├── summarizer.py    # Claude API
│   │   │   │   └── aggregator.py    # 多源情感加权
│   │   │   ├── signals/
│   │   │   │   ├── sentiment.py
│   │   │   │   ├── events.py
│   │   │   │   └── divergence.py
│   │   │   ├── storage/
│   │   │   │   ├── duckdb_client.py
│   │   │   │   ├── parquet_writer.py
│   │   │   │   └── schema.py
│   │   │   └── scheduler/
│   │   │       └── jobs.py          # APScheduler 任务
│   │   └── tests/
│   │
│   ├── api/                        # FastAPI 服务
│   │   ├── pyproject.toml
│   │   ├── quanty_api/
│   │   │   ├── main.py
│   │   │   ├── routes/
│   │   │   │   ├── ohlcv.py
│   │   │   │   ├── news.py
│   │   │   │   ├── sentiment.py
│   │   │   │   ├── briefing.py
│   │   │   │   ├── watchlist.py
│   │   │   │   └── alerts.py
│   │   │   ├── ws/
│   │   │   │   └── price_stream.py
│   │   │   ├── deps/
│   │   │   │   ├── auth.py
│   │   │   │   ├── cache.py         # Redis
│   │   │   │   └── db.py            # DuckDB + Postgres
│   │   │   └── schemas/             # Pydantic models
│   │   └── tests/
│   │
│   └── web/                        # Next.js 前端
│       ├── package.json
│       ├── next.config.ts
│       ├── app/
│       │   ├── (marketing)/         # 首页 / 定价 / 关于
│       │   ├── (app)/               # 登录后看板
│       │   │   ├── dashboard/
│       │   │   ├── watchlist/
│       │   │   ├── briefing/
│       │   │   └── ticker/[symbol]/
│       │   └── api/                 # BFF 路由（轻量代理）
│       ├── components/
│       │   ├── charts/
│       │   │   ├── PriceChart.tsx   # TradingView Lightweight
│       │   │   └── SentimentHeatmap.tsx  # ECharts
│       │   ├── news/
│       │   └── ui/                  # shadcn/ui
│       ├── lib/
│       │   ├── api.ts
│       │   └── ws.ts
│       └── tests/
│
├── data/                           # gitignore 整个目录
│   ├── equity/
│   │   ├── ohlcv/year=2024/month=01/symbol=AAPL.parquet
│   │   └── news/year=2024/month=01/AAPL.parquet
│   ├── crypto/
│   ├── reference/
│   │   └── tickers.parquet
│   └── quanty.duckdb               # DuckDB 索引文件
│
├── infra/
│   ├── docker/
│   │   ├── data-pipeline.Dockerfile
│   │   ├── api.Dockerfile
│   │   └── web.Dockerfile
│   ├── compose/
│   │   ├── docker-compose.dev.yml
│   │   └── docker-compose.prod.yml
│   └── scripts/
│       ├── backfill.sh
│       └── deploy.sh
│
└── docs/
    ├── data-sources.md             # 每个 API 的字段映射
    ├── prompts/                    # LLM 提示词版本管理
    │   ├── summarizer.v1.md
    │   └── briefing.v1.md
    └── runbooks/                   # 运维手册
```

---

## 4. 数据层设计

### 4.1 存储选型对照

| 数据 | 存储 | 理由 |
|---|---|---|
| OHLCV 历史（日 / 分钟） | **Parquet** + DuckDB 索引 | 列存压缩比高，DuckDB 直接 SQL on Parquet，免迁移 |
| 新闻原文 + 情感分数 | **Parquet** 按月分区 | 同上 |
| 实时价格 tick | **Redis** Stream | 自动过期，TTL 1 小时 |
| 用户 / 自选股 / 告警规则 | **Postgres** (Supabase) | 关系型 + Row-Level Security |
| 缓存（API 响应 / 简报） | **Redis** | TTL 5–60 分钟 |
| 全文检索（新闻） | DuckDB FTS extension（MVP） / **Meilisearch**（V0.2+） | 起步轻量，量大再切 |

### 4.2 Parquet 分区策略

```
data/equity/ohlcv/
  interval=1d/year=2024/symbol=AAPL.parquet
  interval=1m/year=2024/month=01/day=15/symbol=AAPL.parquet
```

**原则**：
- 按 **interval** 第一层分（不同粒度不会一起查）
- 按 **time** 第二层（year/month/day 依粒度而定）
- **symbol** 放最后一层，方便单只查 + 多只 wildcard 扫
- 单文件目标 100–500 MB；超了再切

### 4.3 DuckDB schema 示例

```sql
-- 不真正建表，view on Parquet
CREATE VIEW ohlcv_1d AS
SELECT * FROM read_parquet('data/equity/ohlcv/interval=1d/**/*.parquet',
                            hive_partitioning=1);

CREATE VIEW news AS
SELECT * FROM read_parquet('data/equity/news/**/*.parquet',
                            hive_partitioning=1);

-- 物化索引（增量更新，定期 refresh）
CREATE TABLE sentiment_daily AS
SELECT symbol, date,
       AVG(sentiment_score) AS avg_score,
       COUNT(*) AS news_count
FROM news
GROUP BY symbol, date;
```

### 4.4 关键字段规范

**OHLCV**：

| 字段 | 类型 | 说明 |
|---|---|---|
| symbol | VARCHAR | `AAPL`, `BTC-USD` |
| timestamp | TIMESTAMP | **UTC** 存储，前端再转 |
| open / high / low / close | DOUBLE | 后复权（auto-adjusted） |
| volume | BIGINT | |
| source | VARCHAR | `yfinance`, `polygon`, `binance` |
| ingested_at | TIMESTAMP | 入库时间，用于排错 |

**News**：

| 字段 | 类型 | 说明 |
|---|---|---|
| news_id | VARCHAR | 源 ID 或 hash(url) |
| published_at | TIMESTAMP | UTC |
| source | VARCHAR | `alphavantage`, `cryptopanic`, `edgar` |
| url | VARCHAR | 原文链接 |
| title | TEXT | |
| body | TEXT | 原文 |
| summary_zh | TEXT | Claude 中文摘要（按需生成，可空） |
| symbols | VARCHAR[] | 关联标的列表 |
| sentiment_score | DOUBLE | [-1, 1]，源打分或 FinBERT 二次打分 |
| sentiment_source | VARCHAR | `vendor` / `finbert` / `manual` |
| ingested_at | TIMESTAMP | |

**时区规则（铁律）**：所有时间字段一律 **UTC**，前端按用户时区转。早期不守这规矩，后期改 schema 成本巨高。

---

## 5. 数据采集层

### 5.1 Collector 接口规范

每个 collector 都实现统一接口：

```python
class Collector(Protocol):
    name: str

    def backfill(self, symbol: str, start: date, end: date) -> int:
        """回填历史，返回入库行数"""

    def update_latest(self, symbol: str) -> int:
        """增量更新最新数据"""
```

**重要**：`backfill` 和 `update_latest` 一开始就拆开。混在一起后期改成本极高。

### 5.2 调度策略 (APScheduler)

| Job | Cron | 数据 |
|---|---|---|
| equity_ohlcv_daily | 每个交易日收盘后 30 分钟 (21:30 UTC) | 美股日线 |
| equity_ohlcv_intraday | 每 5 分钟（交易时段） | 美股分钟线 |
| crypto_ohlcv | 每 5 分钟（24/7） | 主要币种 |
| news_equity | 每 15 分钟 | Alpha Vantage 新闻 |
| news_crypto | 每 10 分钟 | CryptoPanic |
| sec_edgar | 每小时 | 8-K / 10-Q / 10-K |
| sentiment_aggregation | 每小时 | 多源情感聚合 |
| daily_briefing | 美股 13:00 UTC（盘前 1.5h）/ 加密 00:00 UTC | 简报生成 |

**幂等性要求**：所有 job 必须幂等。失败重跑不应产生重复数据（UPSERT by primary key）。

### 5.3 限流 & 重试

- 每个 collector 配置 `rate_limit_per_minute`，用 `tenacity` 或 `aiolimiter` 控制
- 重试策略：指数退避，最多 3 次，超过写错误队列
- 错误队列：本地 SQLite 表 + 每日邮件告警

---

## 6. NLP / 信号层

### 6.1 情感打分管线

```
原始新闻 ──► [优先] vendor sentiment_score (Alpha Vantage / EODHD)
        ──► [兜底] FinBERT 本地推理
        ──► [聚合] sentiment_aggregator (加权平均)
                    ├─ vendor 权重 0.5
                    ├─ finbert 权重 0.3
                    └─ social (V0.2+) 权重 0.2
        ──► sentiment_score_final 入库
```

**为什么不全用 LLM？** 成本 + 延迟。FinBERT 本地推理 ~5ms/条，Claude API 调一次 200ms + 钱。FinBERT 做打分，Claude 只做"用户点开时"的摘要。

### 6.2 摘要生成（Claude API）

- **触发**：用户在前端点开新闻详情时按需生成（**不要**全量预生成，浪费钱）
- **缓存**：生成后写入 Parquet 的 `summary_zh` 字段，永久保留
- **Prompt 版本化**：所有 prompt 存 `docs/prompts/*.md`，带版本号，便于 A/B 和回溯

示例 prompt 结构（`docs/prompts/summarizer.v1.md`）：

```
你是 Quanty 的财经新闻摘要助手。
任务：把下面英文新闻总结成 1-2 句中文，要求：
1. 必须包含核心事实（谁、做了什么、对什么标的有影响）
2. 不预测、不给买卖建议
3. 不超过 60 字
4. 如果新闻不涉及具体公司/币，输出"通用市场新闻"

新闻：
{news_body}
```

### 6.3 每日简报生成

伪代码：

```python
def generate_briefing(user_id: str, date: date) -> Briefing:
    watchlist = get_user_watchlist(user_id)

    # 1. 拿到最近 24h 新闻
    recent_news = query_news(symbols=watchlist, since=date - 24h)

    # 2. 算情感分数变化最大的 5 个
    top_movers = rank_by_sentiment_delta(recent_news, top=5)

    # 3. 风险提示：负面新闻 + 临近财报
    risks = (
        filter_negative_news(recent_news) +
        upcoming_earnings(watchlist, within_days=3)
    )

    # 4. 事件日历
    events = get_market_events(date)

    # 5. 让 Claude 把上面三块串成自然语言
    return claude_compose(top_movers, risks, events)
```

---

## 7. API 层

### 7.1 路由设计

```
GET  /api/v1/ohlcv?symbol=AAPL&interval=1d&from=2024-01-01&to=2024-12-31
GET  /api/v1/news?symbol=AAPL&limit=20&offset=0
GET  /api/v1/sentiment?symbol=AAPL&days=30
GET  /api/v1/briefing/today              (auth required)
GET  /api/v1/watchlist                   (auth required)
POST /api/v1/watchlist                   (auth required)
GET  /api/v1/alerts                      (auth required)
POST /api/v1/alerts                      (auth required)

WS   /api/v1/ws/price?symbols=AAPL,BTC-USD
WS   /api/v1/ws/alerts                   (auth required)
```

### 7.2 缓存策略

| 端点 | TTL | 理由 |
|---|---|---|
| `/ohlcv` 日线 | 1 小时 | 日线一天才动一次 |
| `/ohlcv` 分钟线 | 60 秒 | 平衡新鲜度和压力 |
| `/news` | 5 分钟 | 新闻有时效性 |
| `/sentiment` | 30 分钟 | 聚合结果变化慢 |
| `/briefing` | 1 小时 | 简报本来就是天级 |

**实现**：FastAPI dependency 中检查 Redis → miss 时回源 DuckDB → 回填 Redis。

### 7.3 认证

- **MVP**：Supabase Auth（邮箱 + Google OAuth）
- JWT 验证在 FastAPI dependency 中
- Row-Level Security：用户只能查自己的 `watchlist` / `alerts`

### 7.4 限流

- 免费用户：60 req/min
- Pro：300 req/min
- 实现：Redis + token bucket

---

## 8. 前端架构

### 8.1 渲染策略

| 页面 | 策略 | 理由 |
|---|---|---|
| 首页 / 定价 / 关于 | SSG | 静态，SEO 友好 |
| 标的详情页（公开） | ISR (60s) | SEO + 用户可分享 |
| 看板 / 自选股 | CSR | 登录后，无 SEO 需求 |
| 简报详情 | SSR | 需要 auth + 动态数据 |

### 8.2 图表选型

| 场景 | 库 | 备注 |
|---|---|---|
| K 线 / 价格图 | **TradingView Lightweight Charts** | 性能强，金融图表标杆，免费 |
| 情感热力图 / 仪表盘 | **Apache ECharts** | 灵活，文档好 |
| 简单 sparkline | **Recharts** | 小图轻量够用 |

**绝不**用 Chart.js 画 K 线（性能 + 金融细节都不够）。

### 8.3 状态管理

- 服务端状态：**TanStack Query**（React Query）—— 缓存 + 自动重试 + 乐观更新
- 客户端状态：**Zustand** 小型 store（用户偏好、UI 状态）
- 不用 Redux（这点规模用不上）

### 8.4 实时数据

- WebSocket 连接管理用一个 React Context provider
- 订阅按页面声明式（hook），离开页面自动取消订阅
- 断线重连 + 指数退避

---

## 9. 部署 & 基础设施

### 9.1 环境

| 环境 | 用途 | 主机 |
|---|---|---|
| local | 开发 | Mac, Docker Compose |
| staging | 内测 | Hetzner CX31（共享 VPS） |
| prod | 生产 | Hetzner CCX13（专享） + Vercel（前端） |

### 9.2 部署拓扑（MVP）

```
┌─────────────────────┐         ┌─────────────────────┐
│   Vercel (Edge)     │ ───────►│   Hetzner VPS       │
│   Next.js 前端       │  HTTPS  │   (Frankfurt)        │
│                      │         │   ┌───────────────┐ │
└─────────────────────┘         │   │  Caddy 反代    │ │
                                 │   ├───────────────┤ │
                                 │   │  FastAPI x2   │ │
                                 │   │  data-pipeline│ │
                                 │   │  Redis        │ │
                                 │   │  DuckDB+Parq  │ │
                                 │   │  Postgres     │ │
                                 │   └───────────────┘ │
                                 └─────────────────────┘
```

**MVP 不上 K8s**。Docker Compose 单机 + Caddy 反代足够支撑 1k DAU。
**上 K8s 时机**：DAU > 10k 或需要多区部署。

### 9.3 数据备份

- Parquet 文件：每日 rsync 到 Backblaze B2（廉价对象存储）
- Postgres：Supabase 自带 PITR
- DuckDB 索引文件：每日快照（小，几 MB）

---

## 10. 安全 & 合规

### 10.1 密钥管理

- 开发环境：`.env` (gitignore)
- 生产：Doppler / Infisical / Hetzner secrets
- **绝不**把 API key 硬编码进代码 / 配置文件

### 10.2 用户数据保护

- 密码：Supabase 托管（不自己存）
- 自选股 / 告警：Postgres RLS，用户隔离
- 没有支付信息存自有 DB（Stripe / 微信支付托管）

### 10.3 法律合规

- 全页面 footer：免责声明（见 BRANDING.md 第 8.2 节）
- 数据来源标注每页底部
- 中国区：如未来上线 ICP 备案 + 个人信息保护法合规

### 10.4 滥用防护

- API rate limit
- 注册需邮箱验证 + Cloudflare Turnstile
- 监控异常爬虫流量

---

## 11. 可观测性

| 维度 | 工具 | 备注 |
|---|---|---|
| 应用日志 | **structlog**（Python）+ Loki | 结构化 JSON 日志 |
| 错误追踪 | **Sentry** | 免费档够 MVP |
| 指标 | **Prometheus** + Grafana | API 延迟、采集成功率 |
| 前端监控 | Vercel Analytics + Sentry | Web Vitals |
| Uptime | UptimeRobot | 关键端点心跳 |

**关键监控指标（KPI）**：

| 指标 | 告警阈值 |
|---|---|
| 数据采集成功率 | < 95% / 1h |
| API p95 延迟 | > 500ms |
| 简报生成失败率 | > 5% |
| Claude API 错误率 | > 2% |
| 自选股 / 告警写入失败 | > 0.1% |

---

## 12. 性能 & 扩展规划

### 12.1 MVP 容量目标

- 1k DAU
- 每用户 ~10 自选股
- ~20k 新闻条目 / 天
- 单 VPS（4C8G）足够

### 12.2 关键瓶颈预判

| 瓶颈 | 触发条件 | 解决方案 |
|---|---|---|
| DuckDB 单机内存 | 数据 > 50 GB | 切 ClickHouse / Postgres + TimescaleDB |
| 新闻 API 配额 | DAU > 5k | 升级到付费层 / 多账号轮询 |
| FastAPI 单实例 | QPS > 200 | docker-compose scale + Caddy 负载均衡 |
| 实时推送连接数 | 并发 > 5k | 引入 Redis Pub/Sub + 多 WS 实例 |
| Claude API 成本 | 月调用 > 100w 次 | 自部署 FinBERT + 小模型替代非关键场景 |

### 12.3 扩展三步走

1. **0–1k DAU**：单 VPS Docker Compose（当前架构）
2. **1k–10k DAU**：拆分 → 数据机 + API 机 + DB 机，引入 ClickHouse 替代 DuckDB
3. **10k+ DAU**：上 K8s，多区部署，CDN 缓存新闻

---

## 13. 开发工作流

### 13.1 工具链

- Python：**uv** 包管理 + **ruff** lint/format + **mypy** 类型检查 + **pytest**
- TypeScript：**pnpm** + **biome** lint/format + **vitest** 单测 + **Playwright** E2E
- Git：trunk-based + feature branches，每个 PR 跑 CI
- CI/CD：GitHub Actions

### 13.2 Pre-commit hooks

- ruff (Python)
- biome (TS)
- 类型检查
- 单元测试（仅改动文件）

### 13.3 测试金字塔

| 层 | 占比 | 工具 |
|---|---|---|
| 单元测试 | 70% | pytest / vitest |
| 集成测试 | 25% | pytest + testcontainers |
| E2E | 5% | Playwright |

**禁止 mock 数据库**（除非单元测试的纯函数）。集成测试一律用 testcontainers 起真实 DuckDB / Postgres / Redis。

---

## 14. 关键 ADR (Architecture Decision Records)

### ADR-001：用 DuckDB + Parquet 而非 Postgres + TimescaleDB

**决策**：MVP 阶段用 DuckDB on Parquet。
**理由**：
- 起步数据量 < 10 GB，TimescaleDB 大杀器用不上
- DuckDB 单机 OLAP 性能极强，原生 Parquet 读写
- 零运维成本（嵌入式，无需 server）
- 切换成本可控：Parquet 是标准格式，未来导入任何系统都行

**何时切换**：DAU > 1k 或并发查询 > 50

### ADR-002：FinBERT + Claude 混合，不全 LLM

**决策**：批量打分用 FinBERT，按需摘要用 Claude。
**理由**：见 §6.1。
**何时重新评估**：开源金融小模型（如 FinMA、StockGPT）质量赶上 Claude 时。

### ADR-003：MVP 不做策略回测

**决策**：V0.2 才上回测。MVP 只做"新闻 + 情感 + 看板"。
**理由**：
- 回测引擎的"对"很容易但"准"很难（look-ahead bias、survivorship、复权）
- MVP 阶段先验证"普通人愿不愿意每天打开看简报"
- 提前做回测会拖慢核心闭环验证

---

## 15. 待定 (Open Questions)

1. **DuckDB FTS 还是 Meilisearch**：MVP 用哪个做新闻全文检索？倾向先 DuckDB，简单
2. **Postgres 自托管还是 Supabase**：Supabase 起步省事，到一定量级要不要迁出？
3. **WebSocket 网关**：FastAPI 自带 ws 够用吗？还是上 Centrifugo？等真实并发数据再定
4. **Claude vs 本地 LLM**：摘要场景能不能用 Llama 3.1 8B 本地跑？质量待验证
5. **API 版本化**：v1 之后怎么演进？URL 路径 `/v2/` 还是 header？

---

## 16. 修订记录

| 版本 | 日期 | 修改 |
|---|---|---|
| v0.1 | 2026-05-27 | 初版 |
