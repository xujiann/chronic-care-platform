# DEPENDENCY MAP — 主线依赖地图

## OPS-060 发布报告依赖

HTTP 部署报告 → 固定字节摘要的构建清单 → 发行、制品及冻结范围绑定 → 当前文件完整性验证。构建 CLI 单独从仓库推导范围。缺证原因见发布报告中的部署包检查，目标安装闭包与现场验收见 ROADMAP。

## 2026年10月16日 反馈材料离线核验

GOV044专项→反馈材料CLI→既有gs03-admission.readInput→Node fs/path/util，纯逻辑只检查JSON形状和声明引用图。无server、HTTP、数据库、provider、网络或第三方新依赖；不加载签署原件或材料目标。WIP2增3，独立工作树T00单写，独审只读；冻结后重型门禁串行。

## 2026-10-10 GOV041准入依赖

GOV040/TEST029仅限定测试已闭合；PR346收口登记已保护同树集成且PR/main各9成功。GOV041设计专属批准不接受CALLBACK/STORAGE/S2，不把内存事务/receipt/合成预检升级为正式依赖。正式实现须另立Accepted及领域PLAN，依赖调用方目录、反馈专业字段/授权purpose与dataScopes、唯一receipt Owner/留存/legacy窗口、全部写者及外部scope fence、源世代和未知对账签署；无新包/运行边/默认注册，本设计新提交发布另授权。

## 2026-10-09 合成反馈预检依赖

OPS058/T05依赖 GOV039/T00 的限域 Accepted ADR；仅依赖既有纯 technical-evidence.sha256，未导入数据库、请求运行时或PG。T00/T05新worktree从main@5929fe18创建，无新依赖；A源/B测试单写，独审后T00集成与18门禁串行。

## 2026-10-09 GS03 私有初始化依赖

显式内存工厂复用原生node:sqlite、现有sqlite-migrations真实runner与gs03-callback-receipt-migration未注册S1；默认head漂移拒绝，不截断注册表、不增第三方依赖或应用装配。模块加载只服务显式非生产调用，不代替现场依赖证据。

## 2026-10-09 GS03 分层组合依赖

测试helper→既有结果执行器/内存适配器/回执store→原生SQLite；setup显式v15/S1 schema，apply使用真实审计hook。真实migration runner会开启自己的事务，与adapter已有事务冲突，保持独立验证；不新增运行时依赖、包或跨域生产写边。

## 2026-10-08 GS03 未接线回执读写组件

候选receipt-store→既有S1 schema验证器→现有migration指纹依赖；调用方提供可信SQLite连接，组件不打开文件/网络/连接。专项真实内存runner追加S1、真实v15 hook合成父行，无默认启动装配、新包、CI拓扑或现库变更。

## 2026-10-08 GS03 事务组件组合验收

新专项→测试helper→既有结果执行器和内存事务适配器→Node内置SQLite/util。无server/HTTP反向装配、外部包、网络、文件库或CI拓扑变化；与旧隔离实验的真实S1/v15证据保持分离。

## 2026-10-07 GS03 内存事务适配

候选适配器仅依赖Node内置SQLite与util原生Promise识别；专项组合既有结果执行器，不改其实现。原生isTransaction能力失败关闭，不提升项目Node最低版本，无新增包、CI拓扑或默认启动依赖。

## 2026-10-07 GS03 非生产提交结果判定

新专项导入组件；组件无文件、网络、server或测试helper依赖，不接默认启动，无新包或CI拓扑变化。

## 2026-10-05 GS03 离线准入资料校验

依赖仅专项→scripts/gs03-admission.js→Node fs/path；不导入 server/存储/provider，不联网、不写文件，无依赖包与 CI 拓扑变化。

## 2026-10-04 GS03 隔离存储事务验证准入

测试/child→新测试harness→既有migration runner/S1候选/audit-chain/真实v15hook/Node内置SQLite；没有server/HTTP→harness依赖、包或CI拓扑变化。不复用fake auditSource作证明。

## 2026-10-04 GS03 事务合同设计依赖

设计依赖为父CALLBACK/STORAGE Proposed合同、全写入口清单、真实数据Owner及外部身份/scope提交协议。S1已保护集成但未装配，不能由它推出共同事务存在；现有DomainUnitOfWork、进程锁/CAS和全状态写入不构成经证明的同一锁内读集。没有新增runtime→候选migration/UoW边；故障验收只是后续待实现矩阵。

S1拟议依赖为隔离专项→未装配回执migration定义→现有SQLite migration内容指纹；仅专项显式追加候选注册表。不存在server/HTTP→新定义的运行边；真实审计source作为结构外键前置，不代表已完成业务hook接线。

## 2026-10-01 TEST-026 测试专用依赖

批准的依赖仅为实验测试/child → 测试 helper → Node 内置 SQLite/文件系统；不加载 server、正式 migration、业务数据库或外部 provider，不加包、worker 或 CI 拓扑。两份 Proposed 的正式前置不被跳过，仅独立 Accepted 实验例外有效。

## 2026-09-30 GOV-026 GS-03 回调设计准入

拟议依赖为 T08 外部身份验真 → T05 资源范围与业务命令 → T00 跨域组合/证据；只是设计关系，未加入运行依赖、包、worker、CI 或部署入口。Proposed ADR 不构成实施前置已满足。

## 2026-09-30 PR325 限定交付事实收口

冻结 `4cba709e` 与主线 `2c96ee48` 共享 tree，PR/main各九项CI成功。依赖仍为既有 auth 结果 → T06 体检页面单次初始化，以及既有 T05 HTTP 夹具 → 转诊命令；无新服务、包、worker、CI 拓扑或反向依赖。四项任务关闭释放 WIP，但 GS-03 仅局部、生产六域 NO-GO；旧失败候选不追认为通过。

## 2026-09-29 OPS-051 体检页面身份初始化时序准入

依赖保持 `既有 auth 初始化结果 → physical-examination.js 页面启动与角色渲染`；页面不修改 auth.js，也不新增反向依赖、外部服务、包、worker 或 CI 拓扑。T06 两文件单写，T00 仅治理登记；原 `92c3939e` 的 E2E 失败继续作为阻断证据，生产六域 NO-GO。

## 2026-09-29 PR324集成与GS03限定验收（开发中）

GS-03测试复用test/helpers/api-regression-runtime.js启动真实服务；不mock资源授权，不改共享helper或CI拓扑。治理脚本复用既有测试/证据注册与六域门禁，不新增schema、依赖或证据生成器。

## 2026-09-29 上线缺口修复（独立审查中）

storage-admin 使用现有 node:sqlite 同步 VACUUM INTO 和完整性检查，不新增第三方依赖；证据校验要求非空字符串身份、规范化唯一性和有限数值，不修改外部签名信任链。T05 路由复用既有授权和公共投影。

## 2026-09-28 隔离 relay 脱敏观测已保护集成

PR #321 后依赖仍为 `显式隔离relay → 既有worker-observability-contract → versioned inventory/node:crypto`；无反向依赖、自动调度或生产部署入口。共同观测14个profile、10个部署入口不改变运行状态机；主线 CI成功不等于监控投递或现场就绪。

## 2026-09-27 隔离 relay 脱敏观测（开发验证中）

依赖方向增加 `隔离relay → worker-observability-contract → 既有versioned inventory/node:crypto`。共同层不反向依赖relay；无新依赖、调度或日志/告警sink。新增profile未登记部署入口，不授权运行激活。

## 2026-09-23 真实目标 checkpoint 限定测试已集成

专用测试 runner → 隔离 fixture → 已绑定 SQLite 源、正式 PostgreSQL 目标驱动与独立 SQLite checkpoint；PR #318 已保护合并，PR/main 真实 PG 专项各 41pass、零跳过。既有 CI PostgreSQL 作业内串行执行，不增加生产依赖或自动 relay。

## 2026-09-23 checkpoint 已集成依赖

人工合成调用 → 品牌源 loader → 绑定目标只读已应用账本 → 独立 SQLite checkpoint。无请求路径外部双写，无自动 relay/worker；目标与进度不共享事务，故先核对目标再单调推进，并以目标账本支持崩溃重放。

## 2026-09-22 源目标身份绑定（限定代码已集成）

PR #314 已保护 squash 合并为 `6b10def4b0f3a39cb7eefd21b063acb92c3a5467`，与独立审查冻结 `f2fa372999a1b5dea345ce451de45608a1466e58` 和 PR 合成提交共享 tree `53e31652c91765109c1f89ec6f98e5f5897f2f18`。PR CI35712865240 九项成功，真实 primary 39/39、零跳过；完整本地串行门禁通过（全量 3726pass/40 环境 skip）。main CI35713934328 九项及 Pages35713934423 均成功（Pages 仅静态演示）；主线真实 primary 同样 39/39、零跳过。GOV-019 / OPS-045 关闭限定代码交付，WIP 2/5；OPS-045 运行能力仍为已实现，观测/跨进程/克隆/TLS/容量灾备和现场缺口保留。本收尾仅事实同步，仍需自身独审、冻结与门禁，生产 NO-GO。

本轮仅涉及持久源目标身份、显式绑定、新增版本化迁移及隔离合成测试，详见 [ADR-OPS-045](docs/adr/2026-09-22-primary-source-target-identity.md)。A 单写 SQLite，B 单写 PG，T00 单写治理和集成，审查者只读。旧未迁移库只保留 legacy 语义，不宣称身份保护；已迁移目标同一写事务内核验身份后再处理重复或 CAS，历史不补证。无 HTTP、relay/checkpoint、服务接线或生产激活，生产 NO-GO。

> 状态层权威：当前基线、目标状态、差距任务和验收证据统一登记在 `config/lifecycle-governance.json#maps`；正文继续只陈述 AS-IS 事实。

## 真实主存储验证（2026-09-22，限定测试已集成）

专用 runner → 隔离 fixture → 实际 SQLite wrapper/loader + 正式 pg 驱动 → CI PostgreSQL 16 服务。沿用现有 pg 依赖及既有 CI job，在 auth/shadow 验证后串行执行。

PR #312 已保护合并为 `fbaab2a0`，与独立审查冻结 `9cab86df` 文件树一致。PR CI35689960332 九项成功，真实 primary 专项 23/23 通过且零跳过；本地全量 3679 通过、24 环境跳过，不能替代该真实证据。main CI35690591338 九项及 Pages35690591198 成功（Pages 仅静态演示）；main primary 同样 23/23 通过且零跳过。GOV-018/OPS-044 关闭的是限定测试交付，WIP 释放为 2/5；运行时能力及生产六域 NO-GO 不变。本治理收尾仍需自身审查与 CI。

## 提交凭证第一切片（2026-09-21，代码已集成）

第一切片由 PR #309 合入 main@6e5ba723，冻结 e4a8d6b3 与合并文件树一致；PR CI35559351287/main CI35560034738 各九项成功，Pages35560034708 成功。仅关闭已交付代码任务；OPS-042 的运行能力仍保留观测和外部证据缺口，不晋升生产。

OPS-043 限定代码切片已由 PR #310 合并（main `85bfde7a`，冻结 `b3b6d8a8`，代码树一致），严格凭证、完整重放绑定及普通首版本 0/1 兼容已交付；PR/main CI 各九项及 Pages 成功。任务收尾不晋升运行能力，OPS-043 保持“已实现”，可观测性与真实环境证据仍缺；无 DDL、relay/checkpoint 或服务端接线。旧真实 PostgreSQL CI 只覆盖 auth/shadow，不作为 primary 重放证据。

依赖为 versioned SQLite migration → receipt schema creator；合成测试 → receipt wrapper/loader → 原 outbox 构建器及 node:sqlite。数据库读取使用独立只读连接与一致快照，不调用旧 pending/retry reader，不接 PostgreSQL/worker/HTTP。

## 访问知晓声明首切片（2026-09-14）

2026-09-19 当前集成事实：访问知晓声明与 GOV-014 行为合同已由 [PR #307](https://github.com/xujiann/chronic-care-platform/pull/307) 合入 `main@b54c9a6c`，合并树与冻结候选 `a35faf4f` 一致；独立审查、本地 18 项串行门禁、PR CI 九项及 main CI 均通过，自动 Pages 成功。纯治理 GOV-013/GOV-014 已集成；运行能力 OPS-040/SEC-016 仍为验证中/已实现，保留观测、真实 PostgreSQL/多实例及现场证据缺口，生产六域继续 `NO-GO`。下段 2026-09-16 文字为历史实施阶段记录。

2026-09-16 状态更新：下段为首切片实施阶段记录。冻结提交 `078840ba` 已经独立复审及 18 项本地串行门禁通过；本轮 GOV-014 仅补幂等行为目录证据，新的冻结验证与远端 CI 尚待执行。用户现授权通过门禁后的推送与条件合并，不授权生产上线；原运行观测和外部证据缺口不关闭。

访问声明依赖：T04 薄路由 → access-acknowledgement-command → T01 resident-access-event-query / audit-chain 与 T00 专属原始状态适配 → 既有 SQLite CAS/append-only hook 或非生产单进程 JSON 原子替换。原始审计 Owner 不迁移；没有请求路径外部双写。GOV-013 仅文档准入，OPS-040/SEC-016 是独立高风险联合交付任务，最终冻结测试待完成。

## 2026-09-06 遗留状态身份边界依赖

```text
authenticated request
  -> requireApiRole
  -> commission accountType=manager guard (commission GET/PUT state, collection PUT, reset)
  -> identity owner guard (authUsers/authOrganizations)
  -> body / readDatabase / seedState / writeDatabase
  -> auth-user secret projection
  -> HTTP response
```

拒绝路径严格停在 body/read/seed 之前。身份集合依赖方向限定为 `T02 state-data compatibility adapter -> T01 identity-security owned current value`；legacy writer 只能保留，不能成为身份生命周期写端口。本切片不增加运行时模块、包、provider、schema 或部署依赖。

## AI/CDSS 主线整合（2026-09-06）

既有中心与兼容 HTTP → T00 clinical-assist-runtime → T06 版本化 scope/receipt 端口及 T01 rule policy。规则审批、临床回执和兼容 state 写入共享现有锁端口；请求体不持锁，审计成功后一次持久化。复用 Node 内置 crypto，无新依赖、外部请求或部署单元。

## 2026-09-05 临床决策支持安全治理依赖方向

```text
clinical-ai-cdss 页面
  -> GET quality-safety/ai-cdss/center
     -> T06/quality-safety read model
        -> existing clinical assist rules + alerts + receipts + plugin contracts
        -> trusted actor organization / doctor scope
  -> existing phase2 clinical-assist receipt and rule-config commands
     -> existing authorization, audit and persistence ports
```

新服务不依赖 `server.js`、公共卫生 AI 实现、原始患者记录或外部模型 provider，不新增跨域写入。T06 只声明对 T01 `L-GOV-AI` 的上游治理缺口，不反向修改其能力状态；真实模型注册、临床验证、漂移、不良事件、厂商接入和现场签字继续外置并保持生产 NO-GO。

## 2026-09-04 区域医疗文书依赖方向

```text
regional-clinical-documents 页面
  -> GET integration/clinical-documents/center
     -> T08 scoped read model
        -> existing integration gateway events + secure attachments
  -> existing integration retry / attachment download-intent POST routes
     -> existing integration, object-storage, authorization, audit and persistence ports
```

页面不读取原始 PDF 或 `data/db.json`，不保存临床事实和对象存储凭据。主管部门投影不包含临床摘要和附件标识，机构投影强制匹配可信机构代码；正式上级报送、医生工作站嵌入和现场签字不能反向写入仓库能力状态。

## 2026-09-04 医疗付费一件事依赖方向

```text
medical-payment 页面
  -> GET medical-payments/center
     -> T07 scoped read model
        -> existing financial events + refunds + reconciliation runs
  -> existing dispatch / refund / review / reconciliation POST routes
     -> existing T07 domain services, gateway adapter, audit and persistence
```

页面不读取 `data/db.json` 作为生产回退，不直接调用外部 provider，也不保存凭据或支付状态。新 read model 只依赖既有 T07 金融与退款模块，不依赖 `server.js`、T05 订单集合或 T08 原始回调；写入继续沿既有 route/service/persistence 方向，没有第二账本、请求路径双写、新 worker、第三方包或部署进程。

## 2026-09-02 招标需求治理依赖方向

```text
仓库外 PDF + 人工提取清单
  -> 受控 CLI（允许根/普通文件/魔数/大小/摘要/活动内容预检）
     -> 中性 intake 配置
        -> 严格合同 + 能力注册表 -> 差距分析
           -> 产品化中心 GET -> 安全 DOM 工作台
           -> commission 复核 POST -> 单一治理状态集合 + 摘要化回执/事件
```

PDF 内容始终是数据，不能反向调用 Shell、网络、Git、模型、发布或领域写端口。HTTP 不依赖文件读取或解析器；能力 Owner 实现也不反向依赖招标目录。首批只增加一个平台治理状态集合，不增加 DDL、worker、第三方包或独立部署单元。

## 2026-09-01 T03 卫生监督依赖方向

```text
安全工作台 → 5 个 public-health API
  → health-supervision route（身份/manager/组织范围/幂等/CAS/审计）
    → health-supervision contracts + pure service
      → 四个 public-health Owner 集合
      → authOrganizations 只读目录引用
```

领域服务不导入 `server.js`、HTTP、存储实现、其他领域聚合或外部 SDK。跨域只读仅通过身份组织目录代码；页面只消费安全投影。没有新增依赖包、worker、外部网络调用、数据库 migration 或独立部署单元。

## 2026-09-01 地区需求目录依赖方向

```text
regional-requirement-catalog-v1（仓库配置）
  -> regional-requirement-catalog validator / allowlisted projection
     -> platform productization runtime
        -> existing GET /api/platform/productization/center
           -> existing platform productization UI
```

依赖保持从配置到 T00 产品化模块、既有只读路由和页面的单向流动。目录模块不读取原始 PDF、`data/db.json` 或领域数据库，不反向依赖 T01–T09 业务实现，也不调用外部系统；Owner 候选仅用于生成后续评审待办，不能取得领域写权限。未增加 npm/浏览器第三方包、数据库驱动、worker、运行进程、部署制品或 `server.js` 组合依赖。

## 2026-08-31 T06 急救信号资源授权依赖

```text
session/RBAC
  -> emergency-signals route（body 前资源预检）
     -> t06-emergency-signal-write（聚合锁内、receipt 前重验）
        -> rowMatchesOrganizationScope + authOrganizations 父子关系
        -> DomainRepository -> emergencySignals + inbox/outbox + success audit
  -> scope denial -> existing appendSecurityEvent
```

依赖方向保持从 T06 HTTP 适配器到 T06 命令模块及组合根注入的小型既有端口。命令模块不导入 `server.js`、T05 实现、数据库适配器或其他临床子域；区县判断仅使用调用时状态中的组织目录。拒绝审计是既有独立安全写，成功业务/receipt/outbox/audit 继续一次状态提交。T00 行为证据只建立 `evidence registry → source/test anchors → production catalog` 的只读治理边，不被 T06 运行时反向依赖。未增加第三方依赖、反向业务依赖、外部调用、worker 或部署拓扑。

## 2026-08-31 当前文档事实依赖方向

```text
SQLite migration registry + production API catalog + frozen release scope + repository governance
  -> documentation-fact-drift read-only verifier
     -> ROADMAP / ARCHITECTURE / 六张当前地图 / ADR 台账
        -> governance-api + architecture:test
```

验证器在内存 SQLite 中应用既有 migration 以派生 head 与表数，并从既有发布范围和仓库治理报告读取
API 复核及 Markdown 分类；它不读取或修改 `data/db.json`、运行时 SQLite、业务 API、外部证据或生成产物。
文档不能反向成为 schema、发布范围或生产状态权威。

## 2026-08-31 首发迁移计划依赖方向

```text
production release scope + domain data ownership
  -> first-release migration portfolio
     -> p0 promotion phases + data migration waves
        -> migration/productization/data-governance readiness
        -> production release scope repository-gap projection
```

portfolio 只向既有权威取数，不反向依赖 HTTP、组合根、业务服务或 `data/db.json`；执行控制面也不依赖
portfolio 来授权生产。目标继续是既有 `health_platform.primary_collection_state`，因此没有新数据库驱动、
进程、worker、外部 SDK 或部署单元。

## 2026-08-30 血液路由实现源依赖方向

```text
clinical-subdomains registry
  -> runtime-source strict resolver
     -> routeSourceFiles / readRuntimeSource / route source metadata
        -> syntax/readiness consumers
        -> API authorization matrix
           -> production API catalog
```

注册表当前只引用 blood canonical handler 及直接静态 require 它的两个 route facade，不让 T00 扫描整个 `src/clinical-specialties/**`，也不让领域实现反向依赖治理脚本。domain、process owner、目标源码根与唯一允许的路由前缀均从同一登记事实派生；缺少这项最小静态挂载证据的 handler 不进入 runtime source、matrix、catalog 或 readiness，完整运行时可达性继续由 T06 integration test 证明。本切片不增加第三方包、进程、数据库、CI job 或部署单元。

## 2026-08-27 生产 Go/No-Go 浏览器依赖

```text
/api/production-go-no-go/center
  -> production-go-no-go-ui.js
     -> 浏览器原生 DOM / textContent / className / dataset
     -> 既有 click 委托与 HealthCityAuth.authFetch
```

本切片未引入第三方依赖、HTML 净化器或第二套 API client；浏览器恶意响应测试继续使用标准 Playwright Chromium 与隔离临时服务。

## 2026-08-26 T09 写命令依赖

```text
shared route
  -> shared-drug-consumable-command.v1
     -> canAccessResident / prependAuditTrailEntry（注入端口）
     -> drugConsumableSupervisions + securityEvents（同一状态提交）

research route
  -> research-dataset-write-command.v1
     -> sandbox-read-model（scope / purpose）
     -> compliant-export-workflow（pending/blocked 申请）
     -> normalize/require/audit（组合根注入的既有端口）
     -> researchDatasets + compliantDataExports + dataAccessLogs（同一状态提交）
```

两个命令边界都把首次公共响应快照写入聚合内的有界 receipt；后续聚合版本变化不会改变精确回放响应。公共投影删除 receipt，依赖方向仍为 route → command → state/audit，不产生反向依赖或外部投递声明。

两个命令模块都不依赖 `server.js`，也不相互依赖。T09 未修改或反向依赖 T07 药械标准
`supervision-use-case`，未引入外部 SDK、数据库驱动、消息系统或 outbox。聚合锁为进程内兼容保护，生产多实例仍依赖未来的 PostgreSQL atomic repository/CAS。

> 实施分支 AS-IS 快照：基于 `main@a15d10d`。依赖包括代码、数据、外部系统、后台任务、构建和部署关系。

## 1. 代码依赖方向

```mermaid
flowchart LR
  UI["HTML / 页面控制器"] --> AUTH["auth / access policy"]
  UI --> CLIENT["API client / shared"]
  CLIENT --> HTTP["server / request handler"]
  HTTP --> ROUTER["api-router / route order"]
  ROUTER --> CTX["runtime contexts"]
  CTX --> ROUTES["domain routes"]
  ROUTES --> DOMAIN["domain services"]
  DOMAIN --> REPO["repository / storage ports"]
  REPO --> STORE["JSON / SQLite / PostgreSQL"]
  HTTP --> MIG["SQLite migration registry"]
  MIG --> STORE
  DOMAIN --> EXT["external adapters"]
  DOMAIN --> EVT["outbox / audit / evidence"]
  HTTP --> AUDIT["audit-chain v2"]
  EVT --> AUDIT
  AUDIT --> ADEL["audit-delivery worker"]
  ADEL --> ALERT["pilot-cutover-alert-lifecycle"]
  ADEL --> EXT
  ROUTES --> AE["API authentication evidence"]
  AE --> AM["API authorization matrix"]
  AM --> AC["production API catalog\nNO-GO metadata"]
```

期望方向大体存在，但组合根仍把大量底层函数直接注入路由上下文；新模块不得回读组合根。
ARC-002 已把已确认的 alert runtime 反向依赖移到 worker 组合边界，并通过 PR #132 合入主线。

## 2. 静态依赖指标

- 非测试 CommonJS 文件：527。
- 本地 `require` 边：862。
- 显式循环：当前主线为 0 条（ARC-002 实施前基线为 1 条）。
- 最高入度模块：`runtime-source` 62、`technical-evidence` 22、`region-manifest` 18。
- 最宽上下文：public-health 160 个依赖、care 102、clinical 76。

### 已移除循环（主线）

```text
旧：server.js → pilot-cutover-alert-runtime.js → server.js

现：platform-cutover-alert-worker.js
      ├─→ pilot-cutover-alert-runtime.js
      └─→ server.js → pilot-cutover-alert-runtime.js
```

`pilot-cutover-alert-runtime.js` 只接受显式 `controlProvider`，不再静态或动态导入
`server.js`。worker 默认 provider 在真正执行 `run-once` 时才读取组合根，`status` 与组合
对象创建均不加载 server。由此形成单向 DAG；缺失、无效和异常 provider 都保持脱敏
`NO-GO`。该实现已通过 PR #132、required checks、合并后 main CI 与 Pages，ARC-002 已从
P1 台账关闭。

## 3. Node 与第三方包

| 类别 | 依赖 | 现状 |
|---|---|---|
| Runtime | Node `>=22.5` | CI 使用 Node 24；依赖 `node:sqlite` |
| 生产 npm | `pg ^8.22.0` | PostgreSQL 适配器；官方 npm audit 为 0 |
| 测试 | `@playwright/test ^1.61.0` | 浏览器 E2E |
| 覆盖率 | `c8 ^11.0.0` | 原 `server.js` 门禁保持 85/85/55；另以 10 个独立组锁定 identity、audit、object storage、API governance、worker、三个高风险命令边界及两个浏览器安全端口的真实基线 |
| 静态质量（开发） | `eslint 9.39.5`、`typescript 7.0.2`、`@types/node 22.20.1` | 精确版本；Node `>=22.5` 兼容；不进入生产依赖 |
| 平台内置 | http/fs/path/crypto/https | 无 Web 框架，路由和静态服务自行实现 |

标准 build 继续使用 Node 内置模块和既有静态发布代码，没有引入 bundler。ESLint、
TypeScript 与 Node 类型仅用于开发门禁；lockfile audit 已修复 c8 传递链中的
`brace-expansion` 漏洞，当前完整依赖树与生产依赖树均为 0 vulnerabilities。

## 4. 浏览器依赖

- 45 个 HTML 页面和根目录脚本通过全局加载顺序共享状态。
- `auth.js`、`shared.js`、`platform-api-client.js`、`platform-shell.js` 是主要共享边界。
- 动态浏览器凭据方向为 `HttpOnly Cookie → /api/auth/context → 脱敏身份投影`；`auth.js` 在
  任何普通 API 调用前清除旧 localStorage token，Cookie 与 Authorization 并存时服务端也选择
  Cookie。bearer-only 兼容 token 仅存在页面内存，不跨重载恢复。
- Inventory v2 在显式发布图精确锁定 781 处 `innerHTML=` 与 2 处 `insertAdjacentHTML`（合计 783，
  覆盖 29 个资产）；生产安全工作台 3 处、平台说明页 4 处、血液主工作台 25 处、急救生命链和医生工作台 controller 各 6 处、血液上线看板 8 处、陪诊工作台 7 处 `innerHTML` 加 1 处 `insertAdjacentHTML`、产品运行驾驶舱、产品区域运行驾驶舱与质量安全工作台各 1 处、区域切换工作台及血液召回面板各 2 处、血液创新指挥中心 10 处以及体检工作台全部 27 处 `innerHTML` 已迁到 DOM/text 节点；平台说明页、体检与生产安全工作台资产已无 Inventory P0/P1，最高仍为 citizen 94、
  app 87、public-health 78、platform 72。
- 同一清单现锁定 6 个动态 URL sink（公共 Safe URL port 内 2 个 DOM URL attribute 和 2 个导航调用、
  2 个 OHIF 导航）以及 42 个动态样式 sink（29 个模板 style 属性、
  10 个 CSSOM 属性、2 个 `setProperty`、1 个 runtime style element）。浏览器 URL 依赖方向为
  `页面 action → 无 URL 模板/固定 DOM anchor → browser-safe-url-policy.v1 → capability/protocol/userinfo/exact-Origin decision → DOM/navigation`；
  28 个真实模板 URL 已迁移，1 个普通属性赋值误报已校正；
  居民短时凭据复用同一端口，服务端对象存储信任合同保持不变。仅 2 个 OHIF 导航仍因真实 exact-Origin 未证明而需复核，
  这些词法事实和端口测试都不是 taint 分析、外部 Origin 或生产放行证据。
- 37 个页面内联守卫/脚本已汇入 `page-auth-bootstrap.js`、`mobile-preview.js` 等外部依赖；8 个样式块和
  13 个静态样式属性已汇入外部 CSS/class，显式发布图的 inline/eval 风险现为 0；CI/构建同时对
  Inventory v2 的资产/类型 occurrence 与聚合指纹失败关闭。
- 集中响应头端口暂保留兼容 CSP 的 `script/style 'unsafe-inline'`，并下发不含 `unsafe-inline`/`unsafe-eval`
  的严格 Report-Only 目标；动态 CSSOM、全角色浏览器回归和真实托管验证完成前不得描述为 CSP 已关闭。
- Service Worker v63 缓存应用壳以及生成的 `data/public-demo.json`；激活时删除 v62 及其他旧缓存，只缓存同源成功响应，API、跨 Origin 与 404 拒绝响应不进入 Cache Storage。
- E2E 依赖方向为 `npm test:e2e → root runner(60) / resident owned runner(13) / PWA runner(3) → 动态回环端口 + 独立临时
  DATA_DIR → Playwright Chromium`。两套配置共用 `playwright-browser-policy.v1` 并设置
  `serviceWorkers=block`；系统 Chrome、固定 5210 端口和跨套件服务复用不再是标准测试依赖。

## 5. 数据依赖

```text
data/db.json
  ├─ SQLite 首次种子
  ├─ readiness/report 脚本
  └─ public-demo-snapshot 纯函数
       ├─ Node /data/public-demo.json
       ├─ Pages 临时构建制品
       └─ Service Worker v63 同源成功响应缓存

SQLite commit
  → transactional outbox
  → PostgreSQL shadow relay
  → reconciliation/checkpoint
  → 证据门禁
  →（仅获批后）primary read/write
```

SQLite schema 依赖现为 `server.js → sqlite-migrations → node:sqlite/session schema helper`。部署检查、生产数据库 readiness 和发布报告也只读消费注册表 head/校验器，不再各自硬编码 v11。注册表不得反向依赖组合根或领域路由，因此本切片没有新增循环依赖。

JSON 源快照仍是高扇出依赖，但浏览器和 Pages 只依赖经统一纯函数转换后的公开演示契约；任何结构变化仍需验证脱敏、页面兼容、报告和初始化路径。

集合治理依赖方向为 `data/db.json 顶层名称 + Git 跟踪运行时源码 + process ownership +
CORE_DATA_DEFINITIONS → collection-governance → CI/release 治理投影`。数据 owner 只从
`domain-data-ownership` 和既有系统合同读取；源码引用的 T00–T09 process owner 只作为 review
证据，固定 `ownerInferenceAllowed=false`。治理模块不反向依赖 `server.js`，只把它作为被扫描文本，
也不写 JSON/SQLite/PostgreSQL。

身份安全状态依赖方向为 `identity route → auth-security-state-store → SQLite state_collections / PostgreSQL auth_security_state`。组合根为会话与认证状态注入同一长期 PostgreSQL pool，仓储只借用连接且不关闭调用方拥有的 pool；发送验证码固定为限流、原子签发、供应商发送，失败时只撤销本次 OTP。

生产会话 transport 的依赖方向为 `环境配置 → runtime-identity-policy → Cookie/Bearer 解析`。
`AUTH_SESSION_TRANSPORT=bearer|hybrid` 不能单独启用生产 Bearer，必须同时显式设置
`AUTH_BEARER_COMPATIBILITY=enabled`；即使显式启用，readiness 仍返回 NO-GO blocker。

## 6. 外部系统

| 外部依赖 | 主要模块 | 失败边界 |
|---|---|---|
| PostgreSQL | platform storage、session、领域 repository | TLS、schema、CAS、outbox、核对、容量与故障切换元数据门禁 |
| HIS/EMR/LIS/PACS | T08、care、clinical | 现场地址、凭据、证书、字段与回执 |
| OIDC/SMS | T01 identity-security | provider 可用性、绑定、重放、回调验签及共享 OTP/限流/锁定状态 |
| HAPI FHIR/Orthanc/OHIF | Solution A、clinical | 容器版本、认证、DICOM/FHIR 兼容 |
| 对象存储 | `secure-object-storage.js`（T00 共享端口）→ T08 现有附件 caller → 厂商中立网关 | 生产缺 v1 合同、独立响应密钥、精确上传/下载 Origin、响应签名/时间窗/请求对象绑定或显式扫描/生命周期回执即失败关闭；附件元数据达到 500 条时也在网关调用前失败关闭并保留全部既有行；真实桶/KMS/WORM/扫描/备份/容量、无损分页和外部调用—本地写入对账仍阻断上线 |
| 连续审计 | `server.js` SQLite 事务 → `audit_delivery_source_events` → source repository/cursor → `audit-delivery-worker` → SIEM 或 filesystem rehearsal WORM | v15 append-only source、最小投影、批次 source binding 和 checkpoint v3 已显式；可信 SIEM receipt、外部单调锚与真实 WORM/KMS capability 仍阻断生产 |
| GitHub Actions/Pages | CI 与静态站 | 分支保护、制品、外部 5xx |

## 7. 后台任务

- 应用内：session cleanup `setInterval`。
- systemd：PostgreSQL sync/reconcile、platform shadow relay/reconcile、care outbox worker。
- 领域 worker：referral delivery、emergency signal、insurance payment、public health 等。
- 平台事件：通用 pending outbox publish runtime。
- 连续审计：独立 oneshot + timer 已进入部署合同；`append-only-audit-source-v2` 的仓库内 continuity 已实现，生产仍因可信 receipt、外部 anchor、真实 WORM 与现场证据拒绝解锁。
- 慢病随访：T04 当前仅有受权 HTTP dispatch；生产依赖 T04 自有签名 HTTPS publisher 和独立
  activation verifier，未在 T00 组合根注入 verifier 时默认失败关闭。机构范围 allowlist、
  前置授权审计门禁、publisher 私有 receipt capability 和结果审计均位于该调用链；非生产可用
  本地模拟。尚未建立
  worker、持久 lease/checkpoint、退避和死信，不得计作已上线的后台任务。
- 切换告警 worker：CLI 组合层懒注入中央控制面，库级告警运行时不反向依赖组合根。

没有单一队列产品；不同 worker 各自实现 lease、checkpoint、retry 或 receipt。优点是依赖少，风险是重试语义、观测和运维接口不一致。

## 8. CI 与部署依赖

- CI 分为区域矩阵、真实 PostgreSQL 合同、complete-unit-test、`governance-api`、`browser-e2e`、
  `release-readiness` 和聚合 `test`。
- `process/**` PR 的所有权门禁以 GitHub 提供的目标分支为比较基线；固定 `baselineTag` 只用于可复现工作树和发布证据。
- 区域矩阵与真实 PostgreSQL 合同保持 10 分钟，complete-unit-test 与 governance-api 为 20 分钟；
  browser-e2e 为 15 分钟、release-readiness 为 25 分钟，聚合 test 为 5 分钟。
- Chromium 安装和 Playwright E2E 独占 browser-e2e runner；发布、数据库、安全、报告和
  部署证据在 release-readiness 并行执行，不再共享浏览器外部依赖的时间预算。
- browser-e2e 本地与 CI 均由标准 `test:e2e` 顺序执行在线根 60、居民 13、PWA 3 项，共 76 项；三阶段各自分配
  动态端口和临时数据。在线 context 阻止 Service Worker，PWA context 独立允许并逐项清理 registration/cache；
  Playwright 列表门禁拒绝遗漏、重复归属或浏览器/Service Worker 策略漂移。
- complete-unit-test 依次运行标准 unit/integration，governance-api 运行 lint/typecheck/smoke，
  release-readiness 和 Pages 运行标准 build；required `test` 聚合检查区域矩阵、真实 PostgreSQL 合同、
  governance-api、browser-e2e 与 release-readiness 五个上游，任一失败、取消或跳过均失败关闭。
- TEST-006 保持上述 CI job 拓扑、预算和 required check 不变；标准 integration runner 依据同一
  suite 配置把 `test/api.test.js` 作为单文件热点批次，其余文件仍按既有 40 文件上限顺序分批。
  每个批次和整套测试向日志输出 `durationMs`，不设性能放行阈值，也不写仓库报告。
- 首个夹具切片的测试依赖方向为 `test/api.test.js -> test/helpers/api-regression-runtime.js -> server.js + 临时 JSON 副本`。
  helper 不被运行时代码或其他领域模块反向引用；server 仍只启动一次，43 个子测试仍在同一进程按原顺序共享状态，
  因此没有新增运行时依赖、静态环、并行写入或 CI 拓扑变化。
- 第二个夹具切片新增且仅新增测试依赖
  `test/api.test.js -> test/helpers/hospital-adapter-mock-runtime.js -> node:http`；helper 只管理一个子测试已有的
  HIS mock 生命周期，不依赖运行时代码、financial/alert/storage mock 或其他测试阶段，也不改变 server 共享状态、
  integration 成员、43 项顺序、CI 拓扑和预算。
- 第三个夹具切片新增且仅新增测试依赖
  `test/api.test.js -> test/helpers/alert-delivery-mock-runtime.js -> node:http`；helper 只管理一个子测试已有的
  SIEM mock 生命周期，不依赖运行时代码、financial/storage mock 或其他测试阶段。失败/恢复仍由所属子测试
  显式驱动，因此没有新增反向依赖、静态环、并行共享状态、integration 成员、CI 拓扑或预算变化。
- 第四个夹具切片新增且仅新增测试依赖
  `test/api.test.js -> test/helpers/financial-gateway-mock-runtime.js -> node:http`；helper 只管理一个子测试已有的
  financial mock 生命周期，不依赖运行时代码、storage mock 或其他测试阶段。签名/callback/reconciliation/retry
  仍由所属子测试执行，因此没有新增反向依赖、静态环、并行共享状态、integration 成员、CI 拓扑或预算变化。
- 第五个夹具切片新增且仅新增测试依赖
  `test/api.test.js -> test/helpers/object-storage-gateway-mock-runtime.js -> secure-object-storage sign port + node:http`；
  helper 只管理一个子测试已有的 storage mock 生命周期，复用原测试已调用的响应签名端口。四类响应、动态 URL
  和 `scanStatus` 仍封闭在该 helper，测试正文只通过最小 setter 保持原切换顺序，因此没有新增运行时依赖、
  反向环、并行共享状态、integration 成员、CI 拓扑或预算变化。
- 两个前端翻译 map 继续由原 `displayText` / `zh` / `zhText` / `statusLabel` 调用链消费；去重不引入
  共享运行时模块或新依赖。专项 Node 测试读取并隔离执行这些纯翻译边界，标准 unit 自动发现负责漂移门禁。
- care revalidation 的依赖方向为
  `HTTP route -> careServiceCreatePayload/careServiceTransitionInput -> careServicePlatformAdapter -> T05 owner service/domain -> repository + outbox`。
  挂号关联只通过组合根现有 `canAccessRegistrationOrder` 读取校验，不让 T05 写入 T07 挂号事实；独立测试
  通过同进程服务复用领域一次性派单证据 registry，避免跨进程伪造 capability，且没有新增反向依赖或静态环。
- 主分支必需检查名称仍为 `complete-unit-test` 与 `test`。聚合 test 使用 `always()`
  并要求地区矩阵、真实 PostgreSQL 合同、governance-api、browser-e2e 和 release-readiness
  五个上游结果全部为 success，失败、取消和跳过均 fail-closed。
- governance-api 先校验 custom auth 控制流/负向测试证据，再校验声明级授权矩阵、显式幂等行为证据合同和派生生产 API 目录；依赖方向为 `routeSourceFiles + authentication/idempotency 小型 evidence registry → authorization matrix v3 → production catalog v3`。只有显式标记的 SMS 外部 principal 从幂等合同派生 custom auth，平台 session/RBAC 合同继续复用授权矩阵。T04/T05 四条冻结首发写 API 的新增依赖固定为 `owner route → state-command-consistency → readDatabase/writeDatabase`；共享端口只提供摘要、actor scope、同资源进程尾和 collection CAS，不读取领域集合或拥有业务状态机。receipt 内嵌既有 owner aggregate/record，没有新集合、反向依赖、外部调用或并行写轨。T07 financial dispatch/formal grouping 依赖保持不变。T03 highlight signal 写入方向为 `session/RBAC → orgType/sourceOrgCode scope → strict body normalization → header/body/id/canonical key selection → actor organization namespace hash → per-key process tail → fresh snapshot → bounded publicHealthSignals + chained securityEvents → one state write/SQLite collection-version CAS`；读取方向为 `session/RBAC → orgType/orgCode fail-closed → readDatabase → build highlights → public signal projection → district organization/allowlist projection → projected-count audit → response`。POST、独立 GET 与 system 内嵌 highlights 复用同一纯投影；system 与 highlights 各自在读取前拒绝不支持的组织范围，system 的其余字段仍由原 builder 保持兼容。scope denial 单独走既有安全审计端口，精确重放锁内直接返回。没有增加集合、DDL、outbox、worker、PG adapter、跨域端口或外部依赖；200 条 ledger、单进程命令尾和 SQLite CAS 不等于分布式 exactly-once。招标需求人工复核已将状态、回执和安全审计合并为一次写入，仍缺稳定错误直接证据，`reviewedProofRequired` 为 1；证据门禁本身仍不写数据库、报告或发布制品。
- T02/T06 首发行为补证的依赖方向固定为 `operations/quality route → api-command-behavior → existing state reader/writer + collection CAS`。共享端口只拥有 actor-scope 摘要、同资源进程尾、expectedVersion 与有界 receipt 语义，不读取领域集合、不替换既有状态机，也不新增反向依赖、数据库表或外部调用；operations 继续保留 `resourceDispatchRequests`/`taskMessages` 的 T05 owner 跨域债务，不能据本补证推导新的数据 owner。
- governance-api 同时执行 `data:collection-governance:verify`；新集合、陈旧/重复状态、owner/reader
  边界、源码使用状态漂移或任何生产晋升标志都会失败，命令默认只输出摘要且不写 release。
- governance-api 随后运行 10 组内部边界覆盖门禁；脚本仅依赖现有 c8、既有直接行为测试和显式配置，报告写入临时目录并在结束时删除。源码文件不得跨组重复，负向证据测试必须实际由所属组执行。该门禁与原 `server.js` 85/85/55 覆盖门禁独立，不能相互替代。
- GitHub Actions 的 checkout、Node、Pages 和 artifact 引用均固定到经官方仓库
  `refs/tags/vN` 核验的完整 commit SHA，并保留 `# vN` 注释供升级评审；契约测试禁止
  `actions/*@vN` 标签引用回流。
- systemd 模板包含多项 Linux hardening。
- Solution A 的 HAPI FHIR、PostgreSQL、Orthanc、OHIF 默认镜像已固定为审核过的精确版本与 registry digest；Orthanc 认证默认启用，Web 与 DICOM 默认绑定回环。非回环 DICOM 仅接受显式私网接口配置，真实拉取/漏洞扫描、TLS、防火墙白名单、设备连通和现场网络验收仍是生产阻断项。
- Pages 先在 runner 临时目录构建显式资源集再上传；服务端和 Pages 共用同一发布清单。
- 静态制品同时携带 `browser-security-policy.json` 和构建 manifest 的 NO-GO 投影；它要求托管/CDN
  应用等价响应头，但仓库当前没有真实静态托管响应头抓取证据，不能由制品内容推定已生效。

## 9. 依赖治理结论

- ARC-002 已移除唯一已确认的静态环并通过 PR/main CI 与 Pages；架构回归继续禁止
  `pilot-cutover-alert-runtime` 重新导入组合根。
- `runtime-source`、`technical-evidence`、`data/db.json` 和宽运行时上下文仍是高耦合枢纽；静态消费者已从源快照扇出中隔离。
- 新模块必须依赖稳定端口，不得新增对 `server.js`、根目录全局状态或未注册 JSON 集合的反向依赖。
- SQLite DDL 必须追加到 T00 注册表；运行时、测试和发布门禁只能消费其公开 head/校验接口，禁止复制版本常量或迁移定义。

## 10. 临床子域依赖约束

五子域注册表禁止目标源码目录直接导入其他子域内部实现，也禁止 `src/clinical-specialties` 新增对 `server.js` 的反向依赖。现有 blood → emergency、blood → quality-safety 由 `BloodEventHub.dashboard` 兼容，已登记为待迁移的版本化查询契约；质量安全的目标是事件读模型，不允许跨子域写入。身份、MPI、机构目录、审计、集成网关、对象存储、outbox、区域上下文和观测继续由平台共享端口提供。

急救 dashboard 当前依赖方向为 `HTTP route → emergency-dashboard-query.v1 → 注入的急救查询端口 / blood-emergency-coordination.v1 兼容端口`。新用例不导入血液实现、不读取 `server.js`，但兼容端口仍由组合根中的 `BloodEventHub.dashboard` 提供，因此跨域契约状态仍为 partial。

血液 dashboard 当前依赖方向为 `HTTP route → blood-dashboard-query.v1 → 注入的 BloodService / BloodTransactionService 兼容端口`。目标模块不导入根目录服务或 `server.js`，但端口实现仍由统一组合根提供，且查询仍接收宽 JSON 快照，因此只完成用例边界，尚未完成仓储或运行时上下文隔离。

影像 dashboard 当前依赖方向为 `HTTP route → imaging-dashboard-query.v1 → 注入的 dashboard builder / 脱敏端口 → imaging/public-response`。share 写边界为 `imaging-cloud route → imaging-study-share-command.v1 → appendDataAccessLog / randomUUID ports`；QC 写边界为 `imaging-cloud route → imaging-study-quality-control-command.v2 → publishDiagnosticReportToFhir / randomUUID ports`。HTTP 层继续拥有鉴权、查找/404、body、FHIR 错误审计、单次持久化和响应投影；命令层验证回执，适配器将未知外部结果及外部成功后本地失败标为需对账。`publishDiagnosticReportToFhir` 仍由统一组合根注入；QC 仍是请求路径外调后本地写入，未增加 outbox、幂等或反向依赖。

体检 dashboard 当前依赖方向为 `HTTP route → physical-examination-dashboard-query.v1 → 注入的 Overview / readiness 端口`。专项分流写边界为 `blood-innovation HTTP adapter → physical-examination-specialized-intake-action-command.v2 → 注入的既有业务动作 / 访问审计 / 安全审计 / 时钟 / 规范化 / 持久化端口`；适配器继续拥有鉴权、body、读取/定位、进程锁和锁内居民范围，命令把业务变更、版本、显式幂等回执及两类审计交给单次持久化。两个体检端口均不导入根目录体检服务或 `server.js`，但仍接收宽 JSON 快照；进程锁/JSON 存储不提供分布式 exactly-once，混合路由和共享存储耦合尚未消除。

医院运行依赖方向现为 `platform-governance/operations-dashboard|operations-command HTTP route → 注入的既有 operations builders / 数据与审计端口`。dashboard 保留 8 项只读依赖，command 的 20 项依赖完整迁入 T02 runtime context；T06 已删除两个 operations 子上下文及其独占依赖。builder、组合根、数据、响应和写入顺序均未移动，原两个全局路由插槽保持不变；本切片只关闭错误领域归属，不把宽 handler 误述为已完成用例拆分。

TEST-007 的验证依赖方向为 `32 路径闭集 → 既有 operations-command createRuntime harness → 真实
route segment`。它用注入 spy 验证授权、读取、构建、审计、持久化和响应的顺序，不引入运行时依赖或
平行 router；`operations-command:behavior-test` 由 governance-api 和标准 unit 补集执行。

## 11. 区域共享调阅依赖方向

当前方向为 `shared-05 兼容 HTTP 适配器 → regional-sharing-access-command.v1（目标 T02） → resident-authorization-decision.v1 anti-corruption adapter → T04 授权状态/lifecycle`，居民范围、审计和持久化继续作为注入端口。T00 integration 拥有本次跨 owner 接线；命令不直接读取 `personalRecords.meta`、不导入 `server.js`，旧 `createRegionalSharingAccessReview` 已从组合根和 shared runtime context 删除。

只读方向现为 `shared-05 → shared runtime regionalSharingReadModel capability → regional-sharing-read-model.v1
→ 注入的 legacy normalize/seed/scope/handoff evidence/UUID/clock ports`。read model 不导入组合根、HTTP route、
存储实现或写命令；shared context 的两个散 builder 依赖已收敛为一个冻结 capability。`readDatabase`、
review allowlist、角色脱敏和 handoff 安全审计仍位于兼容 HTTP 边界，避免读模型取得身份或持久化职责。

数据依赖为 `T02 regionalSharingPackages/accessReviews → resident-authorization-decision.v1 → T04 personalRecords`。反向只允许 T04/identity-security 消费 `regional-sharing-access-receipt.v1`，不得由 T02 写授权事实。单进程 package queue 只保护当前兼容适配器，生产仍因 `productionCutoverAuthorized=false`、非 PostgreSQL 或 atomic repository 缺失而失败关闭；regional site evidence lifecycle 不进入授权决策。

遗留状态写方向被限制为 `commission manager PUT /api/state → state-data guard → 非服务端托管集合`：四个区域 owner 集合及 `authUsers/authOrganizations` 只能省略或深相等，不能以客户端差异流入 `normalizeState/writeDatabase`；`/api/state-collections/:collection` 同样拒绝这些 owner 集合。`POST /api/reset` 只允许 commission manager 在非生产到达 seed/write，production 在边界失败关闭。
## 12. T05 转诊命令依赖约束

转诊写依赖方向为 `shared.js / citizen.js → 三条兼容 HTTP 路径 → referral-command-service → DomainRepository → referrals + command inbox + outbox`。领域服务只依赖平台 contract、repository 和 event runtime，不导入 `server.js` 或其他子域内部；HTTP 层注入居民授权和 JSON 存储端口。兼容路由不得绕过 owner command，居民任务消息和安全审计在命令成功后由 HTTP 层保留。

## 13. 健康驾驶舱指标合同依赖

依赖方向为 `health-dashboard-summary → health-dashboard-indicator-contract.v1 →
technical-evidence.sha256`。合同模块不依赖 `server.js`、HTTP 路由、JSON 文件或数据库实现；
调用方显式传入人口服务聚合、来源元数据、服务端 scope 与计算时间。T03 继续拥有日报/月报来源，
T02 只拥有聚合合同和测量投影。当前 runtime 路由仍归 T01，本切片没有移动路由或改变组合顺序。

## 慢病随访投递依赖方向

`T04 followup PATCH → T00 SQLite state transaction → v16 followup dispatch outbox → 独立 worker →
T04 signed publisher → 外部系统`。反向写回请求路由已移除；worker 网络调用不持有 SQLite 事务。
worker 依赖 repository 端口和 publisher 端口，repository 不依赖 HTTP。部署/preflight 只读取合同与配置状态，
不能生成 activation 或可信回执。worker 复用 canonical `DATA_DIR/health-city.sqlite`，显式路径漂移启动失败；
activation provider 只验证仓库外 registry 的逐事件 Ed25519 签名决定，不持有审批私钥。跨 T04/T00 的改动由
T00 集成分支承载。

## 对象存储耐久 v2 依赖方向

运行依赖为 `T08 integration v2 HTTP → T00 SQLite v17 repository/transactional command → T00 fenced worker
→ secure-object-storage v1 trust port → 外部网关`；HTTP 路径不含网络边。列表依赖 scope-bound HMAC keyset
cursor 与固定 high-water；对账写持久 case/action，不覆盖附件不可变事实。

T08 已确认为 data owner，T00 仅持有技术端口。架构 verifier 绑定 Accepted ADR、完整注册表及原 v17 条目、owner 和
promotion=false；worker/deployment/readiness 依赖真实 provider status/abort capability 与现场证据，缺失即
失败关闭。

## Production evidence trust 依赖方向

依赖方向为 `production-preflight CLI → production-evidence-trust-provider → technical-evidence + node:crypto/fs`。
部署方只注入外部 anchor/envelope 绝对路径和 anchor bundle digest；provider 不依赖 `server.js`、HTTP、
数据库或外部网络。production 专用适配复用通用 `verifySignedEnvelope`，把 manifest、registry 与 evidence
records 转为稳定摘要绑定，再投影到既有 externalTrustVerifier 两个布尔输出。缺 provider 或任一验证失败
不回退到结构 evidence validator。deployment package 与 release-readiness CI 显式包含并测试该闭包，
`productionReady=false` 继续由完整 preflight 决定。

## 生产切换行动证据依赖方向

依赖方向为 `committed definitions → external signed envelope → production-evidence-trust-provider 通用端口 →
v2 evaluator → strict preflight → protected manual workflow → digest-only receipt`。definitions 与 evaluator
不依赖组合根或业务存储；provider 私钥、真实信任锚和现场证据始终在仓库外。评估失败只输出稳定 code
与摘要，不反向写回定义文件；workflow 不反向取得现场审批或部署权威。

## 生产 Go/No-Go 受信 receipt 依赖方向

当前依赖固定为 `server composition → production-go-no-go domain → production-preflight-decision-receipt trust port
→ explicitly injected external verifier`。domain 只接受由 trust port 在当前进程创建的验证投影；trust port
不依赖 `server.js`、数据库、release 文件或环境布尔，避免本地事实反向成为授权权威。默认组合没有
external verifier，所以依赖缺失时稳定失败关闭。未来外部 CAB/provider、信任根和耐久 anti-replay store
只能从 composition 边界注入，不得让领域模型依赖具体供应方 SDK；该依赖仍待 Accepted ADR。

## Worker 共同观测依赖方向

依赖方向为 `既有 worker/CLI → worker-observability-contract → versioned inventory → node:crypto`。
共同层不依赖 `server.js`、HTTP、数据库、provider 或领域实现，也不被 repository 反向调用。12 个 profile
保持不同 state/retry/lease/checkpoint/receipt 语义，只投影为共同 outcome/count/error-code/digest；因此
不存在新的跨域写边或第二套任务协议。部署包显式携带模块和清单，CI 从 systemd `ExecStart` 发现 9 个
入口并拒绝未登记或未接入适配器的 worker。对象存储 v2 worker 已按 Accepted `OBJ-ADR-002` 完成仓库接入，
但真实 provider capability、运行激活和现场证据未闭合，生产 readiness 继续失败关闭。

## 仓库文档与 PDF 治理依赖方向

依赖方向为 `git ls-files + config/repository-governance.json + ADR status + process manifests + tracked PDF
bytes/source paths → scripts/repository-governance.js → governance-api + architecture:test`。验证器只读文件和 Git
索引，不依赖 `server.js`、HTTP、数据库、外部服务或 PDF 工具链，也不生成制品。当前流程依赖
`origin/main`，固定 baseline tag 只被证据链消费；日期化 snapshot 和 superseded ADR 不得成为开发基线。

## 金融回调证据依赖方向

依赖方向为 `provider HMAC payload → verifyFinancialCallback → process-local target-event attestation → callback route write intent → server append-only/global uniqueness guard → integrationGatewayEvents`。attestation 不进入反向读取、数据库或 API。finalize 另经过 `provider receipt/failure evidence shape → server transition guard`，防止业务路由自报无证据终态。

## PostgreSQL 受控切换评估依赖方向

依赖方向为 `仓库外 metadata-only JSON + 调用方 SHA-256 + 环境变量布尔/引用 → postgres-primary-transition-readiness →
buildPostgresPrimaryStorageConfig + buildTransitionAssessment → 脱敏七门投影`。部署依赖方向为
`migration/read/adapter/storage-admin + sync/reconcile templates → production-deployment-package → verifier/deploy-check`。
CLI 不依赖 `server.js`、HTTP、数据库 client、strict preflight、对象存储或连续审计；`DATABASE_URL` 仅从
secret provider 注入实际命令，不进入 process contract 或评估输出。

## 预生产现场控制依赖方向

依赖方向为 `受控绝对路径 → descriptor 有界读取 → 既有 environment/joint-test/monitoring/rehearsal
evaluators → 部署 anchor 漂移校验 → Ed25519 报告信封验证 → 受信宿主绑定门禁 → candidate review → 脱敏只读结果`。joint-test 的 campaign、trust registry、evidence 三个输入先
经过同一 JSON 读取边界，再由既有 Ed25519/96 场景合同验证；alert journal 单独按 JSONL 链合同验证。
CLI 不依赖 `server.js`、HTTP、数据库 client、worker runtime、rollback executor 或外部网络。deployment package
只登记源码闭包、既有生产 trust-anchor 变量名称，不携带文件值、凭据或现场证据。

## 9+5 开发组织依赖方向

治理依赖固定为 `process-workstreams + clinical-subdomains + service-extraction-scorecard → development-organization-governance → architecture/governance CI`。组合合同不被运行时、路由或 repository 反向依赖，不读取业务数据库，也不改变 T01–T09 或 T06 子域的实现依赖。开发协作方向为 `领域工作树 → main/T00 集成 → 共享门禁 → 模块化单体部署`。

## 首批生产范围依赖方向

依赖方向固定为 `existing authorities → CI/build-time production-release-scope verifier → deployment package frozen config/fingerprint → standard smoke / strict preflight`。现有权威包括八应用清单、static publication、production API catalog、collection governance/显式源码绑定、worker observability、external joint-test campaign 与 cutover action definitions。完整 verifier 不进入部署运行时闭包，artifact 明确 `runtimeVerificationAvailable=false`；业务模块、HTTP router、数据库和 worker 不得反向依赖该治理投影，范围校验通过也不得反向写入生产状态或外部证据。

首发 legacy owner 审查的依赖方向为 `实际读写调用点与模块边界 → domain-data-ownership 唯一 owner/
readers/classification + fail-closed write policy → collection-governance 状态/decision digest →
production-release-scope repository review`。源码 process owner 仅是证据，不能反向决定数据 owner；
发布范围校验也不能反向授权 legacy JSON/SQLite writer。19 个 owner-reviewed legacy 关闭
`collectionReviewRequired`，仍要求版本化写合同、migration、回填/恢复、PostgreSQL 与现场证据。

## 血液子域独立依赖方向（2026-08-28）

当前方向为 `共享组合根 capabilities → 原两个 route segment 兼容编排 → blood/http-handler → blood use cases/services → blood state repository → legacy writeDatabase`。血液 handler 不包含影像、体检、急救或质量安全 API；根目录九个 Node 模块只单向 re-export 子域实现，子域实现不依赖 `server.js`。

跨域读取方向为 `blood event-hub → blood/cross-domain-contracts.v1 → emergency / quality-safety read model`，投影具备三个登记契约的必需字段。仍存在三项平台耦合：组合根向两个遗留 route subcontext 注入宽 capability 集、状态 repository 最终提交共享快照、`innovation-service` 使用 T00 区域上下文。以上均是显式平台端口或兼容层，不得反向演变为子域间实现导入。

T10 依赖方向现明确为 `机构模块选择 → shared-platform-node-runtime → 既有平台组合根 → blood canonical handler`。`clinical-blood` 可独立选择、开发和演练，但 `independentDeploymentAuthorized=false`；回滚边界是逻辑模块禁用，不是停止独立进程、切换独立容器或回滚独立数据库。

## 医保支付产品线依赖方向（2026-08-30）

组织依赖固定为 `T07 独立产品计划/工作树/测试 → T07 Owner 路由与领域端口 → 既有仓储/outbox/金融适配端口 → T00 main/共享门禁/统一部署`。T07 继续通过版本化或显式 Owner 端口访问身份、机构、审计、T08 外部集成等平台能力，不反向依赖 `server.js`，也不因产品线身份复制网关、账本或跨域写路径。共享运行时和统一部署保持不变。
# 2026-09-23 增量

隔离单批次 relay 仅复用现有 Node.js、SQLite 源 loader、正式 PostgreSQL 主存储合同与 checkpoint；无新增依赖或生产环境变量。
