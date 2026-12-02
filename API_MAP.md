# API MAP — 主线接口地图

## OPS-060 发布报告的部署证据

现有委办发布报告、切换清单、制品清单、能力地图、阻断登记、上线切片、标准台账及治理驾驶舱生产就绪读取入口共用部署报告装配。已验证证据只投影状态、绑定身份和摘要；无法验证时 `deploymentPackage:readiness` 失败。派生 JSON 入口保留 `deploymentEvidence`，支持 Markdown 的入口同时展示证据代码。

## 2026年10月16日 反馈材料离线核验

GOV044仅新增显式node scripts/gs03-feedback-materials.js --input <json-file>离线入口，退出0/1/2分别为格式齐备、资料缺失或不合法、输入失败，均不授权实施。无HTTP方法、路径、鉴权、角色、审计或业务协议变化；旧GOV031三合同CLI兼容。输出只有固定布尔、字段路径和错误码，不回显输入引用或文件路径。

## 2026-10-10 反馈-only接口合同设计

GOV041仅细化现有Proposed反馈子合同，当前feedback/schedule/report v1路径、目录与宽normalizer行为不变。未来显式版本、方法/规范路径/目标/principal/body签名、严格字段、当前权限先于最小receipt、无降级及四态响应均待Owner接受，不新增HTTP或查询接口；推荐409不是现状v1通过事实。四类主体可读/可写/重放投影分别待签，真实provider信任B片另审。

## 2026-10-09 未接线合成预检

OPS058新增模块纯函数 precheckSyntheticFeedback(options)，只development/test、自有数据属性、精确目标相等及脱敏冻结结果，productionReady/Primary=false。它不是HTTP API，没有真实身份、签名或scope可信保证，现有三类回调API/行为不变。

## 2026-10-09 GS03 非生产内存工厂

新增候选createGs03MigratedMemoryTransactionSession({environment})，仅development/test且精确输入；返回原冻结createPort/close/productionReady=false。旧工厂仍空库，不接受新选项，无public initialize/db/path/SQL或HTTP；可信回调仍须遵守原租约合同，不提供正式身份授权。

## 2026-10-09 GS03 TEMP检查无副作用

既有store输入/输出和错误合同不变，只在database_list已列temp时检查TEMP对象，仍拒绝TEMP对象和附加数据库。无HTTP、认证/授权或bootstrap新接口；组合helper为测试专用，未知结果由既有执行器和session语义表达。

## 2026-10-08 GS03 未接线回执读写组件

库接口createGs03ReceiptStore({environment,db,namespaceDigest})固定可信namespace；lookup精确selector返回absent/conflict/matched最小投影，insert返回staged。无HTTP改变，不提供认证/授权、事务控制或恢复；所有结果productionReady=false，命名空间分离不是身份验真。

## 2026-10-08 GS03 事务组件组合验收

无HTTP/API变更。测试helper只组合既有runGs03Transaction与createGs03MemoryTransactionSession；合成namespace/key/目标/意图不代表可信身份或正式协议，输出不作生产放行。

## 2026-10-07 GS03 内存事务适配

新候选库接口createGs03MemoryTransactionSession({environment})返回createPort({apply,verify})、close及productionReady=false。可信同步合成回调，单次port兼容既有五阶段runner；不提供HTTP、授权、正式回执或生产事务API。

## 2026-10-07 GS03 非生产提交结果判定

库函数runGs03Transaction仅运行可信端口阶段并返回固定状态；不改变HTTP、正式协议、鉴权或业务幂等。

## 2026-10-05 GS03 离线准入资料校验

CLI 仅校验离线 JSON，退出0只代表资料格式齐备，退出1缺项，退出2读取/参数失败。无新 HTTP、签名、权限或正式协议变化；运行时放行永远 false。

## 2026-10-04 GS03 隔离存储事务验证准入

仅合成三合同的测试函数、当前确切授权和真实审计绑定验证，不改HTTP/角色/签名/响应/正式canonical协议。S1摘要版本字段不接受实验摘要为正式v2；既有回调风险与生产NO-GO不变。

## 2026-10-04 GS03 全写入口盘点

本片只设计三类回调、会诊/工作流、授权/档案和通用状态写者的共同提交合同，API总量、method/path、角色与既有v1响应不变。跨主体幂等、撤权后重放和授权引用重绑风险仍存在；Proposed设计及S1结构测试不证明这些运行时缺口已修复。

GS03 S1只提供未装配migration定义与隔离验证，未新增或改变HTTP、角色、签名、回调版本或响应。父回调与存储ADR继续Proposed，既有v1撤权、签名绑定和回执风险继续存在，不能因结构验证晋升接口行为证明。

## 2026-10-01 TEST-026 无 HTTP 实验准入

仅测试函数合同，使用可信合成主体、当前确切授权和三类意图；首次与重放均在同库事务检查，拒绝不披露旧回执。无 HTTP/签名/角色合同变更，不能以实验替代现有 v1 修复或真实 provider 验真；正式 ADR 仍 Proposed。

## 2026-10-01 GOV-027 回调receipt/授权原子性设计准入

独立 Proposed 存储 ADR 将比较三条现有回调在首次、精确重放、撤权竞态、明确回滚与提交结果未知时的 receipt/授权/业务副作用合同；仅设计备选和 Owner 待决，不改 method/path、签名、鉴权、授权、幂等、响应、审计或运行时。旧 v1 风险、GS-03 未建设与生产六域 NO-GO 不变。

## 2026-10-01 PR327/PR328 GS-03 v1测试限定交付收口

TEST-024/025 已分别通过 PR #327/#328 的冻结、保护合并与各自 PR/main CI，限定真实 HTTP 现状测试交付关闭并集成；MAP-API 不再将两项列为未闭合测试 gap。GOV-026 的 Proposed 合同设计仍开放，三条既有回调的跨 URL 签名、跨主体同键、撤权后处理与耐久回执风险未被测试修复；HTTP/权限/幂等/审计合同不变，GS-03 未建设，生产六域 NO-GO。本轮元数据/ADR 新候选仍待自身独审和冻结串行门禁。

## 2026-10-01 GOV-026 回调修复合同细化准入

只用 TEST-024/025 的既有 v1 真实 HTTP 现状测试作为 Proposed ADR 输入，分清跨 URL 签名、跨主体键和撤权首次/重放的当前行为与拟议 v2 资源、主体、授权及回执保护。本轮不改变 feedback/schedule/report 路由、鉴权、授权、签名、幂等或审计；ADR 仍 Proposed，GS-03 未建设，生产六域 NO-GO。

## 2026-10-01 TEST-025 GS-03 v1回调边界测试准入

T05 仅新增隔离合成真实 HTTP 测试，刻画同一 body 签名跨会诊 URL、不同可访问主体复用同一键、授权撤销后首次与旧键重放的现行响应及持久副作用。现有三条 feedback/schedule/report 回调的 method/path、鉴权、授权、签名、幂等与审计均不改；Proposed v2 不构成修复批准，GS-03 未建设、生产六域 NO-GO。

该三合同边界测试已在 T05 独立窄测 1pass/0fail/0skip 并进入 T00 组合候选；跨资源、跨主体和撤权结果只按 v1 当前实现记录，不构成新的公共响应保证、v2 防护或生产证据。

## 2026-09-30 TEST-024 GS-03 v1回调现状测试准入

T05 仅新增隔离合成真实 HTTP 测试，刻画既有 feedback、schedule、report 三类回调的角色、body HMAC、全局键重放和首次/重放/失败副作用。现行方法、路径、鉴权、授权、幂等及审计行为不变；Proposed v2 未获实施授权，GS-03 整体未建设且生产六域 NO-GO。

限定测试现已由 T05 独立窄测 1pass/0fail/0skip，并进入 T00 组合候选；它仅刻画 v1 现状，尚待组合冻结门禁，不形成新的接口合同或安全晋升。

## 2026-09-30 GOV-026 GS-03 回调设计准入

现有 feedback/schedule/report 三条 v1 回调仅作为现状；拟议 v2 的可信主体、签名与精确重放合同仍待 ADR 评审和五项未决裁定。本轮不新增或改动 HTTP 路径、鉴权、授权、幂等实现和审计行为。

## 2026-09-30 PR325 限定交付事实收口

PR #325 的 TEST-023 仅验证既有转诊命令的 T05 本地四路径；OPS-051 仅修复体检页面等待既有授权初始化的时序。四项限定任务已集成关闭，HTTP 方法、路径、鉴权、授权、幂等与审计合同不变。原 `92c3939e` E2E 失败保留，T08 回调/现场未验证，GS-03 整体与生产六域不晋升。

## 2026-09-29 OPS-051 体检页面身份初始化时序准入

体检页面仍消费既有认证/授权结果与原体检接口；本任务只让页面角色控件等待身份初始化完成，并验证延迟授权、拒绝及原可信渲染。HTTP 方法、路径、请求响应、角色规则、资源范围、幂等与审计合同均不变；原 E2E 失败不能当作接口或生产验收通过。

## 2026-09-29 PR324集成与GS03限定验收（开发中）

TEST-023测试既有POST /api/registration-referral/commands的跨机构报告、撤销、续授权和恢复合同，不新增HTTP或权限。目标是四路径与幂等持久副作用，非外部签名回调验收。PR #324联调采样范围及公共回执投影修复已集成。

## 2026-09-29 上线缺口修复（独立审查中）

GET /api/referral-teleconsultations/joint-test-pack 在采样前按当前用户权限过滤会诊来源，空范围不读取全库样本；POST /api/referral-teleconsultations/:id/escalations/ack 去除私有 _writeCommandReceipts，持久数据保留。角色和方法路径不变；隔离真实 handler 回归不替代完整上线验收。

## 2026-09-28 隔离 relay 脱敏观测已保护集成

PR #321 只交付隔离模块加法 `runObservedOnce()`；原 `runOnce()` 兼容。无 HTTP 方法、路径、鉴权、审计或业务请求行为变化。PR/main CI 各9项成功，仍不授权生产接线。

## 2026-09-27 隔离 relay 脱敏观测（开发验证中）

模块加法 `runObservedOnce()` 返回固定脱敏技术报告，执行异常转成failed报告，工厂输入错误仍抛出；旧 `runOnce()` 保留返回和异常。无HTTP、认证/授权、公开错误合同或请求路径变化。

## 2026-09-23 真实目标 checkpoint 限定测试已集成

OPS-047 隔离测试已由 PR #318 集成；不新增 HTTP method/path、身份授权、公开错误合同或请求路径写入。API 目录和生产准入不变，生产 NO-GO。

## 2026-09-23 checkpoint 接口边界

本切片只导出模块级 `initialize/read/advance` 合成端口；无 HTTP 路径、角色权限或业务 API 变更。不得将测试端口当作生产 relay/请求接线许可。

## 2026-09-22 源目标身份绑定（限定代码已集成）

PR #314 已保护 squash 合并为 `6b10def4b0f3a39cb7eefd21b063acb92c3a5467`，与独立审查冻结 `f2fa372999a1b5dea345ce451de45608a1466e58` 和 PR 合成提交共享 tree `53e31652c91765109c1f89ec6f98e5f5897f2f18`。PR CI35712865240 九项成功，真实 primary 39/39、零跳过；完整本地串行门禁通过（全量 3726pass/40 环境 skip）。main CI35713934328 九项及 Pages35713934423 均成功（Pages 仅静态演示）；主线真实 primary 同样 39/39、零跳过。GOV-019 / OPS-045 关闭限定代码交付，WIP 2/5；OPS-045 运行能力仍为已实现，观测/跨进程/克隆/TLS/容量灾备和现场缺口保留。本收尾仅事实同步，仍需自身独审、冻结与门禁，生产 NO-GO。

本轮仅涉及持久源目标身份、显式绑定、新增版本化迁移及隔离合成测试，详见 [ADR-OPS-045](docs/adr/2026-09-22-primary-source-target-identity.md)。A 单写 SQLite，B 单写 PG，T00 单写治理和集成，审查者只读。旧未迁移库只保留 legacy 语义，不宣称身份保护；已迁移目标同一写事务内核验身份后再处理重复或 CAS，历史不补证。无 HTTP、relay/checkpoint、服务接线或生产激活，生产 NO-GO。

> 状态层权威：当前基线、目标状态、差距任务和验收证据统一登记在 `config/lifecycle-governance.json#maps`；正文继续只陈述 AS-IS 事实。

## 真实主存储验证（2026-09-22，限定测试已集成）

新增测试命令 `npm run postgres:primary-live-contract`，仅显式开关及专用隔离数据库配置可运行；缺配置或有跳过即失败。无新增 HTTP API、worker 接线或生产入口。

PR #312 已保护合并为 `fbaab2a0`，与独立审查冻结 `9cab86df` 文件树一致。PR CI35689960332 九项成功，真实 primary 专项 23/23 通过且零跳过；本地全量 3679 通过、24 环境跳过，不能替代该真实证据。main CI35690591338 九项及 Pages35690591198 成功（Pages 仅静态演示）；main primary 同样 23/23 通过且零跳过。GOV-018/OPS-044 关闭的是限定测试交付，WIP 释放为 2/5；运行时能力及生产六域 NO-GO 不变。本治理收尾仍需自身审查与 CI。

## 提交凭证第一切片（2026-09-21，代码已集成）

第一切片由 PR #309 合入 main@6e5ba723，冻结 e4a8d6b3 与合并文件树一致；PR CI35559351287/main CI35560034738 各九项成功，Pages35560034708 成功。仅关闭已交付代码任务；OPS-042 的运行能力仍保留观测和外部证据缺口，不晋升生产。

OPS-043 限定代码切片已由 PR #310 合并（main `85bfde7a`，冻结 `b3b6d8a8`，代码树一致），严格凭证、完整重放绑定及普通首版本 0/1 兼容已交付；PR/main CI 各九项及 Pages 成功。任务收尾不晋升运行能力，OPS-043 保持“已实现”，可观测性与真实环境证据仍缺；无 DDL、relay/checkpoint 或服务端接线。旧真实 PostgreSQL CI 只覆盖 auth/shadow，不作为 primary 重放证据。

本切片不增加或改变 HTTP API。仅 schemaVersion 的既有元数据值从注册表派生为 18；receipt wrapper 和 loader 未接入 HTTP/server，不能解释为写入口已支持新凭证或 PostgreSQL 主存储。

## 访问知晓声明首切片（2026-09-14）

2026-09-19 当前集成事实：访问知晓声明与 GOV-014 行为合同已由 [PR #307](https://github.com/xujiann/chronic-care-platform/pull/307) 合入 `main@b54c9a6c`，合并树与冻结候选 `a35faf4f` 一致；独立审查、本地 18 项串行门禁、PR CI 九项及 main CI 均通过，自动 Pages 成功。纯治理 GOV-013/GOV-014 已集成；运行能力 OPS-040/SEC-016 仍为验证中/已实现，保留观测、真实 PostgreSQL/多实例及现场证据缺口，生产六域继续 `NO-GO`。下段 2026-09-16 文字为历史实施阶段记录。

2026-09-16 状态更新：下段为首切片实施阶段记录。冻结提交 `078840ba` 已经独立复审及 18 项本地串行门禁通过；本轮 GOV-014 仅补幂等行为目录证据，新的冻结验证与远端 CI 尚待执行。用户现授权通过门禁后的推送与条件合并，不授权生产上线；原运行观测和外部证据缺口不关闭。

候选 POST /api/access-reviews/:accessLogId/acknowledge（T04、ADR-OPS-040）：仅本人 citizen 知晓，真实前端 envelope + 完整 1–240 字符幂等键，首次 201/合法重放 200；主体、资源、原链、环境每次重验。capacity/同键异载荷/同事件异键 409，生产与不安全存储 503；回执服务器 ID/时间，不认定合法性。通用声明 collection 写 403、full-state 改变 409、非空声明 reset 409。仍待专项和联合验证。

## 2026-09-06 遗留状态身份边界

| API | 身份/范围 | 稳定失败与响应边界 |
|---|---|---|
| `GET /api/state` | 原五类角色不变；commission 追加 `accountType=manager` | 非管理 commission 在 read 前 `403 STATE_DATA_MANAGER_REQUIRED`；成功响应删除 `authUsers` 口令 |
| `PUT /api/state` | commission manager | 在 body/read 前拒绝非 manager；身份集合公开字段差异 `409 IDENTITY_SERVER_MANAGED_COLLECTION_CONFLICT`、省略/安全投影保留权威值；成功响应递归删除凭据 |
| `PUT /api/state-collections/:collection` | commission manager；既有集合 owner 约束不变 | 非 manager 在 collection decode/body/read 前 `403 STATE_DATA_MANAGER_REQUIRED`；`authUsers/authOrganizations` 对 manager 返回 `403 IDENTITY_SERVER_MANAGED_COLLECTION_WRITE_DENIED` |
| `POST /api/reset` | commission manager、仅非生产 | 非 manager 在 seed 前失败；生产仍 `403 DEMO_RESET_DISABLED_IN_PRODUCTION`；成功响应删除口令 |

四条均由 `config/high-risk-api-authorization.json` 唯一登记，授权矩阵现有 21 条高风险接口。未新增 method/path 或成功写语义，真实 provider/PostgreSQL/现场授权不在本切片。

## AI/CDSS 主线整合（2026-09-06）

新增 `GET /api/ai-governance/center`（仅规则元数据）与 `POST /api/ai-governance/rules/:id/actions`（commission manager、增强认证、幂等/CAS、独立审批、审计）。保留主线 `/api/runtime/ai-governance/center`、`/api/quality-safety/ai-cdss/center` 与 `/api/security/audit-governance/center`。旧临床回执支持版本/稳定重放，旧 config 生产拒绝且非生产禁止改已治理规则。当前目录 637 项、364 写入口，42 份行为合同覆盖 40 个完整 endpoint 与 2 个 action slice；324 个写证明缺口和 326 个总复核项仍 NO-GO。

## 2026-09-06 平台审计治理 API

| 接口 | 角色与范围 | 语义 |
|---|---|---|
| `GET /api/security/audit-governance/center` | commission manager；审计治理元数据 | 严格核验 `securityEvents` 与 `dataAccessLogs` 哈希链，返回固定结果/事件/角色分类、日期聚合、投递与留存配置布尔状态、控制和风险；不返回 actor、患者/居民、机构、访问目标、用途或事件正文，固定 `productionReady=false`、`decision=NO-GO` |
| `GET /api/audit/verify` | 保持既有 commission 权限 | 既有严格链验证入口保持兼容；新中心不替换原验证或导出接口，不修复、重封或导出原始记录 |

新增只读 GET 使生产目录达到 634 项；写入口仍为 362 个，325 个 endpoint 行为证明缺口和 327 个总复核项不变，全部生产 `NO-GO`。中心读取本身写入既有安全事件链；写审计失败时不返回成功结果。

## 2026-09-06 平台人工智能治理 API

| 接口 | 角色与范围 | 语义 |
|---|---|---|
| `GET /api/runtime/ai-governance/center` | commission manager；跨域治理元数据 | 返回四类 AI 场景、来源授权状态、风险分级、八类控制、责任移交、安全边界和生产阻断；不返回个人、机构、临床正文或未授权源记录，固定 `productionReady=false`、`decision=NO-GO` |
| `GET /api/quality-safety/ai-cdss/center` | 保持既有 commission/institution 与机构/医生范围 | T06 临床侧治理事实入口；T01 仅汇总其规则、提醒和回执数量/版本存在性，不复制临床建议或回执内容 |

新增只读 GET 使生产目录达到 633 项；写入口仍为 362 个，325 个 endpoint 行为证明缺口和 327 个总复核项不变，全部生产 `NO-GO`。未完成数据 Owner 接线的业务集合不会被中心读取，后续接线必须由相应 Owner 提供版本化最小投影合同。

## 2026-09-05 临床决策支持安全治理 API

| 接口 | 角色与范围 | 语义 |
|---|---|---|
| `GET /api/quality-safety/ai-cdss/center` | commission 跨机构治理元数据；institution 强制可信机构代码并按 `doctorId` 或机构精确收敛 | 聚合既有规则、提醒、回执和插件合同，返回规则/模型卡、人工复核、证据绑定、治理信号、安全边界与阻断项；固定 `productionReady=false`、`decision=NO-GO` |
| `GET /api/phase2/clinical-assist` | 复用既有 commission/institution 范围 | 保持旧医生工作站提醒兼容；新中心不替换或复制该业务接口 |
| `POST /api/phase2/clinical-assist/alerts/:id/receipt` | 复用既有 institution/doctor 范围 | 人工复核仍沿既有回执轨道提交；中心本身不新增写接口 |
| `POST /api/phase2/clinical-assist/rules/:id/config` | 复用既有 commission 权限 | 规则配置仍沿既有管理轨道；仓库配置不等同临床审批或生产放行 |

新增只读 GET 使生产目录达到 632 项；写入口仍为 362 个，325 个 endpoint 行为证明缺口和 327 个总复核项不变，全部生产 `NO-GO`。

## 2026-09-04 区域医疗文书 API

| 接口 | 角色与范围 | 语义 |
|---|---|---|
| `GET /api/integration/clinical-documents/center` | commission 跨机构运行元数据；institution 强制可信机构代码 | 聚合既有病历卡/出院小结集成事件、采集校验、报送、异常、日志、附件完整性与工作站提醒；固定 `productionReady=false` |
| `POST /api/integration/events` | 复用既有集成合同和机构范围 | 标准文书采集入口；HMAC/合同受理不等于上级平台正式接收 |
| `POST /api/integration/events/:id/retry` | 复用既有 commission 补传权限 | 异常文书通过既有事件重试，不创建第二文书队列 |
| `POST /api/attachments/:id/download-intent` | institution 复用既有附件资源授权 | 完整性与恶意文件扫描通过后签发短时调阅意图；页面不获得对象键或长期凭据 |

该中心 GET 已纳入当前生产目录；写入口仍为 362 个，既有 37 个 endpoint 行为合同和 2 个 action-slice 不变，全部生产 `NO-GO`。

## 2026-09-04 医疗付费一件事 API

| 接口 | 角色与范围 | 语义 |
|---|---|---|
| `GET /api/medical-payments/center` | commission 跨机构；institution 强制可信机构代码；insurance 仅医保通道 | 聚合既有订单引用、支付/医保交易、可退余额、退款、异常与对账最小投影；无新事实源，固定 `productionReady=false` |
| `POST /api/financial-gateways/dispatch` | 复用既有 commission/institution 与机构范围 | 页面发起支付；受理不等于支付成功，仍需可信回调与对账 |
| `POST /api/online-payments/refunds` 与 `/:id/reviews` | 复用既有申请、机构范围、申请/复核分离和双复核职责 | 页面申请退费和独立复核；不改变退款状态机、幂等/outbox 或错误合同 |
| `POST /api/financial-gateways/reconciliation-runs` | commission；insurance 仅 INSURANCE | 页面提交外部账单摘要和统计，不生成账单摘要或伪造生产证据 |

该中心 GET 已纳入当前 632 项生产目录；写入口仍为 362 个，既有 37 个 endpoint 行为合同和 2 个 action-slice 不变，全部生产 `NO-GO`。

## 2026-09-02 招标需求治理 API

| Method / Path | 角色与范围 | 语义 |
|---|---|---|
| `GET /api/platform/productization/center` | commission / platform | 在既有 v1 响应增加中性 `requirementGovernance` 与 `requirementDelivery` 工作台、差距、失效计划和交付验收投影 |
| `POST /api/platform/productization/requirements/:id/actions` | commission / platform | `accept`、`request-revision`、`reject` 人工复核；强制 `Idempotency-Key` 与 `expectedVersion` |
| `POST /api/platform/productization/requirement-batches` | commission / platform | 登记离线生成的脱敏 JSON 批次；原子合并有效目录，不接收 PDF、路径或原文 |
| `POST /api/platform/productization/requirements/:id/lifecycle-actions` | commission / platform | 产品规划、实施、三类仓库证据独立核验，以及验收申请、人工验收、退回整改和重新提交；旧证据绑定失效后禁止操作 |

写入口先鉴权再读取 body，命令摘要绑定操作者；同键同意图零写回放，同键异意图和陈旧版本失败关闭。目录、复核、交付、验收状态、命令回执与安全审计按命令一次持久化，同键回放不重复审计。存储冲突按各接口错误族返回稳定版本冲突；审计或存储失败无回退写。PDF 检查与提取仍只在离线受控命令中运行，HTTP 只接收严格最小化的 JSON 登记结果。人工交付验收不代表现场验收或生产授权，全部保持 `productionReady=false`。

## 2026-09-01 T03 卫生监督 API

| Method / Path | 角色与范围 | 语义 |
|---|---|---|
| `GET /api/public-health/supervision/workbench` | commission/institution manager；市/卫健、区辖区或机构自身 | 最多各 50 条安全投影、草案模板与固定生产边界 |
| `POST /api/public-health/supervision/subjects` | commission manager；区级仅目录子机构 | 创建最小主体引用 |
| `POST /api/public-health/supervision/inspection-tasks` | commission manager；主体范围 | 创建 assigned 检查任务 |
| `POST /api/public-health/supervision/inspection-tasks/:id/actions` | 任务指派监管组织 | 接单、开始、一次性记录检查或取消 |
| `POST /api/public-health/supervision/findings/:id/actions` | 机构仅自身整改；指派监管组织复核 | 提交整改、通过或驳回重开 |

四个 POST 强制 `Idempotency-Key` 和 `expectedVersion`，锁内重读并重验 scope；同键同载荷返回首次公共响应且零写，同键异载荷 409。成功命令在一次本地状态写中提交业务状态、receipt 和链式审计；进程锁/SQLite CAS 不构成跨实例 exactly-once。

## 2026-09-01 地区需求只读投影（HTTP 兼容）

既有 commission-only `GET /api/platform/productization/center` 保持 method/path、鉴权、角色、错误、审计动作和 `platform-productization-center-v1` 顶层 schemaVersion，响应以向后兼容方式增加 `regionalRequirements` 白名单只读投影。该字段只表达来源摘要、19 项归一化需求、产品化分类、Owner 候选和证据闭环状态；不返回原始 PDF、文件系统路径、业务载荷、凭据或生产授权材料。

本切片没有新增 endpoint、请求字段、写入、副作用、幂等协议、路由插槽或公开 API 版本策略，也没有修改 `server.js`。19 项 `normalized` 不构成领域 Owner 审批或业务实现证据；R009 已按原始 PDF 第 73–79 页完成视觉复核并标记 `source-verified`，其余 PDF 页码待补，因此响应与平台整体均固定 `productionReady=false`、生产 `NO-GO`。

## 2026-08-31 T06 急救信号 PATCH 资源授权

`PATCH /api/emergency-signals/:id` 未改变 method/path、允许角色、请求体、200/404/409 成功与错误兼容、幂等键、领域事件或响应头。新增稳定 403 `EMERGENCY_SIGNAL_SCOPE_DENIED`：institution 必须匹配信号来源或目标组织，county 必须匹配其区县/成员机构，commission 保持既有全局访问。预检在 body 解析前完成，命令锁内在 receipt replay 前重验，scope 归属字段不可由 patch 改写，拒绝写安全审计。T00 现以第 32 份合同登记 T06 直接测试，覆盖本机构/跨机构、区县内/区县外、commission、body-before-scope、审计及 scope 撤销后的 replay 拒绝；目录现有 318 个 endpoint 行为缺口和 320 个总复核项，全部 API 仍为 `NO-GO`。

## 2026-08-31 API 当前事实机器对账

生产 API 目录当前为 637 项，其中 364 个写入口、324 个 endpoint 仍缺直接行为证明、总 `review-required` 为 326；首批生产范围的 `apiReviewRequired` 已为 0，但整体仍为 `FROZEN-NO-GO`。体检专项分流动作的仓库行为证据已登记，但保持 `productionReady=false`，不改变首批冻结范围。

## 2026-08-31 首发迁移计划不改变 API

本切片没有新增、删除或修改 HTTP method/path、鉴权、scope、请求/响应或审计协议。首发 32 个 API 的
`apiReviewRequired` 继续为 0；迁移 portfolio 只在构建/CI/readiness 内选择既有数据与行为权威，不能作为
新写入口、生产回执或外部联调证据。全平台其余 318 个写接口行为证明债务仍按 Owner 渐进治理。

## 2026-08-30 血液 API 源码发现边界

本切片不新增或删除 HTTP method/path，不改变角色、scope、请求/响应、错误或幂等规则。血液动态动作的拒绝审计 target 从含实例 ID 的运行时路径规范为稳定的参数化路由模板；访问判定保持原角色规则。授权矩阵和生产目录只消费经临床注册表显式登记、符合唯一子域 `routePrefixes` 且具有 `mountedBy` facade 静态 require 证据的领域 handler，并保留 `subdomain` 与中央 domain/process owner 归属。readiness 也通过 `readRuntimeSource` 消费同一 inventory。当前 32 条 `/api/blood-system` 授权记录只来自 canonical handler；全平台为 621 条授权声明、377 个字面条件路由和 614 个目录接口。

中央收尾没有新增 API；治理 CI 在 readiness 之后显式运行 `blood-system:test`，其测试集合包含 canonical handler、状态边界和注册来源验证。T10 投影继续允许机构选择临床用血模块，但新增共享运行时与独立部署未授权字段。原始模块 readiness 固定 `productionReady=false`、`formalGoLiveState=NO-GO`；对外 API 再叠加平台级 `blocked-until-trusted-site-evidence-and-platform-launch-approval`，同样不构成上线授权。

## T07 医保支付产品线 API 边界（2026-08-30）

本决策没有新增、删除或改动 HTTP method/path、鉴权、角色、scope、错误、幂等、审计或生产目录条目。医保支付产品线继续以 `src/http/routes/insurance-payment.js` 和现有 T07 API/认证/幂等证据为事实源；金融外部连接仍通过明确登记的网关与 T08 边界。产品线标签不得用于推断新 API Owner、扩大资源范围或把目录中的 `NO-GO` 条目提升为生产可用。

## 2026-08-27 生产 Go/No-Go 页面（无 API 变化）

`GET /api/production-go-no-go/center` 及审批、撤销、决策写接口的 method/path、鉴权、请求、响应、错误和审计语义均未改变。客户端仅将六个字符串 HTML sink 替换为 DOM/text/class/dataset 渲染，并由恶意响应 E2E 锁定。

## 2026-08-26 T09 八个写入口行为

| 接口 | 角色/职责 | 成功副作用 |
|---|---|---|
| `POST /api/drug-consumable-supervision/:id/review` | commission 或 insurance；医保角色必须是医保机构；居民范围 | 监管记录 + 记录审计 + 安全审计 |
| `POST /api/drug-consumable-supervision/:id/remediation` | commission 或 institution；医保不得代机构整改 | 监管记录 + 整改证据引用 + 两级审计 |
| `POST /api/drug-consumable-supervision/:id/insurance-sync` | commission 或 insurance；机构不得代医保确认 | 监管记录 + 结算批次引用 + 两级审计 |
| `POST /api/research/datasets/:id/approval` | 独立 commission；申请人不得自批 | 数据集审批/治理状态 + usage/data-access 审计 |
| `POST /api/research/datasets/:id/evidence` | commission 或有数据集范围的 institution | 证据文件元数据；机构证据保持 submitted + 审计 |
| `POST /api/research/datasets/:id/sandbox-access` | commission 或有数据集范围的 institution；数据集已治理发布 | sandbox access 元数据 + 审计 |
| `POST /api/research/datasets/:id/compliant-exports` | commission 或有数据集范围的 institution；数据集已治理发布 | blocked/pending 导出申请 + 数据集命令 receipt + 审计 |
| `POST /api/research/datasets/:id/outcomes` | commission 或有数据集范围的 institution；数据集已治理发布 | 去标识成果摘要 + 审计 |

八个入口均支持 header `Idempotency-Key`，并保留既有 body command id 的必要兼容；key 按 actor、角色、机构、资源和动作散列命名空间。精确回放返回首次提交的公共响应快照并标记 `idempotentReplay: true`，且零写；异载荷复用返回 409。显式 `expectedVersion` 执行 CAS；未传版本沿用当前聚合版本兼容旧客户端。路由仅在锁内重读后调用一次 `writeDatabase`，存储失败返回脱敏 500/409，不做 JSON/SQLite fallback。所有入口继续 `productionReady=false`。

> 实施分支 AS-IS 快照：历史静态分析识别的 368 条精确路由是下限；当前扫描识别 377 个字面条件路由和 621 条授权声明，派生目录取并集后形成 614 个唯一接口（606 个字面路由、8 个运行时策略）。其中 13 条声明来自机器认证证据合同，不新增路由；相邻 handler 不再被跨块拼接成虚假 method/path。动态 ID、请求体 action 和外部回调变体仍需以运行时路由测试为准。

## 1. 请求链

```text
HTTP request
  → browser-security-headers.v1（兼容 CSP + 严格 Report-Only；生产 HSTS）
  → platform request handler
  → cookie/session hydration
  → createPlatformApiRouter(runtime)
  → ROUTE_ORDER 的 77 个路由段
  → requireApiRole / authorize / 数据范围校验
  → 领域服务、仓储或外部适配器
  → 审计/状态变更
  → JSON、下载或错误响应
```

路由段命中并完成响应后返回 `true`；所有段未处理时由统一入口返回 404。

## 2. 路由域

| 路由域 | 段数 | 精确路由下限 | 代表性接口 |
|---|---:|---:|---|
| runtime | 4 | 8 | live、health、metrics、runtime status |
| regional | 2 | 3 | 区域状态、配置与能力 |
| identity-security | 4 | 23 | 登录、SMS、OIDC、会话、身份目录、安全审计 |
| platform-governance | 13 | 105 | 生产控制、迁移、证据、数智医院、产品化、医院运行 dashboard 与 command |
| state-data | 3 | 4 | 通用状态和 collection 兼容访问 |
| public-health | 5 | 54 | 监测、直报、生命登记、交换、运营和卫生监督闭环 |
| citizen-chronic | 7 | 34 | 居民、档案、授权、慢病、随访 |
| care-coordination | 10 | 32 | 挂号、转诊、护理、陪诊、协同订单 |
| clinical-specialties | 8 | 40 | 急救、用血、影像、体检、质量安全；不再承载 operations 路由 |
| insurance-payment | 4 | 28 | 医保结算、支付、退款、凭证和医疗付费一件事只读中心 |
| integration | 3 | 13 | HIS/EMR/LIS/PACS 网关、签名回调 |
| research | 2 | 5 | 科研数据集、申请、审计和成果 |
| shared | 12 | 25 | 组合查询、兼容体验和跨域工作台 |

静态扫描未发现重复的精确 method/path 组合；这不证明动态路由、语义重复或 handler 内分支没有冲突。

## 3. 认证与会话 API

- 服务端支持签名会话、HttpOnly Cookie、SameSite、CSRF token、SQLite/PostgreSQL 会话仓储和撤销。
- 浏览器通过 `/api/auth/context` 升级到服务端 Cookie 上下文；服务端登录响应中的 bearer/token
  不写入 `localStorage`，启动和上下文失败都会清理陈旧脚本凭据。静态非生产演示仍可保存不含
  凭据的本地身份状态。
- 外部身份支持 OIDC exchange/refresh/revoke；居民手机登录支持 SMS provider 和签名 delivery callback。
- 生产策略对 session secret、存储、保留期、外部 provider 和 demo 模式执行 fail-closed 检查。
- 页面级授权由 `access-control-policy.js` 与静态页面守卫执行；API 仍必须独立执行主体、角色、权限和资源范围验证。

## 4. 授权层次

| 层 | 实现 | 风险 |
|---|---|---|
| 身份 | 签名 token、Cookie、session store | Cookie 优先；显式 bearer 兼容仍扩大状态空间并保持 NO-GO |
| 角色/权限 | authorization runtime、`requireApiRole`、permission set | 大量路由逐段调用，策略一致性依赖测试 |
| 数据范围 | `canAccessResident`、机构/区域过滤、delegation | 规则分散在组合根和领域函数 |
| 页面/资产 | static page guard + access control policy + static asset policy | HTML 先受发布清单约束再执行页面角色策略；非 HTML 只能命中同一显式资源图 |
| 外部回调 | HMAC、nonce、时间窗、幂等键 | 密钥和现场配置依赖外部证据 |
| 审计 | securityEvents/dataAccessLogs/专用 PostgreSQL | v2 对内容、链接、结构和重复 ID 严格失败；验证读取不重封，全量写入不能修改服务端审计数组 |

## 5. 外部 API

| 系统 | 协议/模式 | 边界 |
|---|---|---|
| HIS / EMR / LIS / PACS | HTTPS、FHIR R4、DICOMweb、签名事件 | T08 契约，真实联调仍是外部阻断项 |
| OIDC 身份源 | issuer/userinfo/token/revoke | T01，生产必须真实 provider 与绑定目录 |
| SMS 网关 | HTTPS + bearer token + 签名回执 | T01；OTP、发送/登录限流和失败锁定已进入共享认证安全状态仓储，生产多实例要求 PostgreSQL |
| PostgreSQL | TLS verify-full、outbox/reconcile | 迁移期禁止请求路径双写 |
| Orthanc / OHIF / HAPI FHIR | Solution A Compose | 专科集成演示与受控部署 |
| 对象存储 | HTTPS 请求 HMAC；`object-storage-gateway-trust-v1` 原始响应 HMAC；上传/下载 exact-Origin + TTL；完成/生命周期显式回执 | 生产不允许 legacy 回退；请求与响应密钥分离，不得在仓库、API、日志或报告暴露真实凭据、签名 URL、原始敏感对象、provider 内部 receipt ID 或上游错误正文 |

## 6. 错误、幂等与审计

- router 未命中统一 404；存储冲突和 session store 不可用有专用错误转换。
- 健康/存储元数据的既有 `schemaVersion` 字段形状保持不变，值由 SQLite 注册表 head 派生，当前为 19。
- 静态未知/敏感路径统一 404；`GET/HEAD /data/public-demo.json` 返回合成脱敏数据，`/data/db.json`、源码、配置和仓库元数据不可发布。
- HTML、静态资源、JSON/API、下载与错误响应由集中端口下发 `nosniff`、frame、referrer、
  permissions 与 CSP。显式发布图的内联脚本/样式静态风险已归零，但兼容 CSP 仍含 `unsafe-inline`，
  严格目标只为 Report-Only；血液主工作台、急救生命链、医生工作台、血液上线看板、陪诊工作台、产品运行驾驶舱、产品区域运行驾驶舱、质量安全工作台、区域切换工作台、血液召回面板、血液创新指挥中心及体检工作台 API 字段已使用 DOM/text 节点，Inventory v2 已把
  783 个 DOM HTML、6 个动态 URL 和 42 个动态样式
  sink 作为资产级治理事实锁定。`browser-safe-url-policy.v1` 将可证明的内部导航、对象存储、`tel:120`
  和 blob 下载迁入统一协议/无凭据/exact-Origin 检查；29 个原模板 occurrence 已由 28 个真实 DOM
  绑定迁移和 1 个扫描误报校正闭合，仅 2 个 OHIF 导航保持 `review-required`。该变化不改变任何
  HTTP API、响应体或鉴权，也不证明 HTML sink 输入可信。动态样式
  与全角色浏览器回归完成前 SEC-004 仍未关闭。生产 HSTS 只由
  生产运行时生成，真实 TLS 终止层仍需现场核验。
- 多个领域具有 HMAC、nonce、时间窗、CAS、outbox 和 replay 记录。
- 错误格式仍由不同路由模块自行构造，存在 `{error}`、`{ok,code,message}` 等多种形态。
- 审计追加点分散在组合根、路由和领域服务；统一审计契约尚未完全落地。
- `GET /api/audit/verify` 继续返回 HTTP 200 的可解析业务结果，运行时与留存 CLI 共用 v2 严格验证器；合规报告和留存门禁按相同失败语义传播。
- 所有既有状态写入在同一 SQLite 事务内核对并追加 v15 审计 source；该 hook 不暴露新 HTTP API，同 ID 异内容会使原请求整体失败回滚。
- `PUT /api/state` 保持原路径和成功形状。审计数组、四个 T02 区域共享集合及两个 T01 身份集合均为服务端管理字段：身份集合省略或回传同一安全投影时保留权威值，公开身份字段变化返回 `409 IDENTITY_SERVER_MANAGED_COLLECTION_CONFLICT`；区域集合的删除、修改、重排或伪造追加优先返回 `409 REGIONAL_SHARING_SERVER_MANAGED_COLLECTION_CONFLICT`；其他集合的乐观版本冲突仍返回 `409 STORAGE_CONFLICT`。集合级兼容入口对身份集合返回 `403 IDENTITY_SERVER_MANAGED_COLLECTION_WRITE_DENIED`。
- `GET /api/state` 保持 method/path 与五类角色集合兼容；commission 仅 `accountType=manager` 可继续访问，其他角色仍使用既有范围投影。鉴权完成后，`authUsers` 专用投影递归删除 password/token/secret/session/private-key/api-key 等凭据键，保留账号、角色、机构、状态、`externalSubject` 与非凭据业务字段；读取不修改权威快照。commission manager 的其余全状态最小权限债务仍为 `NO-GO`。
- `npm run api:authorization-matrix` 从模块化路由源码生成/校验 owner、身份、角色、范围、用途和 21 条高风险接口唯一性。
- `npm run api:authentication-evidence` 校验 13 项认证合同的 owner、mechanism、credential source、required/optional/none、replay/CSRF、scope、实现锚点和可执行负向测试。其中 SMS callback 从现有幂等合同派生；原 13 个未分类 key 中 12 个真实入口已分类，T10 cutover pack 绑定 commission 直接拒绝证据，1 个公卫词法误配已从 inventory 删除，未分类认证为 0。
- `npm run api:production-catalog` 合并上述授权矩阵与同一 route source inventory 的字面条件；当前 637 项全部 `NO-GO`。364 个写接口中 40 个完整 endpoint 有直接幂等行为合同，324 个仍缺 endpoint 级行为证明；2 个转诊 action-slice 不晋升通用 endpoint，退款 runtime-role variant 仍复核，因此总 `review-required` 为 326。
- `npm run api:idempotency-evidence` 校验 42 份证据合同且显式待补证明为 0。体检专项分流合同绑定三种允许动作、身份与当前居民/机构范围、header/body 键一致性、精确回放、CAS、一次业务/回执/双审计提交及稳定错误负测。新增居民本人访问知晓声明合同绑定当前会话重验、完整键/载荷、原事件核验、精确回放、容量保护及原子提交负测。所有合同保持 `productionReady=false`，进程锁与 SQLite CAS 不等于跨实例 exactly-once。
- 身份/SMS HTTP 路径保持不变；组合根已为短信发送生成随机 request ID，适配器现在拒绝缺失幂等 ID，OIDC refresh 返回的 ID token 必须通过 JWKS/claims 验证后才暴露脱敏 claims。
- `POST /api/attachments/upload-intents` 在完成身份和居民范围校验后检查服务端元数据容量；已有
  500 条或更多记录时返回 `507 SECURE_ATTACHMENT_METADATA_CAPACITY_EXCEEDED`，且不调用对象
  存储网关、不写数据库、不返回附件标识、文件名、对象地址或容量明细。第 500 条可正常创建，
  既有元数据不再通过数组截断被删除；持久命令和分页仓储仍是后续生产闭环。
- Cookie 与 Authorization 同时存在时，服务端以 Cookie 会话解析身份并应用 CSRF 规则；生产
  `bearer`/`hybrid` 配置若未同时设置 `AUTH_BEARER_COMPATIBILITY=enabled`，Bearer 请求以
  `BEARER_AUTH_DISABLED` 失败关闭且登录响应不返回 token。显式打开兼容仍不改变
  `productionReady=false`。
- `GET /api/chronic/followup-events/health` 兼容增加脱敏 publisher 与 durable queue readiness；不返回 endpoint、
  secret 或外部回执。`POST /api/chronic/followup-events/dispatch` 保持 method/path 与角色，但只确认已由
  SQLite v16 耐久队列承接的本地事件，请求路径不再调用 publisher。内部必须读取真实 durable health；
  非 SQLite、队列不可用或不健康时以 `503 FOLLOWUP_EVENT_DISPATCH_DURABLE_QUEUE_UNAVAILABLE`
  失败关闭且不记录 allowed/accepted。机构响应继续隐藏全局队列计数，但不影响内部真实判定。
- 科研合规导出创建路径保持 `POST /api/research/datasets/:id/compliant-exports`，但新记录只进入 `pending/blocked`；`POST /api/research/compliant-exports/:id/actions` 由 commission 执行独立审核、退回和发布。命令要求 `expectedVersion` 与幂等键，同键异载荷或陈旧版本返回稳定 409；机构列表只返回本主体申请，历史 released 记录保持只读兼容。

## 7. API 风险与缺失测试

- `API-001`：机器目录已覆盖当前 622 条授权声明、377 个字面条件路由和两者并集的 615 个唯一接口，并强制 method/path/owner/auth/roles-or-scope/idempotency/生产状态完整；不再手工复制路由清单。
- `API-002`：现有 34 个完整 endpoint 已形成行为证据；首发冻结范围既有 17 个缺口保持关闭，招标需求人工复核入口保持高风险授权、幂等键和 CAS 失败关闭，T03 新增卫生监督四个写入口也以完整 endpoint 合同绑定，两条通用转诊入口仍只登记 referrals action-slice。T06 急救信号死信重放另外以 commission 角色、死信状态门禁、持久回放历史、冲突拒绝和原子审计形成 endpoint 合同；`PATCH /api/emergency-signals/:id` 现以三角色当前资源范围、body 前拒绝、锁内重验、原结果回放与一次成功状态提交形成独立合同。8 个运行时策略、318 个尚无 endpoint 级幂等行为证据合同的写接口和 role × permission × resource 运行时矩阵仍需逐 owner 扩展。T08 普通 integration event/dispatch 和 T07 退款 action regex 也未晋升。
- T03 signal intake 的 POST 成功响应、独立 `GET /api/public-health/highlights` 和 `GET /api/public-health/system` 的嵌入式 highlights 已复用同一公开投影：所有角色均不接收 `commandKeyHash`、`requestDigest`；district 只返回自身/服务端医院 allowlist 内的 signal，alert 只有在全部关联 signal 同范围时才返回，混合范围和空关联均失败关闭，并隐藏 command、AI 与 evidence 明细；city/health-admin 保留合法全平台业务视图。两个 GET 保持 safe method，不新增幂等合同；system 在业务读取前拒绝未知组织类型或空组织代码，并只用投影后的 highlights 重算四项外层摘要，其他 system 字段保持遗留响应，本切片不据此宣称整个 system 已完成资源范围治理。T00 高风险机器目录继续以 `city and health-admin platform; district own organization or explicit public-health hospital allowlist` 锁定独立 highlights GET 范围，并由授权矩阵与生产目录契约测试保护。commission `GET /api/state` 已先移除 `authUsers` 的认证口令字段，但其余全状态最小权限投影仍是明确 `NO-GO` 债务。
- API 治理脚本继续拒绝伪造认证合同、跨 handler method/path 误配、action-slice 冒充 endpoint、缺幂等行为证明和生产误 promotion；覆盖率门禁不关闭上述 320 项 `review-required`，也不构成生产放行证据。
- `API-003`：错误响应契约不统一，调用方需要理解多个格式。
- `API-004`：`shared` 有 12 个路由段，容易成为跨域逻辑聚集点。
- `API-005`：已通过 Pages/Node 共用显式资源图和敏感路径拒绝矩阵缓解；后续新增页面资源必须同步更新清单并通过构建验证。
- `API-006`：服务端 token 的 localStorage 双路径已关闭；显式 bearer-only/hybrid 兼容仍增加
  请求来源、CSRF 与运维状态空间，因此生产继续作为阻断项。
- `API-007`：外部接口的生产可用性、证书、密钥和回执只能由现场证据证明。

## 8. 临床五子域 API 归属

临床五子域机器门禁当前覆盖 103 个 API 字面路径：急救 37、血液 28、影像 17、体检 7、质量安全 14；历史 operations 路由数为 0。`GET /api/operations/dashboard` 唯一归属 T02 `platform-governance-12`，其余 32 个 operations 字面路径唯一归属 T02 `platform-governance-13`。该计数包含参数模板和同一路径的不同源码表达，不替代精确 method/path 下限；全部 operations API 的 method/path、角色、状态码、响应、写入/审计语义和等效路由顺序保持不变。

`GET /api/emergency/dashboard` 已通过兼容委托接入 `emergency-dashboard-query.v1`。允许角色仍为 commission、institution、citizen；未授权请求在读数据前停止；成功状态仍为 200，响应继续经过既有 `redactSensitiveResponse`，且血液协调投影只暴露 `consumer=emergency`。该只读接口没有新增幂等、写入或审计语义。

`GET /api/blood-system` 已通过兼容委托接入 `blood-dashboard-query.v1`。允许角色仍为 commission、institution；未授权请求在读数据前停止。commission 保留全域交易投影，institution 继续按 `orgCode`、目的机构和可见输血申请过滤；状态码仍为 200，既有接口不经过额外脱敏。本切片没有增加持久化、幂等或审计语义。

`GET /api/imaging-cloud` 已通过兼容委托接入 `imaging-dashboard-query.v1`。允许角色仍为 commission、institution、county、citizen；显式 `residentId` 继续通过 `canAccessResident`，拒绝时记录安全事件并返回净化后的 403。成功响应仍为 200，先执行既有角色脱敏，再递归删除凭据、签名 URL、物理路径和内部连接字段；带居民过滤的成功调阅仍持久化既有数据访问审计。

`POST /api/imaging-cloud/studies/:id/share` 已从混合 `clinical-blood` 路由迁入 `imaging-cloud` 路由并接入 `imaging-study-share-command.v1`。角色仍为 citizen、institution、commission；鉴权后读取状态，404/居民范围 403 均在读取 body 前返回，成功继续限制 1–90 天、写入既有 share 与数据访问审计、单次持久化并返回 201。公开响应继续移除内部 token；本切片不增加幂等语义或生产批准。

`POST /api/imaging-cloud/studies/:id/qc` 已从混合 `clinical-blood` 路由迁入 `imaging-cloud` 路由并接入
`imaging-study-quality-control-command.v2`。角色仍为 commission、institution；鉴权后读取状态，检查不存在
仍在读取 body 和调用 FHIR 前返回 404。成功继续使用原默认值、更新检查及最多 300 条质控记录、调用
DiagnosticReport provider 后校验资源标识、单次持久化并返回 200。provider 明确拒绝与结果未知均追加一次安全事件并返回 502，
但仅明确拒绝且 provider 标记可重试时允许重试；结果未知要求先对账。FHIR 已确认而本地提交失败返回 503 和
`reconciliationRequired: true`，且不会污染已加载状态。公开投影继续剔除敏感 provider 字段。本切片不新增幂等、
CAS、机构范围、outbox 或生产批准。浏览器会在请求进行中或需对账时锁定同一质控动作，只有成功或 provider 明确给出安全重试合同才释放；
该接口仍为 `behavior-proof-required` 和 `NO-GO`。

`GET /api/physical-exams` 已通过兼容委托接入 `physical-examination-dashboard-query.v1`。允许角色仍为 citizen、institution、commission；显式 `residentId` 继续按 `allowedResidentIdsForUser` 拒绝越权并记录安全事件。citizen 仍不接收联调、网关和专项分流明细，readiness 只暴露代码状态、质量和阻断数量；管理角色保留完整投影。成功响应继续在既有访问审计持久化之后执行最终脱敏。

`POST /api/physical-exams/specialized-intakes/:id/actions` 已通过兼容委托接入 `physical-examination-specialized-intake-action-command.v2`。允许角色仍为 institution、commission；居民范围在进程锁内重新校验。携带显式 `Idempotency-Key`（或同值 body 字段）的请求必须同时携带 `expectedVersion`，命令键绑定角色、机构、主体、资源和 payload 摘要；相同请求精确重放，键复用或版本冲突稳定返回 409。业务变更、版本、最多 50 条非淘汰回执、访问审计和安全审计在同一次数据库写入中提交，写入失败不污染调用方快照，公开响应不暴露内部回执。`assign-profile`、`return-source`、`close` 三类允许动作现由真实 HTTP、命令与路由测试共同证明且无未验证余项，已登记为唯一完整 endpoint 合同。未携带显式键的旧客户端继续兼容但不获得幂等保证；JSON/进程锁不构成分布式 exactly-once，合同仍为 `productionReady=false`。

TEST-007 已把 T02 `operations-command` 的 32 条路径全部纳入运行时行为矩阵：每条路径验证声明角色和
deny-before-read，19 条 GET 验证只读响应，13 条 POST 验证 payload/错误、响应、状态副作用及审计—写入
顺序；三条 integration POST 另验证签名与 institution 机构范围。该矩阵没有新增 idempotency、CAS 或
标准错误合同，也不改变生产 API 目录的 `NO-GO`。

## 9. 区域共享调阅 API

`GET /api/regional-data-sharing` 与 `GET /api/regional-data-sharing/handoff-report` 保持原 method/path、
commission/institution 角色、机构可见范围、状态码和响应 shape。`shared-05` 现在通过显式
`regional-sharing-read-model.v1` capability 构建结果：前者仍执行专用 access-review 投影后再按角色脱敏；
后者仍在构建成功后追加一条“生成区域共享交接清单”安全审计，再执行角色脱敏。拒绝发生在读取和 builder
之前，`latestRecords` 降序/最多五项、交接证据汇总和 Markdown 内容保持兼容。

`POST /api/regional-data-sharing/access-reviews` 保持原 method/path、commission/institution 角色声明和 `shared-05` 顺序。institution 继续按精确 `orgCode` 访问来源或目标共享包；commission 在非生产兼容模式保留原有全域服务端范围并增加 `COMMISSION_LEGACY_SCOPE` blocker。成功新建仍返回 201，幂等重放返回 200，授权拒绝返回 403，版本/幂等冲突返回 409，审计或生产仓储不可用返回 503。

生产请求合同为：`Idempotency-Key` 请求头，以及 `packageId`、`authorizationId`、`authorizationVersion`、`expectedVersion`、稳定 `purposeCode` 和与共享包完全相同的 `scopes`。服务端忽略客户端 `decision`、`consentStatus` 和 `note`；请求和持久化证据的过长/畸形字段均失败关闭，不做截断比较。共享包只接受明确 `ready + passed`。命令在 inbox 重放前重新核验 lifecycle、grantee、用途、范围与版本，撤销、失效或版本冲突不得复用历史 allowed 回执。单进程兼容适配器按 `packageId` 串行化 read/execute/write，避免当前全状态写入丢失；生产还必须同时满足 capability、`productionCutoverAuthorized=true`、PostgreSQL 和 atomic repository，当前注入值为 false，因此 generic JSON/SQLite 即使开启 capability 也返回 503。POST 成功/重放响应和 GET `accessReviews` 均经过专用 allowlist，不返回居民标识、授权引用/meta、用途/范围、幂等/请求摘要、关联 ID、主体标识、blocker 或共享包居民绑定载荷。非生产历史缺字段会返回 `legacyCompatibility=true`、稳定 `compatibilityBlockers`、`productionReady=false`，并设置 `Deprecation`、`Warning` 和 `X-Regional-Sharing-Compatibility`。

通用 `PUT /api/state` 不再是区域共享 owner 写端口。`regionalDataSharingScope`、`regionalSharingPackages`、`regionalSharingSnapshots`、`regionalSharingAccessReviews` 只能省略或回传服务端当前精确值；省略会保留，任何客户端删改、重排、伪造追加以及 package `version`/`lastAccessReviewId` 改写均失败关闭。区域命令仍是 packages/access receipts 的唯一业务写入口。

`POST /api/reset` 保留为非生产演示工具；在 `NODE_ENV=production` 时固定返回 `403 DEMO_RESET_DISABLED_IN_PRODUCTION`，不得用于清空区域共享权威回执。
## 10. T05 转诊命令 API

`POST /api/referrals/:id/actions`、`POST /api/workflow-actions`（`collection=referrals`）与 `POST /api/tasks/:id/actions`（`referrals:*`）继续保留原路径和各自成功响应形状，现统一进入 `referral-order.v1` owner command。三条路径均要求 `Idempotency-Key` 和正整数 `expectedVersion`；冲突、越权、超长字段和 action allowlist 失败返回稳定 `REFERRAL_*` code。权限在幂等回放和版本 CAS 之前执行。

## 11. 健康驾驶舱指标合同 API 投影

`GET /api/health-dashboard/summary` 与
`GET /api/health-dashboard/industry-governance-indicators` 的 method/path、commission-only
角色和既有响应字段保持不变。指标条目加法返回 canonical ID、显式 legacy alias、
`health-dashboard-indicator-contract.v1` 定义及 `population-service-visits.v1` 测量；summary
加法返回合同版本和阻断测量数。范围只接受服务端运行时注入，未解析范围或未经签名/版本认可的
来源返回 `blocked` 元数据，不会因报告结构 `ok=true` 被提升为生产证据。

## 12. State collection 治理与 API 边界

DATA-003 不新增、删除或改变任何 HTTP method/path、鉴权、角色、scope、错误、幂等或审计语义。
`data:collection-governance:verify` 是仓库 CLI/CI 门禁，只读取受跟踪源码、owner/process 配置、核心
定义和开发快照名称；不暴露治理目录为 API，也不允许 `shared`、`state-data` 或引用某集合的路由
process 自动成为数据 owner。252 个集合的 `productionPromotionAllowed` 均为 `false`，仓库成功检查
不改变生产 API 目录的全量 `NO-GO`。

## 13. 慢病随访事件接口变化

- `PATCH /api/followups/:id`：method/path/角色/幂等保持兼容；SQLite 模式下业务状态与 v16 enqueue 同事务。
- `GET /api/chronic/followup-events/health`：commission 可见全局 durable queue 计数；institution 仅见自身
  聚合 pending 与 `not-disclosed` 队列边界，避免跨机构泄露。
- `POST /api/chronic/followup-events/dispatch`：保留路径但仅返回 `dispatchMode=durable-worker`、queued 和
  `requestPathExternalDispatch=false`；不调用 provider、不写 delivery 结果。durable queue 不可用或不健康时
  返回 503，institution 虽不获取全局计数，仍使用同一真实健康判定。
- 人工 dead-letter replay 仅经受控 CLI digest 参数执行，尚未新增公网 HTTP 管理接口。

## 14. 对象存储异步 API v2（Accepted，仓库内已实施）

v1 路径在有界迁移窗口保留；v2 新增 `GET /api/attachments/v2`、`POST /api/attachments/v2/upload-intents`、
`GET /api/attachments/v2/commands/:id`、commission-only replay，以及 complete/download/lifecycle 命令入口。
创建返回 `202 + commandId + statusUrl`，相同幂等键和请求返回既有结果；所有查询绑定角色/机构/居民范围，
不返回对象键。v2 请求路径只提交本地耐久命令，provider 调用由独立 worker 执行。

机器治理 CLI 不是 HTTP API。实现已获授权但 production promotion 仍为 false；真实 provider endpoint、
凭据、签名状态/abort capability、KMS/WORM/扫描和现场验收继续是外部 NO-GO 边界。

## 15. 严格生产预检 provider（无 HTTP 变化）

本切片没有新增或改变任何 HTTP method/path、身份、角色、scope、错误、幂等或审计事件。
`npm run production:preflight:strict` 在既有 CLI 内自动装配外部 signed-envelope provider；显式测试注入
继续兼容但不会进入部署配置。CLI 顶层异常、provider 不可用和验签失败只返回稳定脱敏 code，不回显
绝对路径、信任材料或外部错误正文。provider 验证通过仍只是 preflight 的一个必要条件，不能直接记录
Runtime Go/No-Go 或生产授权。

## 16. 生产切换行动证据接口边界

本切片不新增或改变 HTTP API。`production:actions:check` 只验证 definitions-only 台账；v2 evaluator 复用
T00 pinned-anchor Ed25519 端口消费仓库外 `<action-id>.json` envelope，并只返回 digest-only 决定投影。
任何本地 `status`、无签名 fixture 或未绑定当前 release/artifact 的记录都不能解除 strict preflight；
manual production workflow 也不调用业务 API 或执行部署。

## 17. 全局 Go/No-Go 受信 receipt 响应语义

现有 `/api/production-go-no-go/*` method/path、鉴权和写操作形状未新增或改名。center 响应新增/强化
`goNoGo:trustedPreflightDecision` prerequisite 与脱敏 `trustedPreflightDecision` 投影；缺失、漂移、过期、
未来时间、重放或 verifier 异常只暴露稳定代码，不返回 provider 错误正文。写入普通 evidenceRef、DR
布尔或 synthetic `verified:true` 对象不能晋升生产状态。唯一授权系统和 receipt 获取 API 尚未确定，
不得把 Proposed ADR 或测试 fixture 登记为生产签发接口。

## 18. TEST-006 静态与测试性能边界

本切片不新增或改变任何 HTTP method/path、身份、角色、scope、错误、幂等或审计语义。
`test/api.test.js` 的三段历史不可达断言曾先登记为显式 skipped debt，后续 T05 revalidation 已全部恢复执行；
integration runner 只隔离该文件并输出耗时，不把通过数或耗时提升为 API 生产证据。
后续 duplicate-key closure 只清理 `internet-nursing.js` 与 `quality-safety.js` 的静态翻译 map；
既有 API 调用、请求参数、响应消费和 DOM 渲染入口保持不变，最终中文展示由逐键调用特征测试锁定。

后续 T05 revalidation 已恢复上述 3 段显式 skip，并以独立真实 HTTP 测试固定 owner 契约：陪诊创建/
阶段推进/handoff、护理创建/评估/派单/接单与护士接单/开始/完成。`POST /api/escort-services/orders`
引用 `registrationOrderId` 时先返回稳定 `ESCORT_REGISTRATION_NOT_FOUND`(400) 或
`ESCORT_REGISTRATION_SCOPE_DENIED`(403)；`POST /api/escort-services/orders/:id/hospital-handoff`
将 `reject` 与 `return` 均投影为 `hospital-returned`，并原子更新 `hospitalInterfaceStatus`。鉴权角色、
method/path、幂等、审计、notification plan 与 outbox 语义不变；planned/pending 不能解释为外部送达。

首个 API 夹具切片只把临时数据副本、环境变量和同一 HTTP server 生命周期移动到测试 helper；测试正文的
43 个有序子测试及其请求、身份、scope、幂等、错误和审计断言原样保留。helper 暴露的 fixture 与数字医院
配置函数仅供同一测试进程继续执行既有断言，不是新 API、公共 SDK 或生产信任接口。
第二个夹具切片只把 HIS hospital adapter mock 的创建、动态回环监听、3 个测试环境变量及关闭清理移入
测试 helper；既有 `/api/integration/*` method/path、请求与 provider 响应、HMAC 签名、回执次数、鉴权、
scope、幂等、错误和审计断言均不变。synthetic `his-provider-*` 只用于回归，不能解释为外部 HIS 投递证据。
第三个夹具切片只把 SIEM alert delivery mock 的创建、动态回环监听、请求记录、成功/503 开关、3 个测试
环境变量及关闭清理移入测试 helper；既有 `/api/observability/alerts/dispatch` 与 retry method/path、HMAC、
鉴权、scope、幂等、敏感字段拒绝、失败事件及 incident 关闭断言均不变。synthetic `siem-event-*` 只用于
回归，不能解释为外部 SIEM 投递、生产告警送达或现场证据。
第四个夹具切片只把 financial gateway mock 的创建、动态回环监听、请求记录、三类 synthetic receipt、6 个
测试环境变量及关闭清理移入测试 helper；既有 financial dispatch/callback/reconciliation/retry method/path、
请求与回调 HMAC、鉴权、scope、幂等、敏感字段拒绝、审计和请求次数断言均不变。synthetic provider receipt
只用于回归，不能解释为真实支付、医保、证照投递或现场证据。
第五个夹具切片只把 object-storage gateway mock 的创建、四类 v1 签名响应、动态回环 URL、请求记录、8 个
测试环境变量及关闭清理移入测试 helper；既有附件 upload/complete/download/lifecycle method/path、响应签名、
鉴权、居民/机构 scope、元数据脱敏、immutable/legal-hold、恶意 scan 文本拒绝和 quarantine 断言均不变。
`setScanStatus` 仍由原测试正文在相同时点调用；synthetic 回执与 URL 不能解释为真实存储或现场证据。

## 18A. TEST-002 内部覆盖扩展（无 API 变化）

区域共享命令、转诊 owner command 和科研合规导出状态机现进入各自独立 c8 组，直接复用既有身份先行、重放/CAS、职责分离和失败关闭测试；覆盖组不新增或改变 HTTP method/path、响应、鉴权、审计或生产状态。浏览器响应头与 Safe URL 组同样只测内部策略端口，不能替代 Playwright 页面行为、真实托管头或外部 Origin 验证。

## 19. Worker 观测合同（无 HTTP 变化）

本切片不新增或改变 HTTP method/path、请求/响应 schema、鉴权、scope、幂等或审计语义。既有 worker/CLI
报告仅 additive 地增加 `workerObservability`；原业务字段和失败/重试结果继续权威。投影字段闭集、未知
profile、profile 替换、额外字段和生产授权扩张均失败关闭。该库接口不是公开 API，不能据此宣称 worker
已启用、外部 delivery 已完成或平台可以生产上线。

## 20. Playwright E2E 隔离（无 HTTP 变化）

TEST-005 只改变测试进程、浏览器与临时端口装配，不新增或改变任何 HTTP method/path、鉴权、角色、
scope、幂等或审计语义。既有 `POST /api/tasks/:id/actions` 的 `quality-feedback` 动作保持原请求与成功响应 schema，但现失败关闭非护理/陪诊任务、服务未完成、重复提交、非五级满意度、2–500 字符以外评价和非 `none/open` 投诉状态；居民范围继续先于动作处理校验，`open` 投诉生成机构待跟进消息。根 60 项与居民 13 项继续调用现有接口，PWA 专项 3 项使三套共 76 项；新增居民服务评价投诉用例与入口用例分别验证既有任务动作接口，以及 Pages 构建产物内 8 个入口的可访问性、授权、脚本错误与静态发布边界，其中 7 个管理页面同时验证左侧导航；动态回环端口和临时数据只用于
自动化验证，不能登记为公开 API、生产 endpoint 或现场证据。

PWA 专项增加 3 项独立浏览器行为测试，但不新增测试控制 HTTP API：仍由现有 `/api/health` 探活并使用
正式 `service-worker.js`。Worker 明确旁路 `/api/*`，缓存拒绝非同源和非成功响应；测试中的 offline 模式、
Cache Storage 与 registration 清理不构成真实 HTTPS、生产 endpoint、现场浏览器策略或外部 Origin 证据。

### 20A. 居民服务评价投诉消息授权

既有 `GET /api/messages` 与 `POST /api/messages/:id/receipt` 的 method/path 和成功响应形状不变。护理与陪诊
评价消息新增 `messageType`、`targetOrgCode` 加法字段；非主管部门读取同时要求目标角色、目标机构代码和
权威订单范围匹配。历史消息缺少机构字段时只从精确来源订单及机构目录唯一派生，缺失、孤儿或陪诊服务商/
订单/就诊机构代码冲突均失败关闭。主管部门保留列表监督可见性，但不是目标角色时不得提交回执；机构回执
仅允许 `read`、`acknowledged`、`handled`，且回执不修改订单投诉状态。拒绝路径进入既有安全审计且不记录
投诉正文。该仓库边界不证明外部身份、持续告警或现场安全验收，生产继续 `NO-GO`。

## 21. 仓库文档与制品治理（无 HTTP 变化）

本切片不新增或改变任何 HTTP method/path、身份、角色、scope、错误、幂等或审计语义。
`repository:governance:verify` 是只读 CLI/CI 门禁，仅校验当前 workflow、Markdown 路径分类与 PDF
provenance/digest；不公开治理清单为 API，不读取 PDF 正文作为业务数据，也不产生生产 readiness。

## 22. 急救生命链可信渲染（无 HTTP 变化）

本切片只改变 `emergency-lifechain-ui.js` 对既有 overview、quality、command-center 响应与错误消息的浏览器
表达，不新增或改变 method/path、响应 schema、鉴权、scope、幂等、CAS 或审计。恶意字段通过 DOM
`textContent`/dataset 呈现且不能创建元素或事件属性；该测试不证明接口数据可信、外部系统或生产上线。

## 23. 医生工作台可信渲染（无 HTTP 变化）

本切片只改变 `doctor.js` 对既有 `/api/doctors/me`、`/api/public/multi-practice-ledger` 与
`/api/phase2/clinical-assist` 响应的浏览器表达；申请提交和临床辅助回执的 method/path、payload、
身份、机构范围、错误、幂等和审计均保持原状。API 字段与 alert ID 通过 `textContent`/dataset 写入，
恶意标签和事件属性不能进入活动 DOM；仓库测试不证明上游数据可信或生产就绪。

## 24. 血液上线看板可信渲染（无 HTTP 变化）

本切片只改变 `blood-go-live.js` 对既有 `GET /api/blood-system/go-live` 响应和固定
`BloodStandardRegistry` 的浏览器表达；接口/设备、要求、演练、迁移、审批、临床门禁和回滚的
method/path、payload、身份、错误、幂等和审计均保持原状。API 字段通过 `textContent` 与显式 DOM 节点写入，
恶意标签和事件属性不能进入活动 DOM；仓库测试不证明真实血液系统、设备接口、证据签署或生产就绪。

## 25. 陪诊工作台可信渲染（无 HTTP 变化）

本切片只改变 `escort.js` 对既有 `GET /api/escort-services/dashboard` 响应的浏览器表达；陪诊订单、服务主体、
陪诊师、风险队列、政策映射和医院交接按钮的 method/path、payload、身份、机构范围、错误、幂等和审计均保持原状。
API 字段通过 `textContent`/文本节点写入，订单 ID 只经 dataset 绑定动作；恶意标签和事件属性不能进入活动 DOM。
仓库测试不证明上游数据可信、真实 HIS/导诊台、托管响应头、渗透或生产上线。

## 26. 产品运行驾驶舱可信渲染（无 HTTP 变化）

本切片只改变 `product-operations-ui.js` 对既有 `GET /api/platform/productization/operations/cockpit`
响应中 allowlisted operational metadata 的浏览器表达；method/path、commission 鉴权、响应 schema、
审计和固定 `productionReady=false` 均保持原状。`mount` 使用显式 DOM/text/dataset 构造，兼容的
`render` 字符串接口继续执行原编码语义；恶意标签和事件属性不能进入活动 DOM。仓库测试不证明
上游数据可信、真实托管响应头、渗透或生产上线。

## 27. 产品区域运行驾驶舱可信渲染（无 HTTP 变化）

本切片只改变 `product-regional-operations-ui.js` 对既有
`GET /api/platform/productization/enhancements/cockpit` 响应中 allowlisted work item、地区运行与配置差异
元数据的浏览器表达；method/path、commission 鉴权、响应 schema、审计和固定
`productionReady=false` 均保持原状。`mount` 使用显式 DOM/text/dataset 构造，兼容的 `render`
字符串接口继续执行原编码语义；恶意标签和事件属性不能进入活动 DOM。仓库测试不证明上游数据可信、
真实托管响应头、外部地区系统、渗透或生产上线。

## 28. 质量安全工作台可信渲染（无 HTTP 变化）

本切片只改变 `quality-safety.js` 对既有 `GET /api/quality-safety/dashboard`、
`GET /api/quality-safety/interface-joint-test-pack` 及既有质量安全写动作响应的浏览器表达；method/path、
commission 鉴权、请求/响应 schema、错误、幂等和审计均保持原状。共享页面挂载入口改为显式
DOM/text/class/dataset/`replaceChildren`，表头、空态和委托按钮动作保持原行为；恶意 API 字段不能
创建活动标签或事件属性。仓库测试不证明上游数据可信、真实托管响应头、外部系统、渗透或生产上线。

## 29. 区域切换工作台可信渲染（无 HTTP 变化）

本切片只改变 `regional-cutover-workbench-ui.js` 对既有 `GET /api/regional/cutover-workbench` 响应的
浏览器表达；method/path、commission 鉴权、响应 schema、审计与固定生产 `NO-GO` 均保持原状。
摘要、地区、发布、运维、存储、证据、阻断项和边界字段通过显式 DOM、`textContent` 与 dataset 写入，
恶意 ready/required scope 字段不再创建活动标签或事件属性。仓库测试不证明地区已切换、外部证据有效、
真实托管响应头、渗透或现场验收完成。

## 30. 血液召回可信渲染（无 HTTP 变化）

本切片只改变 `blood-recall.js` 对既有血液召回查询与确认接口响应的浏览器表达；method/path、鉴权、
请求/响应 schema、错误、幂等与审计语义均保持原状。召回 ID、原因和待确认机构数通过显式 DOM、
`textContent` 与 dataset 写入，确认动作仍提交原 POST、显示原 toast 并在清空后呈现空态。仓库测试不证明
真实血液系统、外部回执、托管响应头、渗透或现场验收完成。

## 31. 血液创新指挥中心可信渲染（无 HTTP 变化）

本切片只改变 `blood-innovation.js` 对既有创新中心、事件枢纽与数字孪生响应的浏览器表达；method/path、
鉴权、请求/响应 schema、错误、幂等与审计语义均保持原状。摘要、能力、库存、风险、预测、符合性、
死信与孪生字段通过显式 DOM、`textContent` 与 dataset 写入，死信重试和创新能力执行仍调用原接口。
仓库测试不证明真实血液系统、设备、跨模块消费方、外部回执、托管响应头、渗透或现场验收完成。

## 32. 体检工作台可信渲染闭环（无 HTTP 变化）

本切片把 `physical-examination.js` 原剩余 25 个 HTML sink 全部迁为显式 DOM、`textContent`、固定 class、
dataset 与受控 attribute，连同前一切片共关闭该资产 27 个 HTML sink；3 个动态样式 sink 迁为固定高度 class
和可见状态 class。method/path、鉴权、请求/响应 schema、错误、写动作、幂等与审计语义均保持原状。
同一恶意 API 响应已覆盖汇总、趋势、计划、质检、联调、专项分流、标准、报告列表和详情等原风险区域；
仓库测试不证明真实体检设备、外部回执、托管头、严格 CSP 强制、渗透或现场验收完成。

## 33. 金融 callback/finalize 写入约束（HTTP 兼容）

`POST /api/financial-gateways/callbacks/:type` 的 method、path 和公共响应不变；内部写意图新增不落库的目标账项 attestation，中央守卫拒绝伪造 `signatureVerified`、跨账项 event/nonce 重放及无新增 evidence 的 provider projection。dispatch/retry 成功 finalize 必须包含匹配 type/operation/status 的 provider receipt 与 dispatchedAt，失败 finalize 必须包含完整稳定失败证据。

## 34. PostgreSQL 受控切换评估（无 HTTP 变化）

本切片没有新增或改变任何 HTTP method/path、身份、角色、scope、错误、幂等或审计事件。
`npm run postgres:transition-readiness` 是仅供受控部署流程使用的 CLI；输入文件还必须绑定调用方提供的
64 位小写 SHA-256；缺输入、摘要不符、相对路径、symlink、超限、
非法 JSON、未知字段或无效七门状态均失败关闭且不回显路径、连接串、凭据或输入正文。CLI 通过不能写入
`/api/production-go-no-go/*`，也不能启用 PostgreSQL 主读/主写。

## 35. 预生产现场控制（无 HTTP 变化）

本切片不新增或改变 HTTP method/path、身份、角色、scope、错误、幂等或审计事件。
`platform:preproduction:*` 是部署侧只读 CLI：environment/joint-test/monitoring/rehearsal 使用
`--require-ready`，candidate 使用 `--require-go-candidate`；NO-GO 返回进程码 2，参数/文件/证据异常返回 1
且只输出稳定脱敏错误。candidate 会用部署环境 anchor 摘要发现文件漂移，但普通 CLI 不把同进程环境值视为
信任授权，仍保持 NO-GO/退出 2；五份报告必须由不同账号、key ID
与公钥材料签发、摘要绑定且签发年龄/生命周期不超过 48 小时的 Ed25519
信封；自报 ready 或坏签名均失败。五个入口不能写入 `/api/production-go-no-go/*`，不能执行切换、回滚或 worker。

## 36. 9+5 开发组织（无 HTTP 变化）

组织合同不新增或改变任何 HTTP method/path、路由顺序、认证、角色、scope、错误、幂等或审计语义。九个一级域继续以 `process-workstreams` 的路由 Owner 为权威，五个临床子域继续以 `clinical-subdomains` 的 API 前缀归属为权威；组织门禁不建立第三份 API 清单。

## 37. 首批生产范围（无 HTTP 变化）

冻结范围引用生产 API 目录中的 32 项：八应用声明的 28 项以及 `GET /api/live`、`GET /api/health`、`GET /api/metrics`、`GET /api/auth/context`。校验要求 method/path 均已存在且全部保持 `productionReady=false`；冻结建立时的 17 项 repository review 已由后续 Owner 行为合同关闭，当前 `apiReviewRequired=0`，范围状态仍为 `FROZEN-NO-GO`。该增量没有注册、修改或删除任何 HTTP 路由，也不改变认证、授权、幂等或响应协议。
首发范围 19 个 legacy 集合现以实际读写调用点登记唯一业务 owner、最小 readers 和分类，状态为
`owner-reviewed-legacy`。这只关闭 repository owner review，不新增或改变任何 HTTP method/path、请求、
响应、鉴权、审计或副作用；显式 `legacy-owner-review-write-policy.v1` 仍拒绝生产写入和晋升，旧
JSON/SQLite/state API 不能据 owner 登记自动成为生产写接口。

## 38. 血液 HTTP 实现归域（协议不变）

全部既有 `/api/blood-system` method/path 已从两个混合 route segment 的业务分支迁入 `src/clinical-specialties/blood/http-handler.js`。`clinical-specialties-06` 与 `clinical-specialties-10` 仍在原 manifest 插槽按原顺序调用血液 handler 后再处理影像或体检，因此未新增、删除或重排公开 API；认证角色、body 读取时机、幂等键、状态码、响应和持久化条件保持原行为。

跨域投影在兼容字段基础上新增 `projectionId`、`status`、`sourceSubdomain` 和 `subjectRef`，使 `blood-emergency-coordination.v1`、`blood-quality-signal.v1`、`clinical-quality-observation.v1` 的必需字段可机器验证。该变化为加法兼容，不授权 consumer 反向写血液数据。
# 2026-09-23 增量

隔离单批次 relay 不新增或修改 HTTP API，也不挂载业务请求路径。
