# 工程治理路线图

## OPS-060 无 Git 发布报告证据装配

工作起点为 57210a5c 的本地叠加分支。T00 负责集成与发布报告验证，依据既有首发范围冻结 Accepted 决定，将部署报告读路径改为消费构建清单。

对清单字节做独立 SHA-256 校验，并核对 releaseId、artifactDigest、冻结范围和当前部署文件。缺失、篡改或错绑时返回结构化阻断。现有报告汇总正常返回，其部署证据检查失败，生产继续 NO-GO。

从仓库回归构建期原行为，在不含 Git 的合成运行环境核验 HTTP 授权、证据缺失和有效证据两条路径。回滚与受保护集成范围见生命周期台账。

## 2026-10-30 TEST040/041台账收口与下一独立候选

批准范围仅 `ROADMAP.md` 与 `config/lifecycle-governance.json`，来源 `USER-TEST040-TEST041-CLOSEOUT-NEXT-INDEPENDENT-PLAN-2026-10-30`。T00协调者单写，两个分析角色只读梳理，独审只读。新树 `process/t00-test040-test041-closeout-next-plan-20261030` 由 process:plan/create 从fresh origin/main@8537a15c259f42b34f60541fa8dec5b2495b4002建立；旧40a、ce冻结树与封存不改。当前实际本地.codex/config.toml不存在，角色按显式配置，不宣称继承或切换。

冻结ce61622a9ccfc4144f74e82e42dece775f9cb3f4经PR379保护squash集成main8537a15c259f42b34f60541fa8dec5b2495b4002，同tree dd5bbeb646eb5eec75353266e321336a96ebd742、唯一parent CAF。新组合本地18项从头串行复验全部成功、零重试，full4151=4106pass+45环境skip；unit3720pass/45skip、integration386pass/0skip、smoke6pass。PR40987732797/main40989842447均attempt1九项success，两轮各自真实PG合同1+primary-live44零skip，Chromium60/13/3共76pass；Pages40989842425精确main/attempt1成功，仅静态预览。源/合并前/最终证据均独审，保护未降、无CIrerun。发布最终SHA256=4744daa53faacd714a890592d0d5f04befb7141e9c88f6289dd144700f3cd175，78本轮/149复验/12准备及旧失败中断链保留。

仅按新组合与真实集成证据关闭TEST040原数字保护和TEST041五条测试侧补救交付；不将40a旧15门禁及两次full失败、ce旧full/API EADDRINUSE失败、91/2窄失败或诊断中断倒填为通过。历史根因未定，原risk保持open。45skip不是通过，独立PG/浏览器仅CI环境证据，不作专业或现场验收，轮次和重叠套件不累加。

仅将TEST040/041限定任务记已关闭/已集成，追加两条新EVD和真实PR/CI引用，原需求、范围、测试、窄测/机制/受阻EVD及risk open均保留。原待实测/不假关闭/未推合等条款是当时阶段历史，当前以后续本节与真实发布证据为准。TEST040原40a门禁仍受阻，成功属于后续ce组合，不回填旧尝试。OPS040、SEC016、OPS059整条及专业DAG、三父Proposed、黄金场景、NO-GO不变。WIP仅TEST041释放，由3降2/5，不为凑推荐值启动工作。

发布封存路径 `.codex-platform-evidence/test040-test041-publication-20261030/delivery-publication-final.json`；复验封存 `.codex-platform-evidence/test-stability-serial-recheck-20261029/recheck-final.json` SHA256=8837319fe46db0028224a25e0db094c36141a6880d9b906f99214118b6fd1783。本轮先重核完整78/149/12及历史失败中断链；这些旧结果不替本次两文件新树验证。

本轮两文件自身须窄治理检查、源独审、冻结commit/tree、18项串行门禁和最终证据独审，未执行前不预填通过。失败即停、保留全部原件和真实中断/未知退出，不自动重试或重用旧门禁；冻结后改动重审重冻重验。推送合并、新片实施、前端/业务运行时、OPS059及生产仍另批，专业签署由用户协调。仅补三个已有Accepted ADR机器追踪，复核日期按原日期六个月设置为T00提醒，不代表新批准、有效期延长或专业签署。

18项顺序：governance:lifecycle → repository:governance:verify → documentation-facts:verify → process:verify → routes:check → routes:test → architecture:test → process:test → platform:iterations:test → build → lint → typecheck → test:unit → test:integration → test:smoke → test:all → security:browser:verify → static:test。回滚本轮仅撤两文件增量，不撤已集成TEST040/041、不删除历史或风险。

## SEC019-PENDING-PLAN-20261030

**状态：高风险候选，待批准/未建设，approval.pending，testIds/evidenceIds空，不占WIP。** 本轮仅规划，未来前端源码实施仍另批；不创建候选域树。

目标：修复治理驾驶舱顶层摘要的五处字符串到HTML渲染边界，采用既有DOM/textContent/replaceChildren与Safe URL端口，保留交互与统计。静态源码显示渲染问题，尚未实测恶意脚本，不把发现描述为已验证XSS。采用Accepted浏览器安全分批迁移、Safe URL与Playwright隔离ADR；不新建架构/存储/协议，不提高CSP enforcement。

准确五函数：`renderApplications`、`renderTemplates`、`renderRisks`、`renderActions`、`renderFilterOptions`；数据仅顶层 `summary.applications/risks/openActions`。筛选器先执行且复用应用id/name，是本片必要第五入口。`riskDrilldowns`、`jurisdictionScope`、`actionClosureTrend` 三派生子树及其他遗留sink继续开放，不能宣称整summary或同源业务字段全链可信。

未来准确17文件（不构成本轮写权）：

1. `health-dashboard.js`
2. `test/e2e/health-dashboard-summary-trusted-rendering.spec.js`
3. `browser-security-policy.json`
4. `test/browser-security-policy.test.js`
5. `test/playwright-e2e-isolation.test.js`
6. `ROADMAP.md`
7. `config/lifecycle-governance.json`
8. `ENGINEERING_GOVERNANCE.md`
9. `CURRENT_ARCHITECTURE.md`
10. `MODULE_MAP.md`
11. `DATA_MODEL.md`
12. `API_MAP.md`
13. `DEPENDENCY_MAP.md`
14. `TECH_DEBT.md`
15. `ARCHITECTURE.md`
16. `docs/adr/README.md`
17. `docs/adr/2026-08-23-playwright-e2e-isolation-and-browser-policy.md`

单写交接：T02只写列表前两文件；冻结领域差异及专项实证后由T00接收，T00顺序单写其余15文件清单/断言/当前事实/治理，禁止交叉并写同文件。OPS031历史范围已释放，TEST040/041此轮仅本地收口；须本轮metadata真实集成main、未来高风险PLAN另获批准，再核fresh main/WIP与Accepted范围并按实际批准日建T02树。

测试计划固定新增3个Playwright顶层用例/3组（场景矩阵含五容器，不将循环或断言数冒充独立测试数）：

1. A: malicious top-level application id/name/template fields, risk text and action text enter the actual authenticated synthetic summary response and complete page lifecycle; verify inert visible text, no injected elements/event behavior/pageerror in all five containers; keep action.applicationId exactly matching an application so filtering cannot hide the target
2. B: legitimate application/action links retain the existing HealthBrowserSafeUrl binding and navigation; javascript/data/unapproved cross-origin entries have no navigable href; retain positional mapping and one binding per intended link
3. C: empty arrays, default filter, counts/order/status and repeated filter/reset rendering within the same summary; preserve the existing ready flag behavior without adding unsupported hot-summary refresh semantics

通过commission合成登录和真实 `/api/health-dashboard/summary` 响应schema，route.fetch后仅克隆修改顶层三数组并fulfill；不直调目标函数、不跳过过滤初始化。恶意action与application的ID必须精确对应，避免测试因筛选隐藏攻击行。Safe URL端口、权限/接口、计数/状态/顺序与既有ready语义保持。

未来先基线、新测试真实RED，再五函数最小DOM修正/GREEN；截断/既有安全断言原来已正确时不伪造RED。完成专项、既有静态摘要、安全清单及硬断言、隔离分区/文档事实、完整三套E2E、源独审、冻结及18串行门禁/最终独审。新增用例需同步九文档当前数量与两项锁定断言，当前实际数量不改写。计划e2eFacts为 `{root:63,resident:13,pwa:3,total:79,specFiles:25}`，基线 `{root:60,resident:13,pwa:3,total:76,specFiles:24}`，以实施当日实际 `--list` 核准，非本轮实测结果。

风险清单仅预期净减五个HTML occurrence：本资产51→46，全DOM HTML783→778、P0789→784、总831→826、dom-inner-html781→776；必须由实际scanner确认。重算本资产HTML fingerprint及sourceRevision，P1style3、其fingerprint与其他资产/类型不变，禁止删除置换别处换绿。文档当前事实从权威派生，旧陈旧全局test/spec数字不能盲加一；历史状态段继续保存。

回滚：Before integration, reverse only this candidate's complete seventeen-file delta; after future publication prepare a reviewed revert PR under applicable authorization. Restore DOM code, matching previous verified risk fingerprint/counts and associated current E2E facts together, retain tests/evidence history and fail-closed policy; no database/schema rollback

完成只证明获批五点净减、行为保真及该切片验证集成；不关闭SEC004整体债务、三派生子树、专业/托管/现场或生产风险。需第18文件/第六渲染点、API/授权/schema/共享端口/CSP/CI变化时留证停止扩围另批。OBS01–08与GS03 S01–S09不消费或互认，OPS040/SEC016/OPS059及六域NO-GO保持，专业用户协调。

以下为既往实施与候选阶段历史，保留原文；当前TEST040/041收口状态以上方真实集成证据为准。


## TEST041-IMPLEMENTATION-20261028

最新修订事实：前版review-fix-narrow真实93项91pass/2fail/零skip：原SLA connect EADDRINUSE49163、新origin立即rebind listen EACCES49195，原件SHA=d88de385140b65cb88baa5cc410fb68e35c29e7611fd62777323343fd6e89f5c保留。后续TCP快照只是稍后观察，不能倒推历史端口占用、耗尽或代理根因；未改LanternSvc/系统/无关进程，原SLA EADDRINUSE仍未确定原因。 新增回归已据单次受控证据去掉关闭后立即重绑端口的OS假定，改为同一listener保持open，仅退休idle连接；旧fetch第二POST复用已退休socket而ECONNRESET，新独立连接7请求7连接成功，固定1组/模式零重放，不认定历史根因。修订回归真实RED5项3pass/2fail（旧两业务及截断拒绝保持pass），恢复当前独立连接后两文件25pass/零skip；原18+2业务test body及TEST040保护不改。修订后联合93、源独审、冻结与新全18门禁必须另行实际执行，不能复用此前93、旧15或单独诊断。 专业签署由用户协调，推合/OPS059/生产仍另批，任务不关闭，风险不销项。下方初次修复和登记阶段保留历史。

初次修复阶段窄证据（历史记录）：原样20pass/零skip；新增RED25项21pass/4fail，旧20及既有截断拒绝保持GREEN；修复后GREEN25和联合93pass/零skip。原18+2业务test body保留，新增5顶层；GS03原期限内等待零长度未发布状态但不接受为phase，错误非空/持续空/child退出有效拒绝；HTTP独立连接、完整JSON、失败不重放和清理错误保留。两种受控机制已独审，不倒填历史根因。当前TEST041验证中/已实现，EVD-TEST041-MECHANISM-RED-GREEN已登记，TEST040已阻塞，WIP3/5；源独审、准确冻结、全部18串行和最终审查仍待实测。TEST041准确四文件已获批，GS03只在原15s父期限内把零长度视为未发布，完整非空phase严格匹配、错phase/持续空/child退出均拒绝，child20s/helpers/真实事务不改；referral仅本文件request采用内置http.request agent:false，完整有效JSON才resolve，请求/响应错误与截断均拒绝且零重放，fixture close保留清理错误。原18+2业务test body逐字节保留，新增2+3顶层。受控phase窗口探针及固定8/8裸fetch ECONNRESET对照独立连接8/8成功只证明受控机制，不认定两次历史根因。原样20pass；RED25中21pass/4fail（旧20通过、原已拒绝截断不造RED）；GREEN25及联合93pass/零skip。baselineLogSHA=995e2899087e2e35943ea78e712f0c319a9a503e64894b26f6399b4d6abc1033；redLogSHA=cee063947d76e49fa638abdf77352cb4bae142a24068bd4f5cadff41ca8c6f88；greenLogSHA=88959d4490cf731e14983c00e156d6a919179475883a3772900b3a22d899f990；combinedLogSHA=410f30d7efb973caf79008763b6df202138dc5e7fe4343892b86d0eeff3a677a。V1外置探针缺assert的脚本失败及修正V2保留，不冒充产品门禁失败；旧双full失败封存不改，新的18门禁/独审/CI/集成未预填，推合/OPS059/生产另批。

批准来源：USER-TEST041-FOUR-FILE-STABILITY-IMPLEMENTATION-2026-10-28。依据可区分正确与错误行为的受控机制证据，只修测试侧协议/生命周期缺口，保留原并发、授权、数据隔离、私有回执不泄露及恰一次写入断言。

TEST-040冻结40a及其双失败和诊断证据是本补救的输入；TEST040不必先关闭，TEST041也不得宣称其原门禁已通过。新树如实将TEST040任务置已阻塞/能力保持已实现，保留原scope/test/evidence/历史；TEST041前置为已关闭TEST039与TEST027，不改校验器也不制造依赖完成。

新slice相对40a仅四文件；组合相对fresh main CAF共有五文件，含不再修改的TEST040文档保护。旧40a树及封存保持不动，不擅自发布失败分支。

原冻结40a限定源实现已完成，旧35完整前缀与新增1顶层/3场景保留，但完整18门禁未完成：原15成功，full首次batch5 GS03空phase失败，唯一受控full重试batch12 referral确认POST ECONNRESET失败，17/18未执行；两文件独立18/2通过不计门禁，根因未确定。受阻证据独审封存SHA256=e2854e2815d37f0958c10c24ba666e7e673f4b9e6cc25353d056720e53b68371。仅新树将TEST040置已阻塞/已实现交出共享治理写范围，由新获批TEST041补救；不假关闭、不发布旧失败分支、不改变专业/生产准入。

准确新slice四文件：test/gs03-storage-transaction-experiment.test.js、test/referral-release-data-scope.test.js、config/lifecycle-governance.json、ROADMAP.md。协调者单写，两条只读辅助机制分析，独审只读；此树无本地.codex/config.toml，模型按实际显式角色运行，不宣称继承。

先核fresh main CAF、主线CI/Pages成功、openPR0及严格保护；在40a上经process工具建独立T00树，明确新四文件和相对main五文件的组合边界；新树将TEST040如实登记已阻塞/已实现以交出共享治理单写，不假关闭它或专业缺口。

先执行两个原样完整文件基线，保留全部18个GS03和2个referral顶层及所有原业务断言。另在新外置目录保留受控机制探针、实际输出、失败收据和环境摘要；单独绿色不认定历史根因，不预填未来测试结果。

GS03：只在该测试文件内提取父端marker观察逻辑，用真实空marker分步发布及确定性调度证明存在先创建后填内容的状态。新增正反回归先真实RED再据证据最小修正：空marker绝不能视为成功或无条件吞掉，只能在原deadline内作为未发布状态等待；完整phase必须严格相等，错误非空phase立即拒绝，子进程退出和持久空marker必须失败。保留15s父/20s子时限，不改child/helper或真实事务排序。若该区分不能通过回归成立，停止此修复。

Referral：用合成回环服务的连接/请求/关闭轨迹及固定有界对照实验核查裸fetch与fixture生命周期；不把ECONNRESET或单独2pass当成pooling根因。只有机制证据支持时才在该测试文件内改fixture传输；若证据不足保持原传输，只增加有界诊断/相应有效回归并保留未决。禁止业务请求自动重试、延长超时、忽略reset、接受丢响应或弱化原数据及单写断言。

新增测试须走原真实unit/integration/full发现入口，不改工具、运行器、业务运行时、CI、依赖、schema、API或child helpers。TEST040原36顶层及旧35字节前缀完整保留；仅治理真实结果取得后登记对应testId/evidence并转验证中/已实现，RISK保持open。

源独审后冻结准确commit/tree及执行器，全部18项门禁从新组合重新串行执行，不复用原15项或两次单文件诊断作为新门禁通过；失败立即停并保存原件，有新机制证据才按获批四文件修正/重审/重冻/重新验证，不运行直到绿的自动循环。

最终独审同时复核边界、源/助手/日志摘要、真实计数、环境跳过与历史失败；不能因一次组合绿色声称原失败根因已确定或测试完全稳定。专业签署由用户协调；push/merge/OPS059/production仍另批。

回滚：只撤新四文件增量，保留40a原三文件实现与全部失败/诊断/审查原件；不修改数据库、schema或生产配置。

登记阶段历史：当时为实施中/未建设、TEST041 testIds/evidenceIds空，尚未执行基线/RED/GREEN；该句仅记录登记时点，当前已验证的窄测和验证中/已实现状态以上方真实窄证据及机器总账为准。WIP3/5为OPS040、SEC016、TEST041；18门禁/最终独审/CI/集成尚待执行，旧TEST040源和所有封存保持不动。

## TEST040-IMPLEMENTATION-20261028

真实窄证据：原样基线35通过/零跳过，新增专项36和联合68通过/零跳过；三条TEST040_RESULT的reportOk均false、唯一dataModel:e2eFacts均[false]，三例同span逆恢复完整state深等。旧35完整字节及CRLF保留，工具及DATA_MODEL.md只读；仅补既有拒绝逻辑保护、不制造RED。已据外置narrow-verified.json登记 TEST-DOC-DATA-MODEL-E2E-COUNT-PROTECTION / EVD-TEST040-NARROW，当前验证中/已实现、WIP3/5；源独审/冻结18串行门禁/最终独审与本片新推合仍须另按实测及授权推进。baselineSha256=6170c3d2917e04565616d7e4360cccaa1dc6455d6849d8ec857b8a1d12bb96e8；singleSha256=2f402382b2eba8ebd970ec906d1fb5505f4423174c2ef16524fefef581f73649；combinedSha256=77162c328706f78194f07023bd97c6c1f4172bce1b42783c7330dd3e7818a24d。下方开发登记文字保留历史。

用户2026-10-28已按USER-TEST040-THREE-FILE-IMPLEMENTATION-2026-10-28批准TEST040准确三文件本地实施与测试，取代候选阶段待批准文字的当前实施权限，旧候选条款保留过程历史；仅1新增顶层/1组3独立数字漂移，T00协调者单写，旧35完整字节及CRLF保留，工具与DATA_MODEL.md只读，独审后冻结18串行门禁。本轮新冻结推送合并、OPS059正式实施与生产另批，专业签署由用户协调。

先核mainCAF及PR378已集成候选、主线九CI成功、openPR0与保护；经process:plan/create建立process/t00-documentation-data-model-e2e-tests-20261028。本树实际.codex/config.toml另核，不宣称继承或切换模型；旧冻结树及封存证据不动。专业OBS01–OBS08及GS03 S01–S09、OPS040/SEC016/GOV045/OPS059、三父Proposed与六域NO-GO保持。

唯一目标dataModel:e2eFacts。全文精确起锚为“Playwright E2E 只在操作系统临时目录复制开发种子，根 ”，止锚为“Cache Storage 不是业务事实源或迁移证据。”；各唯一有序，界内完整在线声明、PWA/总数声明与场景短语均唯一。resident/PWA/total分别只改一个原数字span为减一，预期由原state.e2eFacts派生；每例独立clone、report和唯一目标先真后假，同span逆恢复完整state深等，收齐三条TEST040_RESULT后统一断言。不制造RED，不要求只失败一个check，不声称MC/DC或全工具/浏览器现场覆盖。

当前只登记approved/实施中/未建设，testIds/evidenceIds仍空，WIP2增3/5；先实际旧35原样基线，新增1顶层后专项36与联合窄测，数量为计划、未预填成功。真实结果与摘要齐备后才登记测试和EVD并转验证中/已实现，源独审/冻结/18门禁/最终独审后外置封存。

准确范围仅test/documentation-fact-drift.test.js、config/lifecycle-governance.json、ROADMAP.md。定位不唯一、机器事实不合法、工具漏检/异常、需第四文件/helper/fixture/子测试、机器权威或专业架构决定时留证停止扩围另批。回滚仅撤新增一个顶层及对应治理/路线图增量，保留旧35、TEST039guard与全部历史证据，无数据/schema/业务运行回退。下方收口及候选章节保持历史。

## 2026-10-28 TEST039台账收口与TEST040候选登记

用户2026-10-28已按USER-TEST039-CLOSEOUT-TEST040-CANDIDATE-2026-10-28明确批准本两文件收口及候选登记；本轮从fresh origin/main@e4d3b8b9经process:plan/create建立process/t00-test039-closeout-test040-plan-20261028，T00单写。准确范围仅ROADMAP.md与config/lifecycle-governance.json，T00协调者单写，独审只读。TEST040三文件实施、新收口冻结推送合并、业务runtime、OPS059正式实施及生产仍另批。

冻结881f1fdc17c59d74a484c2b0c4cd0c824a94ae71经PR377按保护规则squash合入e4d3b8b9d38b67bc37060d22ff6b697650706b20，同tree80e3096dff1e34dc57572e3bb39714007c073165、唯一parentc655cc31e55fe387bd9eecc0cb311ad49a94f76b。源独审、精确冻结、受控恢复的18逻辑本地串行门禁与最终证据独审已完成；PR40480790940/main40482683033各attempt1九成功，每轮unit3714pass/45环境skip、integration386pass/0skip、独立PG45pass/0skip、Chromium76(60/13/3)、auditpassed。Pages40482683122精确main唯一push/attempt1成功仅静态预览。保护/rulesets保持，交付时开放PR0，单push及单MCP create/expected-head squash，无force/bypass或CIrerun。最终发布SHA256=9d8ffdbcef18e39b45f5951fc5c46ace5e478acb3cdaeec7bf365f245fd7784e。仅闭合限定TEST039，不替本轮metadata、新候选、专业或生产验收。

原本地integration首次44项1pass/43fail，根因未确定；原API文件诊断44pass不计门禁，受控完整重试386pass后完成余项，逻辑18项为13原成功+5恢复，非首次18全绿。 原完整gate环境摘要未捕获，不能声称跨尝试环境相同；CIM观察不构成OS全局锁。 45项PostgreSQL环境跳过仍是跳过，独立PG45和Chromium76只证明各自CI环境；套件与轮次不得累加成独立覆盖。 仅关闭TEST039四文件两个结束标题缺失场景交付，不扩大到重复结束标题、全结构、全地图、MC/DC或真实现场。

仅将TEST039限定交付记已关闭/已集成并追加EVD-PR377-INTEGRATION及真实PR/CI引用，原验收/批准轨迹和风险open保留。TEST040待批准/未建设、approval.pending、testIds/evidenceIds空，不占WIP；WIP3降2/5。MAP-MODULE仅追加TEST040，不删除旧gap；其他task、risk、专业DAG、GS03 S01–S09、OBS01–OBS08及六域NO-GO保持。专业签署由用户协调。

本收口自身不得复用PR377结果代验证。新独立树已从最新fetched origin/main经process:plan/create建立，旧881冻结树及封存证据不动；实际窄验证、源独审无P0–P2、精确冻结、18项严格串行及最终证据独审。冻结后改动重审重冻重验，证据仅写新外置目录；回滚只撤本两文件增量，保留TEST039四文件实现与全部历史记录。

18项顺序：npm run governance:lifecycle → npm run repository:governance:verify → npm run documentation-facts:verify → npm run process:verify → npm run routes:check → npm run routes:test → npm run architecture:test → npm run process:test → npm run platform:iterations:test → npm run build → npm run lint → npm run typecheck → npm run test:unit → npm run test:integration → npm run test:smoke → npm run test:all → npm run security:browser:verify → npm run static:test。不预填新门禁或TEST040结果。

## TEST040-PENDING-PLAN-20261028

本轮仅登记待审候选；未来准确三文件为test/documentation-fact-drift.test.js、config/lifecycle-governance.json、ROADMAP.md。TEST040实施另批；不修改工具、DATA_MODEL.md或其它地图/机器权威、运行器、业务运行时、CI/预算/依赖/API/schema。

未来仅1新增顶层/1组3独立单因素场景，保护documents.dataModel的resident/PWA/total原数字各减一，唯一目标dataModel:e2eFacts。旧35顶层逐字节含CRLF保留；旧root已覆盖，不重复计新缺口。不新增helper、fixture、test子测试或模块替换。

预期来自repositoryState.e2eFacts，root/resident/pwa/total均安全正整数，后三者大于1，total=root+resident+pwa；不从报告导出预期。每例独立合法clone，基线report.ok=true及唯一目标[true]。

全文起锚Playwright E2E 只在操作系统临时目录复制开发种子，根 与止锚Cache Storage 不是业务事实源或迁移证据。各恰一次、有序且只涵盖两个E2E段落。界内完整在线计数声明、完整PWA/总数声明及场景短语各恰一次，数字span非空，精确前缀定位后只改该span并保持前后字节。

漂移后收集reportOk及唯一目标[false]，允许其它检查同时失败但不得代替精确目标拒绝；仅逆改同span后完整state深等，三例均完成复原与TEST040_RESULT诊断后统一断言。既有工具已有拒绝逻辑，预期直接GREEN，不制造RED、不声称MC/DC/内部条件/全工具/全地图或真实浏览器现场覆盖。

获批后先实际原样基线35，再新增后专项36和联合窄测，数量只为计划而非已执行。未有真实结果时testIds/evidenceIds空；仅实测日志摘要齐备后登记、源独审、准确冻结、18串行门禁及最终证据独审。定位不唯一、漏检/异常、第四文件或专业/架构决定时保留复现停止扩围另批。

先关闭TEST039限定交付并完成新metadata自身门禁；未来实施还须确认届时最新fetched main已经实际集成本次metadata，不以本地门禁代替主线集成，再经process:plan/create建独立T00树，T00协调者为三源唯一写者，辅助仅给外置草稿、独审只读。新冻结推送合并、OPS059正式实施及生产另批；专业签署由用户协调。

未来TEST040分支及工作树日期按实际批准实施日重新核定，不宣称TEST040已创建、已批准或已测试。本轮仅获准登记准确范围/测试/回滚候选，不授予其实施写权。下方原实施与候选章节保留过程历史。

## TEST039-IMPLEMENTATION-20261027

实际窄证据已取得：旧基线34通过/零跳过；旧工具RED35项旧34通过，仅新增顶层按两例误接受结果失败；最小一行guard后GREEN35、三专项联合67均通过/零跳过。两例均只删内存唯一end标题span，基线report与唯一目标true，修后报告与对应唯一目标false，逆恢复完整state深等；10个显式end和1个无end调用保持。已据外置narrow-verified.json登记 TEST-DOC-SECTION-END-BOUNDARY-PROTECTION / EVD-TEST039-RED-GREEN-NARROW，TEST039现验证中/已实现、WIP3/5。仅为本地窄证据；源独审、冻结、18串行门禁和最终独审仍须实际执行，新冻结未推送/未集成。redLogSha256=c36066ed5d392f4e469ccf12d354455683de4ead7f6681e507c4da7171ea3bee；greenLogSha256=35e5c2c184507af057889e2bd096088d0ed07dde863854994a0b6ef0af722840；combinedLogSha256=77213f528c0f65c317e21bb8b894c81da906e5c7f9f6e27b0140fa1f5b3f5413。下方开发登记阶段文字作为过程历史保留。

用户以 USER-APPROVED-TEST039-FOUR-FILE-IMPLEMENTATION-2026-10-27 明确批准TEST039四文件本地实施与测试，取代下方候选PLAN的当前实施权限；旧候选文字保留历史。准确源范围仅 scripts/documentation-fact-drift.js、test/documentation-fact-drift.test.js、config/lifecycle-governance.json、ROADMAP.md；T00协调者为源唯一写者，两个开发agent只给外置草稿，独审只读。

仅在uniqueSection显式nextHeading且start后查无end时返回既有无效形状，新增1顶层/1组2独立场景；旧34顶层逐字节含原换行保留，API_MAP.md和DATA_MODEL.md只读。无end末节、start数量语义、10个显式及1个无end调用、公开检查ID/JSON/CLI/退出契约保持，不扩大重复end唯一性。

开发登记为approved/实施中/未建设，testIds/evidenceIds仍空，WIP2升3/5。先实际旧基线、新测试在旧工具真实RED且两例均收集目标误接受，再最小guard/GREEN、同span逆恢复完整state深等及窄测；实际结果和摘要取得后才登记，源独审、冻结、18串行门禁和最终证据独审按实测另记。

专业签署由用户协调，原专业DAG、三父Proposed、六域NO-GO和历史证据保持；第五文件、新helper/fixture/子测试、地图正文/权威或专业架构决定需保存复现并停止扩围另批。TEST039新冻结推送合并、业务运行时、OPS059正式实施及生产上线仍另批；回滚仅撤最小guard、新顶层及对应治理/路线图增量，无数据/schema/业务回退。

## 2026-10-27 TEST038台账收口与TEST039候选登记

本轮依据用户真实批准引用 USER-TEST038-CLOSEOUT-TEST039-CANDIDATE-2026-10-27，仅修改ROADMAP.md与config/lifecycle-governance.json两文件：收口TEST038限定交付，登记TEST039待批准候选。TEST039四文件实施仍另批。

TEST038冻结6458043d经PR375保护squash合入d6566874，同treeb6750396。18本地串行门禁、PR40300205147/main40301931090各attempt1九成功及精确Pages40301931039静态成功均已独审。最终证据553f8593f179f8072bf9e43ff34df547441d44c7cc685aad929819d01370a031，352/168/121绑定只读核验通过。仅台账关闭限定TEST038，原风险/覆盖局限/全部旧测试与历史记录保留，WIP3降2/5。

## TEST039-PENDING-PLAN-20261027

既有检查器纯内存诊断显示，API_MAP第37节所配置的第38节结束标题、DATA_MODEL SQLite节所配置的关系主链标题各删除一次后，报告及对应唯一目标仍为true。诊断只属规划缺陷证据，不是新增测试或真实RED/GREEN。

未来四文件仅scripts/documentation-fact-drift.js、test/documentation-fact-drift.test.js、config/lifecycle-governance.json、ROADMAP.md，1组2独立场景/1新增顶层，旧34保留。仅显式nextHeading找不到start后end时失败关闭；10个显式结束标题调用和1个无结束标题调用均须兼容；无指定end末节及start数量语义、公共检查ID/JSON/CLI不变，不扩大重复end唯一性。两被测地图只读；获批后先实际基线与RED，再最小修复GREEN，单span变异/逆恢复完整state深等，登记实际证据后源独审、冻结与18串行门禁、最终独审。

T00协调者是源唯一写者，两个开发agent只给外置草稿，独审只读；新metadata工作树由latest fetched main经process:plan/create创建，旧645冻结树及封存证据不动。metadata窄验证复用现有三专项和process/documentation-facts，冻结后18项严格串行：npm run governance:lifecycle → npm run repository:governance:verify → npm run documentation-facts:verify → npm run process:verify → npm run routes:check → npm run routes:test → npm run architecture:test → npm run process:test → npm run platform:iterations:test → npm run build → npm run lint → npm run typecheck → npm run test:unit → npm run test:integration → npm run test:smoke → npm run test:all → npm run security:browser:verify → npm run static:test；不预填本轮门禁或TEST039结果。需第五文件、新helper、地图正文/权威或专业决定即停止扩围另批。

本轮回滚仅撤两文件收口/候选增量；未来四文件回滚只撤最小guard、新顶层及对应治理增量，无数据/schema/业务运行回退。TEST039实施、新冻结推送合并、业务runtime、OPS059正式实施及生产均另批；专业签署由用户协调，全部专业DAG与六域NO-GO保持。

## TEST038-IMPLEMENTATION-20261026

实际窄测与登记：原样基线33通过/零跳过，新增后专项34及联合66均通过/零跳过。三条TEST038_RESULT分别为resident-minus-one、pwa-minus-one、total-minus-one，报告及唯一目标均false，各自复原深等断言通过；仅补已有拒绝逻辑的测试保护，不制造RED。真实专项日志SHA-256 `e3c31393ae5d91a5b23bdd3201ef4ef2b316f9e19f52f50c9e7b8ac35362e470`，联合日志SHA-256 `cb8ec63a0dc9d5e534b11bd401302b8ac21a1da268daaa599b090cbc04409217`；结果先执行后登记TEST-DOC-CURRENT-E2E-PARTITION-COUNT-PROTECTION/EVD-TEST038-NARROW，TASK038现验证中/已实现，WIP3/5。上述只记录窄证据，冻结后18门禁与最终独审自身另验；新冻结未推送/未集成。

用户2026-10-26明确批准TEST038原三文件测试切片实施，取代下方旧待审PLAN的当前权限，历史文字保留。准确源范围仅 `test/documentation-fact-drift.test.js`、`config/lifecycle-governance.json`、本路线图；T00协调者为三文件唯一写者，开发agent仅提供外置草稿，独审只读。仅1组3单因素/1新增顶层，旧33及TEST037四场景源逐字节含CRLF保留；工具、CURRENT_ARCHITECTURE.md及其它地图/ADR/权威、运行器、业务运行时、CI/预算/依赖或API/schema均不改。专业签署由用户协调，TEST038新冻结推合、业务运行时/OPS059正式实施及生产上线另批。

前轮[PR374](https://github.com/xujiann/chronic-care-platform/pull/374)已将冻结 `8e1783676f892320254ee2556adefca648211249` 保护MCP squash集成为 `ccae2e1667853827449d44aa1d0f01efb0113edf`，同tree `5da63cca814c7f3f55c7d960e1b2987d90bcd1c2`、唯一parent `dac26b5086a4b7fc9cf43b5e33d4abf7693ae097`。PR CI40280367949/main40282298745各attempt1九成功，每轮unit3712通过/45环境跳过、integration386零跳过、独立PG45零跳过、Chromium76（60/13/3）、auditpassed；套件/轮次不相加。连接器恢复后create/merge各单次MCP，均有已审begin写前校验、wx intent、精确参数和完整rawresult链，push一次，无CLI POST/PUT/force/bypass。PR/main watch分别3/5次同run网络观察，首轮fresh EOF原件保留，未rerun CI或重复写入；保护/rulesets不变、开放PR0。Pages40282298701精确SHA唯一push/attempt1成功，仅既有静态预览。

最终发布摘要 `.codex-platform-evidence/test037-closeout-next-test-plan-20261026/publication-20261026/delivery-publication-final.json`，SHA-256 `9fe8842ed60b4a51e9b5de8b3790c680951a11fcaddbb18e91f5e73ea1bdd719`。本轮重核323发布/170预合并/107本地绑定并实际完整只读复验；旧local的TEST038 pending是冻结时历史，不反写，用户新批准仅在本实施树登记。源自最新fetched origin/main@ccae2e16，经process:plan/create建立 `process/t00-documentation-current-e2e-partition-tests-20261026`；建树前核main、PR、保护/rulesets及精确主线九CI，旧冻结树、脏主目录与历史证据不动。治理/六图/相关ADR保持原基线；本树实际配置另核，不宣称继承或切换模型。

实际原样基线33项通过、零跳过后，仅追加一个TEST038顶层。每例取机器state.e2eFacts中的resident/pwa/total安全正整数，独立合法clone，报告及唯一currentArchitecture:e2eFacts目标先true；唯一有序双锚“TEST-005 将浏览器 E2E 精确分为根”至“标准在线 context 仍保持阻止 Service Worker。”内定位唯一完整三套声明及短语。分别只将居民、PWA、总数数字span减一（当前13→12、3→2、76→75），报告及唯一目标后false；只逆改同span后完整state深等。三例完整恢复、收集实际TEST038_RESULT后统一断言，预期来自机器state而非报告；既有工具已含拒绝逻辑，不制造RED，不以无关失败代目标，不称MC/DC/内部条件/全工具全地图或真实浏览器/现场覆盖。

开发阶段只将REQ/RISK/TASK038登记为已批准/实施中、能力未建设，testIds/evidenceIds仍空，WIP2增3/5。先实际窄测34/联合66及三例诊断，再据真实日志SHA-256补登记TEST-DOC-CURRENT-E2E-PARTITION-COUNT-PROTECTION/EVD-TEST038-NARROW，转验证中/已实现；不预填未来门禁或CI结果。TEST037关闭记录、原风险/验收、专业DAG、黄金场景、三父Proposed、OPS040/SEC016/GOV045/OPS059与六域NO-GO不变。

源独审无P0–P2后冻结精确commit/tree、三源及五外置helpers摘要；18项严格串行：governance:lifecycle → repository:governance:verify → documentation-facts:verify → process:verify → routes:check → routes:test → architecture:test → process:test → platform:iterations:test → build → lint → typecheck → test:unit → test:integration → test:smoke → test:all → security:browser:verify → static:test。真实起止/退出/日志摘要/跳过外置 `.codex-platform-evidence/documentation-current-e2e-partition-tests-20261026/`，最终证据再独审；冻结后变更重审重冻重验。定位不唯一、工具漏检/异常或需第四文件/helper/权威/契约/专业架构决定时，保留复现停止扩围并另批，不改工具修绿。回滚仅撤新增一顶层及对应治理/路线图增量，保留旧33、TEST037实现、既有权威和历史证据，无数据/schema/业务运行回退。


## 2026-10-26 TEST-037台账收口与下一独立切片规划

用户2026-10-26确认两项授权：冻结7b448ea7的推送、PR、CI与独审通过后保护合并（含既有静态Pages）并核主线CI闭合；随后仅本路线图与 `config/lifecycle-governance.json` 收口TEST037及登记TEST038候选。T00协调者为两文件唯一写者，开发agent仅提供外置草稿，独审只读；TEST038实施、业务运行时、OPS059正式实施及生产上线另批，本次新两文件冻结提交的推送合并另批。下方旧阶段文字保留历史。

[PR373](https://github.com/xujiann/chronic-care-platform/pull/373)已将冻结 `7b448ea79647209cd2d9972ab370f53be5f4122f` 保护squash集成为 `dac26b5086a4b7fc9cf43b5e33d4abf7693ae097`，同tree `a7fd55268682a78e06a088d4e6ba378c6bb0cfdd`、唯一parent `a9c05fcc5e86d6f193f280150a210395173c57dd`。限定五文件将在线72纠正为机器root60+resident13=73，并在既有currentArchitecture:e2eFacts追加数值唯一性检查；旧31保留、新2顶层/2组4场景，实际RED31通过/2失败且四例旧工具误接受，GREEN33零跳过，联合窄测65零跳过，源独审/18本地串行门禁/最终证据独审通过。

PR CI40270537808/main CI40271974194各attempt1九成功，每轮unit3712通过/45环境跳过、integration386零跳过，独立真实PG45零跳过、Chromium76（60/13/3）、依赖auditpassed；套件和轮次不相加，CI不替专业或现场验收。连接器明确unavailable后走经独审CLI；push/POST/PUT各单intent及一次写，合并ready至PUT开始531ms，保护/rulesets不变、开放PR0。discover两轮六次只读失败为5次TLS与1次EOF，PR/main watch分别3次/2次同run观察，原件保留、无CIrerun/写重放/force/bypass。Pages40271974168为精确合并SHA的唯一push、attempt1成功，仅既有静态预览。

最终发布证据 `.codex-platform-evidence/documentation-online-e2e-fact-guard-20261025/publication-20261026/delivery-publication-final.json`，SHA-256 `fd5894c5e2a5fe21064d40765647e35171540c92b371516790813bbe19f5305a`。本轮重核306发布/163预合并/139本地绑定，并实际完整只读复验；仅作为TEST037收口来源，不替本次两文件候选验证。仅将TEST037限定交付置已关闭/已集成，追加EVD-PR373-INTEGRATION和真实PR/CI/授权引用；原需求、验收、首条覆盖局限、风险open和专业DAG原样保留。TEST038待批准/未建设、approval.pending、testIds/evidenceIds空，WIP3降2/5；MAP-MODULE仅末尾追加TEST038，保留TEST037和全部旧gap，不建递归GOV任务。

从最新fetched origin/main@dac26b50经process:plan/create建立 `process/t00-test037-closeout-next-test-plan-20261026`，单写交接到本次两文件树；旧冻结树、脏主目录和历史证据不动。治理/六图/相关ADR与已读基线保持，工具、当前架构和原33测试不改；本树实际配置另核，不宣称自动继承或切换模型。其余任务/风险/黄金场景/三父Proposed、OPS040/SEC016/GOV045/OPS059及六域NO-GO保持。

窄验证复用生命周期/仓库治理/文档事实三专项及process/documentation-facts，不新增断言、不预填TEST038执行。源独审无P0–P2后冻结精确commit/tree、两源文件及外置helpers摘要，18项严格串行：governance:lifecycle → repository:governance:verify → documentation-facts:verify → process:verify → routes:check → routes:test → architecture:test → process:test → platform:iterations:test → build → lint → typecheck → test:unit → test:integration → test:smoke → test:all → security:browser:verify → static:test；真实起止、退出、日志SHA-256和跳过外置 `.codex-platform-evidence/test037-closeout-next-test-plan-20261026/`，最终证据再独审。冻结后变更重审重冻重验。回滚仅撤两文件收口/候选增量，保留TEST037五文件实现、旧33和历史证据，无数据/schema/业务运行回退。

## TEST038-PENDING-PLAN-20261026

候选TEST-038：当前架构E2E三套分区数量定向测试保护，中风险、待批准/未建设、approval.pending。本轮只登记，未来准确三文件test/documentation-fact-drift.test.js、config/lifecycle-governance.json、ROADMAP.md，T00单写；工具与CURRENT_ARCHITECTURE.md只读。依赖TEST037仅表明其限定交付须先闭合，不能借用其实施授权，也不绕过OPS040/SEC016/GOV045/OPS059专业DAG。现有currentArchitecture:e2eFacts已校验root/resident/PWA/total及在线73唯一性；旧九文档root、TEST034权威、TEST035四组、TEST036工程治理与TEST037在线四例已保护对应范围。当前缺resident/PWA/total各自数字漂移的定向拒绝测试，旧33项原样保留。

拟1新增顶层/1组3独立场景，唯一文档documents.currentArchitecture、唯一目标currentArchitecture:e2eFacts。只在“TEST-005 将浏览器 E2E 精确分为根”至“标准在线 context 仍保持阻止 Service Worker。”唯一有序双锚界内，定位唯一完整声明“当前根 {root} + 居民 {resident} + PWA {pwa} = {total} 项”，分别仅将居民、PWA、总数原数字减一；目前示例13→12、3→2、76→75，实施须以当时合法机器state派生。每例独立clone，报告与唯一目标先true，界内声明和目标短语各恰一、只改单span且非空，报告与目标后false，只逆改同span后完整state深等。其它失败不能代替目标拒绝；不从报告导出预期或声称MC/DC、全工具/全地图/真实浏览器/现场覆盖。

未来实施需另批，重核最新main、PR、保护、WIP、单写、双锚及声明；拟经process工具建process/t00-documentation-current-e2e-partition-tests-20261026，日期变化同步登记。此时testIds/evidenceIds均空，未执行新测试。获批后窄测、源独审、精确冻结、18串行门禁与最终独审；若定位不唯一、工具异常漏检、需第四文件/helper/权威/契约或专业架构决定，则保存复现、停止扩围并重新准入，不改工具修绿。回滚仅撤新增1测试及治理/路线图增量，保留旧33与TEST037交付。OBS01–OBS08和GS03 S01–S09继续由用户协调签署；业务runtime、OPS059正式实施及生产六域NO-GO不因候选解除。


## TEST037-IMPLEMENTATION-20261025

用户2026-10-25明确批准TEST037原五文件实施，取代下方待审PLAN的当前权限；旧文字保留历史。准确范围仅 `scripts/documentation-fact-drift.js`、`test/documentation-fact-drift.test.js`、`CURRENT_ARCHITECTURE.md`、`config/lifecycle-governance.json`、本路线图。T00协调者是五文件唯一写者，开发子agent只提供外置测试草稿，独审只读。仅指定声明事实纠错及既有只读检查增量，保持检查ID/详情/公开报告JSON/CLI/退出语义和机器权威形状；不新增业务能力、运行器、CI、预算、依赖、API/schema或其它地图/ADR变更。专业由用户协调，运行时/OPS059正式实施、本片推送合并上线另批。

前轮PR372将冻结522eeebd保护squash集成为 `a9c05fcc5e86d6f193f280150a210395173c57dd`，同tree1edfe8177bba02742b95e7f7cbaa455eef909bc7。PR40166606851/main40167427590各attempt1九成功，每轮unit3710通过/45环境跳过、integration386零跳过、独立PG45零跳过/Chromium76/auditpassed，套件和轮次不相加。PR/main分别3次/4次同run网络观察、主线2次日志采集，失败原件保留，无CI重跑；Pages仅静态预览。最终发布摘要 `a4efa7da97ae795ee7d248c4c351ebe84ecfed6aa0b565385398544104f0e4ce`，本轮重核287发布/148预合并/115本地绑定并实际完整只读复验；仅作基线，不替本片验证。

准入首次HTTP/1.1只读保护查询三次TLS失败保留，切回CLI默认传输后新一轮main/CI/PR/保护/rulesets全部核过，经process:plan/create从latest fetched main@a9c05fcc建立 `process/t00-documentation-online-e2e-fact-guard-20261025`。旧冻结树、脏主目录和历史证据不动；本树无本地Codex配置，不宣称自动继承或切换模型，独审显式platform_reviewer。已读治理/六图/相关ADR与原基线零差异；只对本片在线声明作准入范围内纠错，其它权威和地图正文保持。TEST037已批准、实施中，WIP2增3/5；TEST036收口及其它任务/风险/专业未决/高风险DAG/黄金场景和六域NO-GO不变。

原样专项基线实际31通过/零跳过，机器root60+resident13=73、PWA3/总76，当前声明72而报告及唯一currentArchitecture:e2eFacts仍真，已留原始复现。下一步先仅将指定声明校正为73形成合法基线，追加两个顶层/2组4场景在旧工具实际RED，再只追加hasOneNumericFact在线唯一数值检查取得GREEN。数值组为73减一、误含PWA；存在唯一性组为删除/重复完整在线声明，不删除含PWA的整行。每例独立合法clone、唯一有界双锚点与声明、报告及唯一精确目标先真后假；每组收集两例实际结果、完成只逆转原span后的完整state深等，再统一断言，避免首个RED掩盖后续例。旧31源原样保留，无新helper/fixture/模块替换或test子测试，不从报告导出预期，不称MC/DC/全工具全地图或真实浏览器现场覆盖。

实际RED：33测试、31通过/2失败/零跳过，四场景均输出reportOK=true及唯一目标[true]；完成各自复原后两组统一断言失败。只追加既有检查的在线数值唯一性后，实际GREEN：33通过/零跳过，四场景均reportOK=false及唯一目标[false]。RED/GREEN除工具外四源摘要一致，旧31源前缀逐字节（含CRLF）保留；登记TEST-DOC-ONLINE-E2E-FACT-GUARD/EVD-TEST037-RED-GREEN，RED日志SHA-256 `c1955680ac08db049e11ee9c9abef42ddf515b093b7cc5986fc89e6952285189`，GREEN日志SHA-256 `4dd00dd00641ec4ca6e8fbc4497a93f0541e907fdadd921cfcb90e16555a3481`。这只记录窄测，不预填18门禁或集成；TEST037验证中/已实现仅指本地限定只读工具和测试。

本轮真实执行回执、起止/退出/日志SHA-256及失败保留在 `.codex-platform-evidence/documentation-online-e2e-fact-guard-20261025/`。RED/GREEN后登记实际testId与证据，再源独审、冻结精确commit/tree/五文件与四外置证据helpers摘要；严格串行governance:lifecycle → repository:governance:verify → documentation-facts:verify → process:verify → routes:check → routes:test → architecture:test → process:test → platform:iterations:test → build → lint → typecheck → test:unit → test:integration → test:smoke → test:all → security:browser:verify → static:test，最终证据再独审。冻结后变更重审重冻重验；旧绿和历史交付不替本候选。

回滚仅撤五文件内在线声明纠错、既有检查增量、两个TEST037顶层及相应治理增量，保留旧31项、TEST036收口、机器权威和历史证据，无数据/schema/业务运行回退。需第六文件、新helper/权威/公开契约或专业架构决定时，保留复现停止扩围并重新准入；OBS01–OBS08与GS03 S01–S09分别由用户协调，不代填责任人、批准参数或签署结果。


## 2026-10-25 TEST-036台账收口与下一独立切片规划

本轮仅批准TEST036台账收口及下一独立切片梳理登记，准确源范围仅本路线图与 `config/lifecycle-governance.json`；T00协调者唯一写者、独审只读。TEST037五文件实施须另批，本轮不修改其工具、测试或当前架构正文。专业由用户协调，运行时/OPS059正式实施、本次新冻结推送合并上线另批；下方旧阶段文字保留历史。

[PR371](https://github.com/xujiann/chronic-care-platform/pull/371)将冻结 `348951cea88cda293c7f01d8de391f575f0a78a3` 保护squash集成为 `26b2654f1c5d81a78f05c1641d4f81fe2da3b4f6`，同tree `64a444bffa4a62c898a06f4da1dd801759daa86d`、单parent `42093d8ffb5dcb0c40acb3aa712871ae3d1a30a0`。TEST036一新增顶层/一组3单因素、旧30项保留；窄测31零跳过，源独审/18本地串行门禁/最终证据独审通过。PR40158005731/main40158971284各attempt1九成功，每轮unit3710通过/45环境跳过、integration386零跳过、独立真实PG45零跳过、Chromium76（60/13/3）、auditpassed；重叠套件/轮次不相加，CI不替专业或现场验收。

发布独审修正外置分套件计数校验，冻结源码未改。首次合并前fresh三次GET TLS失败、第二次完整fresh及独审后唯一SHA-bound PUT真实exit0；PRwatch一次/mainwatch两次同run观察，无CIrerun/force/bypass/写请求重放。主线捕获前两轮TLS失败、第三轮完整成功；post-fetch exit128连接重置保留，经独审的只读恢复helper SHA-256 `6845c44c7ac5d112f4824a1dcd3edbf04017f07d11a9afda04d52b7155534251` 真实exit0，原失败回执不覆盖。保护/rulesets未变、开放PR0，Pages40158971281成功仅静态。

最终发布证据 `.codex-platform-evidence/documentation-governance-e2e-fact-tests-20261024/publication-20261025/delivery-publication-final.json`，SHA-256 `cd5199b73721392a88bec6f894100764f41dcaae873c5067c457688b0e648e1c`。本轮重核291发布/145预合并/103本地绑定，并实际运行完整只读验证。仅将TEST036限定测试改已关闭/已集成，追加EVD-PR371-INTEGRATION、PR/CI及真实授权引用；原需求/验收、首条覆盖局限及open风险原样保留。其它任务含OPS040/SEC016/GOV045/OPS059、专业未决、三父Proposed、黄金场景、六域NO-GO不变。WIP3降2/5，MAP-MODULE仅加TEST037待审gap，旧gap全保留，不建递归GOV任务。

从最新fetched origin/main@26b2654f经process:plan/create建立 `process/t00-test036-closeout-next-test-plan-20261025`，旧冻结树、脏主目录和历史证据不动，单写交接到本树。治理/六图/相关ADR与已读基线零差异；本树无本地Codex配置，不宣称继承或切换模型，独审显式platform_reviewer。当前窄验证复用生命周期/仓库治理/文档事实三专项及process/documentation-facts，不增断言、不预填TEST037执行结果。

源独审无P0–P2后冻结准确commit/tree/两文件及四外置证据helper摘要，严格串行governance:lifecycle → repository:governance:verify → documentation-facts:verify → process:verify → routes:check → routes:test → architecture:test → process:test → platform:iterations:test → build → lint → typecheck → test:unit → test:integration → test:smoke → test:all → security:browser:verify → static:test。真实起止/退出/日志hash/跳过外置 `.codex-platform-evidence/test036-closeout-next-test-plan-20261025/`，最终证据再独审；旧绿不替本候选。冻结后变更复审/重冻/重验；本轮回滚仅撤两文件收口/规划增量，保留TEST036实现、权威和历史证据，无数据/schema/业务运行回退。

## TEST037-PENDING-PLAN-20261025

候选TEST-037：当前架构在线E2E数量事实纠错与失败关闭保护，中风险、待批准/未建设、approval.pending。本轮只规划，五文件实施尚未批准。只读诊断 `.codex-platform-evidence/test036-closeout-next-test-plan-20261025/planning-online-fact-observation.log`（SHA-256 `9371d52143689535a66a95a5084fe275fb9f98ceefa44268221fbeb43a10e5cc`）显示：机器root60+resident13＝在线73，PWA3、总76；当前架构却声明“在线 72 项并集/唯一性”，现有报告ok与唯一currentArchitecture:e2eFacts均为true。这是尚未修复的事实漂移及漏检，诊断不是TEST037实施/RED/GREEN或验收证据。

优先方案由仅补当前架构三数字负例，调整为纠正已发现在线事实并增加失败关闭保护。仅补三数字负例无法修复这处漏检；等待专业准入推进运行切片另需授权。未来准确范围仅 `scripts/documentation-fact-drift.js`、`test/documentation-fact-drift.test.js`、`CURRENT_ARCHITECTURE.md`、`config/lifecycle-governance.json`、本路线图五文件；T00唯一写者，独审只读。工具仅扩展既有只读检查、复用hasOneNumericFact/currentArchitecture:e2eFacts；online从现有e2eFacts.root+resident派生并排除PWA，不新增机器权威字段或修改e2eFacts形状。保持既有检查ID、公开报告JSON/CLI/退出语义；仅纠正当前错误声明，不改无关或历史数量，不新增业务能力、运行器、CI、预算、依赖或API/schema，不改其它地图/ADR正文；CURRENT_ARCHITECTURE.md只允许指定在线声明事实纠错。

拟2组4单因素、2新增顶层测试：第一组数值语义，在线数减一（当前73→72）及错误包含PWA（当前73→76）；第二组存在唯一性，删除唯一在线声明及重复该声明。旧31项及旧九文档root/TEST034机器权威/TEST035四组12例/TEST036一组3例全部原样保留，root不重复计新缺口。数量预期来自机器state，不由buildReport导出，也不是专业批准参数。

未来先保留旧工具的实际漏检诊断，再将限定文档声明校正为合法基线，在旧工具上记录新增定向测试RED，随后扩展既有检查并取得GREEN。每例独立合法clone、基线报告及唯一精确目标先true，唯一有界段落/声明及有序锚点前置；数值仅改数字span，删除/重复仅改同一完整声明span且不牵连其它事实。错误状态报告及目标必须false，其它检查可同时失败；仅逆转该数字/删除/插入后完整state深等，不重置整文档/对象、不以无关失败替目标拒绝。获批后重核准确锚点/短语唯一性，明确合法声明和边界，缺失/重复必须失败关闭。不称MC/DC、内部子条件、全工具/全地图或真实浏览器/现场覆盖。

拟实施树 `.codex-platform-worktrees/process-v2/t00-documentation-online-e2e-fact-guard-20261025`、分支 `process/t00-documentation-online-e2e-fact-guard-20261025` 尚未创建。另批后重核main/CI/开放PR/保护/WIP/唯一写者，经process工具建独立树，日期变化同步登记；本轮testIds/evidenceIds为空，不预填执行。未来依次记录原样基线、实际RED和GREEN窄测、真实testId/证据，源独审/冻结/同18串行门禁/最终证据独审；发现新问题保留原始失败，不通过修改测试预期掩盖工具漏检。

若需第六文件、新模块/helper/fixture、机器权威变更、公开报告契约变化、CI/运行器/ADR或专业架构决定，保留复现停止扩围并重新准入。未来回滚仅撤上述五文件内纠错、检查、两个新增顶层测试及治理增量，保留旧31项、TEST036收口、权威和历史证据；无数据/schema/业务运行回退。空dependencies仅表示候选不消费高风险运行能力，不绕过OPS040/SEC016/GOV045/OPS059真实DAG。OBS01–OBS08与GS03 S01–S09仍分别由用户协调专业签署，不代填真实责任人/批准参数/签署结果；专业未决、运行时、OPS059正式实施及生产NO-GO不因本PLAN解除。


## TEST036-IMPLEMENTATION-20261024

用户2026-10-24明确批准原三文件TEST036、1组3单因素本地测试实施，取代下方待审PLAN的当前权限；旧文字保留历史。准确范围仅 `test/documentation-fact-drift.test.js`、`config/lifecycle-governance.json`、本路线图；T00协调者唯一写者，独审只读。不改工具/机器权威/运行器/CI/预算/依赖/ADR/六图正文/业务/API/schema。专业由用户协调，运行时/OPS059正式实施及本片新冻结推送合并上线另批。

前轮PR370将冻结ac0c451f保护同tree集成为 `42093d8ffb5dcb0c40acb3aa712871ae3d1a30a0`；PR40086252620/main40087194959各attempt1九成功，每轮unit3709pass45skip、integration386零skip、独立PG45零skip/Chromium76/auditpassed。watch各首次exit0，无CIrerun、无force/bypass；保护/rulesets未变，开放PR0、Pages仅静态。最终发布摘要 `6d73f0e24df26306b7d4baac75faeec2fcf784dd14415d13e23b2204024ae9d4`，本轮重核246发布/126合并前/94本地绑定并实际完整只读复验；仅作本片基线，不替本候选或现场验证。

经process:plan/create从latest fetched main42093d8f建立 `process/t00-documentation-governance-e2e-fact-tests-20261024`；旧冻结树、脏主目录和历史证据不动，单写交接到本树。已读治理/六图/相关ADR与原基线零差异；本树无本地Codex配置，不宣称继承/切换模型，独审显式platform_reviewer。TEST036验证中/已实现只指测试代码，WIP2增3/5；其它任务含TEST035收口、旧风险/专业/黄金场景/六域NO-GO不动。

新增一个顶层测试/1组3循环场景，仅模拟documents.engineeringGovernance唯一TEST005有界E2E段落中居民/PWA/总数原数字减一，目标唯一engineeringGovernance:e2eFacts；起止锚点和段内短语均唯一且有序。每例独立合法clone，报告及唯一目标先真，只改单数字span，报告及目标后假；仅逆改该span完整state深等，不重置文档/对象或从buildReport导出预期。允许其它检查同时失败，不以无关错误代替目标拒绝，不称MC/DC/内部条件/全工具全地图/真实浏览器或现场验收。原30项、九文档root/TEST034权威/TEST035四组12场景原样保留，root不重复计缺口。

原样专项基线真实30通过/零跳过，回执和日志外置 `.codex-platform-evidence/documentation-governance-e2e-fact-tests-20261024/`。变更后真实31通过/零跳过，narrow.log SHA-256 `2db208a3ca0ee8d230f3f841925039cf60cbb67996b5a843ab182d2b200d299d`，登记TEST-DOC-ENGINEERING-E2E-COUNT-PROTECTION/EVD-TEST036-NARROW；这里只记录窄测，不预填18门禁。源码独审后冻结精确commit/tree/三文件及四外置证据helper摘要，严格串行governance:lifecycle → repository:governance:verify → documentation-facts:verify → process:verify → routes:check → routes:test → architecture:test → process:test → platform:iterations:test → build → lint → typecheck → test:unit → test:integration → test:smoke → test:all → security:browser:verify → static:test；保留起止/真实退出/日志hash/跳过，最终证据再独审。旧绿及不同套件/CI轮次不累加，冻结后修改复审/重冻/重验。

工具缺陷/异常逃逸、定位非唯一、需第四文件/新工具或专业/架构决定，保留复现停并另批，不改工具修绿。回滚只撤新增一个测试及TEST036治理增量，保留旧30项、TEST035收口、权威和历史证据，无数据/schema/运行回退；外置证据执行器不进入产品工具或业务运行时。

## 2026-10-24 TEST-035台账收口与下一独立切片规划

本轮仅批准TEST035台账收口和下一切片梳理登记供审批；准确源范围仅本路线图与 `config/lifecycle-governance.json`，T00协调者唯一写者、独审只读。不实施TEST036，不改测试/工具/机器权威/运行器/CI/预算/依赖/ADR/六图正文/业务/API/schema；专业由用户协调，运行时/OPS059正式实施、本次新推送合并上线另批。下方旧日期及阶段文字保留历史。

### TEST035限定交付收口依据

[PR369](https://github.com/xujiann/chronic-care-platform/pull/369)把冻结 `8e289eb1265fbf6d1aca81664257bccbe3aee208` 保护squash集成为 `5ac690d94394717fc9b408f72be97d873e0f6e5c`，同tree `1c97480d48fba0e74ef505144a60a25ab1c583f3`、单parent `0ed13c4ed58d1fc64922b6d5bd93becf1109d689`。四新增顶层/四组12循环、旧26项保留；窄测30零跳过、18本地串行门禁及最终独审通过。PR40051520833/main40052313374各attempt1九成功，每轮unit3709通过/45环境跳过、integration386零跳过、独立真实PG45零跳过、Chromium76（60/13/3）、audit均passed；重叠套件/轮次不相加，CI不替专业或现场验收。

发布独审发现并修正外置GET成功回执选择，冻结源码未改、失败尝试保留、写请求不自动重试。两轮watch均首次真实exit0、无CIrerun；fresh和合并前独审后唯一绑定head的PUT真实exit0，无force/保护绕过，保护/rulesets未变、开放PR0；Pages40052313427成功仅静态预览，不是生产。

最终证据 `.codex-platform-evidence/documentation-e2e-fact-tests-20261023/publication-20261024/delivery-publication-final.json`，SHA-256 `cb8aecdaf0917621fa17de5b1148b0d8df1c330eef1481305a3ed209be656b9c`。本轮重核246发布/126合并前/99本地绑定并实际重放完整只读验证，仅把TEST035限定测试改已关闭/已集成，追加EVD-PR369-INTEGRATION及PR/CI引用。原需求/验收、首条覆盖局限、open风险不改；其余任务含OPS040/SEC016/GOV045/OPS059、专业未决、三父Proposed、黄金场景、六域NO-GO整条不动。WIP3降2/5，MAP-MODULE仅加TEST036待审gap，旧gap全保留，不建递归GOV任务。

### 单写交接、冻结、门禁与回滚

从最新fetched origin/main@5ac690d9经process:plan/create建 `process/t00-test035-closeout-next-test-plan-20261024`，旧冻结树、脏主目录及历史证据不动，唯一写者交接到本树。已读治理/六图/相关ADR与原基线零差异；新树无本地Codex配置，不宣称自动继承或切换模型，独审显式platform_reviewer。当前窄验证复用生命周期/仓库治理/文档事实三专项及process/documentation-facts，不增断言或预填TEST036结果。

源独审无P0–P2后冻结准确commit/tree/两文件及四外置证据helper摘要，严格串行governance:lifecycle → repository:governance:verify → documentation-facts:verify → process:verify → routes:check → routes:test → architecture:test → process:test → platform:iterations:test → build → lint → typecheck → test:unit → test:integration → test:smoke → test:all → security:browser:verify → static:test。真实起止/退出/日志hash/跳过外置 `.codex-platform-evidence/test035-closeout-next-test-plan-20261024/`，最终证据再独审，旧绿不替本候选。冻结后变更复审/重冻/重验；回滚仅撤两文件收口/规划增量，保留TEST035测试和历史证据，无数据/schema/运行回退。

## TEST036-PENDING-PLAN-20261024

### 目标、选项与准确范围

候选TEST-036：工程治理文档E2E三类数量定向拒绝测试保护，中风险、待批准/未建设、approval.pending。本轮只登记供人类审批，不是实施批准。旧九文档矩阵已保护工程治理root数量，TEST034有机器权威负例，TEST035有四文档12例；旧30项全保留，root不计新缺口。现有engineeringGovernance:e2eFacts已校验居民/PWA/总数，但尚缺每数字明确目标的定向负例，拟1组3循环/1新增顶层测试，不称工具功能未测。

未来仅 `test/documentation-fact-drift.test.js`、`config/lifecycle-governance.json`、本路线图三文件，T00单写。复用既有导出/内存clone，不新增helper/fixture/模块替换/工具/机器权威/依赖/CI/预算/分区/业务/API/schema，不改工程治理、地图或ADR正文。另一选项为等待专业准入推进运行切片，当前未授权。空dependencies仅表示只读候选不消费高风险能力，不绕过OPS040/SEC016/GOV045/OPS059真实DAG。

### 1组3单因素及未来验收

唯一文档documents.engineeringGovernance，唯一目标engineeringGovernance:e2eFacts。使用现有句首“TEST-005 规定标准 E2E 只能使用 Playwright Chromium”至句尾“该门禁不证明真实 HTTPS、OS 安装策略、外部 Origin 或现场浏览器验收。”的有界段落，双锚点唯一且有序。三例仅将“居民 {e2eFacts.resident} 项”“PWA {e2eFacts.pwa} 项”“三套必须形成 {e2eFacts.total} 项”的数字分别减一，期望来自原机器state，不从buildReport输出推导；root已有保护不新增。获批后基线重核准确字段名、锚点及短语唯一性。

未来每例独立合法clone，报告及唯一精确目标先true；有界段内短语恰一处、数字安全可减、改动非空，只改单数字span，报告及目标后false；其它检查可以同时失败，不以无关错误代目标拒绝。仅逆改同数字span后完整state深等，不重置文档/子对象。旧30项保留，不称MC/DC、内部子条件、全工具/文档或真实浏览器/现场覆盖。

拟实施树/分支 `process/t00-documentation-governance-e2e-fact-tests-20261024` 尚未创建。另批后重核main/CI/开放PR/保护/WIP和单写交接，经process工具建独立树，日期变化同步登记。本轮testIds/evidenceIds为空，不预填执行事实；未来先原样基线与变更窄测，再登记真实testId/证据，源独审/冻结/18串行门禁/最终独审；实施及其未来推送合并上线另批。

### 停止条件、回滚和专业边界

工具缺陷/异常逃逸、定位非唯一/短语缺失或重复、需第四文件/工具/权威/专业或架构决定时，保留复现并停止扩围另批，不改工具修绿。未来仅撤拟新增一个测试及TEST036治理增量，保留旧30项、TEST035收口/权威/历史，无数据/schema/运行回退。本候选不消费真实责任人/批准参数/签署结果；OBS01–OBS08与GS03 S01–S09仍区分并由用户协调，运行时、OPS059正式实施及生产NO-GO不因本PLAN解除。

## TEST035-IMPLEMENTATION-20261023

用户2026-10-23确认“推送。批准。”并续令开发，批准TEST035原三文件、四组12场景本地测试实施，取代下方待审PLAN的当前实施状态；旧文字作为历史保留。准确范围仅 `test/documentation-fact-drift.test.js`、`config/lifecycle-governance.json`、本路线图。T00协调者唯一写者，独审只读；不改工具、机器权威、运行器、CI、预算、依赖、ADR、六图正文、业务/API/schema。专业由用户协调，运行时、OPS059、本片新冻结推送合并及上线另批。

先前两文件收口已由PR368保护squash合并为 `0ed13c4ed58d1fc64922b6d5bd93becf1109d689`，同冻结1674611f的tree；PR39906639298/main39907953977各attempt1九成功，main首次watch的EOF退出1及同run恢复观察退出0均保留，无CIrerun。最终出版摘要 `0125332ba7fe34415001b65e17bca54021b3012237abe3ba20548e5e809c5c31`，246发布/102合并前/94本地绑定及完整只读验证通过，仅作本片基线、不替本片验证。

经process:plan/create从最新fetched origin/main建 `process/t00-documentation-e2e-fact-tests-20261023`；日期由原待审PLAN的20261022同步为20261023。旧冻结树/脏主目录/历史证据不动，单写交接到本树；根治理/六图/相关ADR与已读冻结树零差异。新树无本地Codex配置，不宣称自动继承；本轮按用户续令采用已说明的临时gpt-6-sol/high独审，不写模型配置。TEST035验证中/已实现仅指测试代码，WIP3/5；其他任务、旧风险、专业未决、黄金场景和六域NO-GO不变。

四个新增顶层测试保护四组12循环场景，准确文档/目标沿用下方PLAN：roadmap、moduleMap唯一现有行，apiMap唯一有界E2E节，adrIndex唯一E2E决策行；每组分别居民/PWA/总数原值减一。每例独立合法clone，报告及唯一目标先真后假，定位与短语恰一处且修改非空；只反转所改数字span后完整state深相等，保持其余文档/机器权威。允许其它检查同时失败，不以无关错误代目标拒绝，不用buildReport产生预期。保留原26项（包括九文档根数量与TEST034权威负例），不宣称MC/DC、全部子条件/工具/地图、实际浏览器或现场验收。

原样基线真实26通过/0跳过，退出及原始日志外置 `.codex-platform-evidence/documentation-e2e-fact-tests-20261023/`。同一专项命令变更后真实30通过/0跳过，narrow.log SHA-256 `7ccad195cec811859adc7fa99d987b03da24988cbb356702d84277c70fffd44a`，登记TEST-DOC-E2E-DOCUMENT-COUNT-PROTECTION/EVD-TEST035-NARROW；这里只记窄测，不预填最终门禁。源独审无P0–P2后冻结精确commit/tree/三文件及四外置证据执行器摘要；严格串行governance:lifecycle → repository:governance:verify → documentation-facts:verify → process:verify → routes:check → routes:test → architecture:test → process:test → platform:iterations:test → build → lint → typecheck → test:unit → test:integration → test:smoke → test:all → security:browser:verify → static:test；保留命令/起止/真实退出/日志hash/跳过，最终证据再独审，不跨套件或CI轮次累加。冻结后修改须复审、重冻和重验。

工具缺陷、异常逃逸、定位不唯一、需第四文件、权威/CI/预算/运行时或专业决定，保留复现并停止扩围另批，不改工具修绿。回滚仅撤四新增测试及TEST035治理增量，保留原26项、TEST034收口、机器权威和历史证据；无数据/schema/运行回退。外置证据执行器不是产品helper，不进入工具/业务运行时。

## 2026-10-22 TEST-034台账收口与下一独立切片规划

本轮用户仅批准TEST034台账收口和下一独立切片梳理登记供审批。准确源范围仅本路线图及 `config/lifecycle-governance.json`；T00协调者唯一写者，独审只读。不实施TEST035，不改测试、工具、运行器、机器权威、CI、预算、依赖、ADR、六图正文或业务运行时。专业签署由用户协调；运行时实现、OPS059正式实施及本轮新推送、合并和上线另批。下方旧日期/阶段文字保留历史，不当作当前权限。

### TEST034限定交付收口依据

[PR367](https://github.com/xujiann/chronic-care-platform/pull/367) 已将冻结 `d339c0189200738791936f6c214b26cce6587de5` 按保护规则squash集成为 `0a4e156eb51904583198db33735d290506b01a62`，同tree `c6a0453f2ef8f8c722ff50cd2a32eff7dcdd4ebe`、单parent `293b9aaaf75ccf5e643863468d580baf4a8191c2`。四个新增顶层测试保护四组18循环场景，旧22项保留，专项26通过/零跳过；源码、18本地串行门禁及最终独审通过。PR CI39744646868/main CI39749146412各attempt1九成功，每轮单元集成4091通过/45环境跳过，独立真实PG45零跳过、Chromium76，依赖审计均passed；重叠套件和轮次不累加，CI合成环境不能替专业/现场准入。

原三次45秒单元日志下载超时/部分stdout、metadata TLS读取失败及三次watch中断保留；已审只读180秒日志下载恢复只改取证等待、不改测试预算。PR第四次观察与main首次观察真实退出0，无CIrerun。合并前两轮fresh仅GET失败未发PUT，第三轮完整fresh后唯一SHA-bound squash PUT真实退出0；保护/rulesets未变，开放PR0。Pages39749146684成功仅静态预览，不是生产上线。

最终封存 `.codex-platform-evidence/documentation-fact-authority-tests-20261022/publication-20261022/delivery-publication-final.json`，SHA-256 `c96bff89fd834fd136e4b44e6fb80ef90320da318a97ca46d0b7bb4d8f050621`；本轮重核276发布、144合并前、109本地传递绑定并实际重放完整只读验证。仅把TEST034限定测试任务改为已关闭/已集成，增加EVD-PR367-INTEGRATION及PR/CI引用；原需求、验收、第一条能力局限和风险open保留。其他任务（含OPS040/SEC016/GOV045/OPS059）、专业未决、三父Proposed、黄金场景及六域NO-GO整条不改。WIP3降2/5；TEST035待批准不占WIP，MAP-MODULE仅加该gap、旧gap全保留，不新增递归GOV任务。

### 单写、冻结、门禁与回滚

从最新fetched `origin/main@0a4e156e` 经process:plan/create建立 `process/t00-test034-closeout-next-test-plan-20261022`；原脏主目录、旧冻结树及历史证据不动。新树无本地Codex配置，不宣称自动继承或切换模型；独审使用项目既有显式审查角色。当前窄验证复用既有生命周期、仓库治理及文档事实专项，加process/documentation-facts检查；不新增断言，不预填未来12场景结果。

源独审无未决P0–P2后冻结精确commit/tree/两文件摘要，严格串行：governance:lifecycle → repository:governance:verify → documentation-facts:verify → process:verify → routes:check → routes:test → architecture:test → process:test → platform:iterations:test → build → lint → typecheck → test:unit → test:integration → test:smoke → test:all → security:browser:verify → static:test。命令、起止、退出、日志和跳过外置 `.codex-platform-evidence/test034-closeout-next-test-plan-20261022/`，最终证据再独审；旧绿不替本候选，冻结后变更须复审/重冻/重验。回滚只撤本轮两文件收口/规划增量，保留已集成TEST034测试及历史证据，无数据/schema/运行回退；本次新推送合并另批。

## TEST035-PENDING-PLAN-20261022

### 准入、选项和准确未来范围

候选TEST-035：E2E文档分区数量定向拒绝测试保护，中风险、待批准/未建设、approval.pending。本轮仅PLAN登记批准，不等于未来实施批准。现有专项已对九文档根套件数量逐一负测，TEST034已覆盖机器E2E权威输入；本片不把这些现有保护误称空白，只拟补下表四文档的居民/PWA/总数定向文档漂移。另一选项为等专业准入后推进运行切片，当前未获批准。空dependencies仅表示该只读技术保护不消费高风险运行能力，不绕过OPS040/SEC016/GOV045/OPS059的DAG或准入。

未来准确三文件仅 `test/documentation-fact-drift.test.js`、`config/lifecycle-governance.json`、`ROADMAP.md`；T00单写。复用既有 `scripts/documentation-fact-drift.js` 导出及内存clone，不新增helper、fixture、模块替换、工具、依赖、CI、预算、分区或业务/API/schema；不编辑被模拟漂移的地图或ADR文件。未来实施树/分支 `process/t00-documentation-e2e-fact-tests-20261022` 尚未创建；批准后重新核main/CI/PR/保护/WIP和单写交接，经process工具建立，日期变化须同步登记。

### 四组12个拟议场景

以未来合法repositoryState中resident、pwa、total为独立原值，各例仅将该文档中一个数值改为原值减一，机器权威输入保持原样。表中短语均在指定唯一行/有界节内匹配，不在整份文档任意首处替换。

| 组 | 文档定位 | 每例分别改变的短语数值 | 精确目标 |
| --- | --- | --- | --- |
| A，3例 | roadmap既有CI/worker/部署依赖治理唯一行 | 居民原值项；PWA原值项；E2E共总数项 | `roadmap:e2eFacts` |
| B，3例 | moduleMap既有Playwright E2E基础设施唯一行 | 居民原值项；PWA原值项；三套共总数项 | `moduleMap:e2eFacts` |
| C，3例 | apiMap第20节E2E隔离到第21节前的唯一有界节 | 居民原值项；PWA专项原值项；三套共总数项 | `apiMap:e2eFacts` |
| D，3例 | adrIndex现有统一浏览器策略与独占测试服务决策唯一行 | 居民原值加号；PWA原值等号；等号总数项套件 | `adrIndex:e2eFacts` |

拟四个新增顶层测试/12循环场景，不是12个顶层测试。每例独立合法clone、先report.ok=true且精确目标check恰一项/为true；先证唯一行或节定位、匹配短语恰一处及修改非空。修改一个数值后report.ok=false且该唯一目标false；仅反转所改span后完整state深相等，不能重置整份文档/子对象掩盖额外变化，不用buildReport计算预期。允许其它检查同时失败，不以无关前序报错替代目标拒绝。

仅覆盖所列四文档/三种数量，不含其余五文档新负例、内部子条件、解析器全部分支或实际浏览器行为；单数字变更不等于MC/DC、全工具/全地图覆盖、真实HTTPS或现场验收。未来原26项必须原样保留，已有根数量与权威负例继续执行，不消费专业材料。

### 未来验证、验收和回滚（实施待批准）

用户批准实施后先跑既有 `node --test --test-reporter=tap --test-concurrency=1 test/documentation-fact-drift.test.js` 基线，再加四顶层测试，按当时真实库存核对；当前26项应完整保留，但当前通过不能替未来验证。登记真实执行testId/窄证据后，单写交只读独审、精确冻结、18项串行门禁和最终证据独审。本轮不添加TEST035执行testIds/evidenceIds、不编写或运行12场景、不创建实施树。

如出现工具缺陷、异常逃逸、定位不唯一、需第四文件或改变权威/CI/预算/运行时、专业决定，保留复现并停止扩围集中另批，不改工具修绿。未来回滚仅撤新增四测试及对应治理增量，保留原26项、TEST034收口、机器权威及历史证据，无数据/schema/运行回退。专业由用户协调；运行时、OPS059正式实施、推送合并和上线另批。


## TEST034-IMPLEMENTATION-20261022

用户批准TEST-034原三文件测试实施，取代下方待审PLAN的实施状态；原日期与历史事实保留。T00协调者唯一写者、独审只读，准确范围仅 `test/documentation-fact-drift.test.js`、`config/lifecycle-governance.json`、`ROADMAP.md`。不改工具、权威文件、业务运行时、运行器、CI、依赖、预算或测试分区。专业签署由用户协调；运行时、OPS059正式实施、推送、合并和上线另批。

从最新fetched `origin/main@293b9aaaf75ccf5e643863468d580baf4a8191c2` 经process:plan/create建立 `process/t00-documentation-fact-authority-tests-20261022`。主线CI39731217395 attempt1九成功、开放PR零、保护/rulesets有效，仅作基线不替本片验证。原脏主目录、旧冻结树和历史证据不动；新树无本地Codex配置，不宣称自动继承或切换模型。TEST034验证中/已实现仅为测试保护，WIP3/5；其他任务、风险、专业未决、黄金场景和六域NO-GO不变。

四个新增顶层测试保护四组18循环场景，准确字段/目标沿用下方表：API7、仓库2、SQLite4、E2E5。每例合法独立clone，report先真且精确目标恰一项先真后假，report后假；仅还原所改字段/数组后完整state深相等，不重置对象或文档掩盖变化，不用buildReport计算预期。允许其它检查同时失败；单因素不等于MC/DC、独立内部子条件或全部工具覆盖。保留旧22项及对象存储/首发负例。

真实窄验证：同一 `node --test --test-reporter=tap --test-concurrency=1 test/documentation-fact-drift.test.js` 基线22通过/0跳过，变更后26通过/0跳过；narrow.log SHA-256 `7523399eadd147c88ae48ae257e12e0400d2d51283f0f01e3cf393abde23e790`，退出及原始日志外置 `.codex-platform-evidence/documentation-fact-authority-tests-20261022/`。登记TEST-DOC-FACT-AUTHORITY-REJECTION-PROTECTION/EVD-TEST034-NARROW，不能当最终门禁或生产证据。

源独审无未决P0–P2后冻结精确commit/tree/三文件摘要，严格串行：governance:lifecycle → repository:governance:verify → documentation-facts:verify → process:verify → routes:check → routes:test → architecture:test → process:test → platform:iterations:test → build → lint → typecheck → test:unit → test:integration → test:smoke → test:all → security:browser:verify → static:test，起止/退出/日志/跳过均绑定外置，最终证据再独审。不预填尚未运行结果，不跨套件/轮次累加；冻结后修改必须复审、重冻和重验。暴露工具缺陷、第四文件或专业决定须保留复现、停并另批。回滚仅撤本轮四测试及相应治理增量，保留旧22项、TEST033收口、权威和历史证据，无数据/schema/运行回退。


## 2026-10-22 TEST-033台账收口与下一独立切片规划

本轮用户仅批准TEST033台账收口和下一独立切片梳理登记供审批。准确源范围仅本路线图和 `config/lifecycle-governance.json`；T00协调者唯一写者、独审只读。不实施TEST034，不改测试、工具、运行器、CI、依赖、权威或业务运行时；专业签署由用户协调，运行时实现、OPS-059正式实施及本次新提交推送、合并和上线另行批准。旧日期/阶段文字作为历史保留，不当作当前授权。

### TEST033限定交付收口依据

[PR365](https://github.com/xujiann/chronic-care-platform/pull/365) 已将冻结 `9854982fd6a5825d3d80ff8f0625f313d9bbfeff` 按保护规则squash集成为 `39fbb69ed5a7e2ec339f56bdcf21e29a1cbe8a27`，同tree `52e96762632fb423c64e79ddd11257ca35c6be61`、单parent `7e9d238a26a0c888d78b3adf2421383357af7b64`。四个新增顶层测试保护四组19个单因素场景，旧断言保留；源码独审、18本地串行门禁和最终证据独审通过。PR CI39713202509/main CI39715448924各attempt1九作业成功，每轮单元集成4087通过/45环境跳过，独立真实PG45零跳过、Chromium76。重叠套件/两轮不累加，跳过不算通过，CI合成环境不能替现场准入。

PR依赖审计两次超时为unavailable、未完成；原外置v1汇总要求passed因而真实退出1，原字节/失败回执保留。独审核对既有CI三态合同后，外置v2严格辨识passed与有实际双超时证据的unavailable，并验证2合法/16拒绝输入；这不改变CI、安全策略或生产NO-GO，不能把回显当执行证据。main审计passed单独记录，不倒写PR历史。Pages39715448914成功仅静态预览，不是上线。

最终发布封存 `.codex-platform-evidence/documentation-fact-negative-tests-20261021/publication-20261022/delivery-publication-final.json`，SHA-256 `1ee9839171feddbdca57a5529fe4c05a26870f1c35473031edc851526bdad52d`；本轮重核210发布、112合并前、84本地传递绑定并运行完整只读验证。最新main、九绿CI、保护/rulesets和开放PR零已重核。仅把TEST033限定测试交付改为已关闭/已集成，补EVD-PR365-INTEGRATION和PR/CI引用；原需求、验收和风险保留。其他任务（含OPS040/SEC016/GOV045/OPS059）、专业未决、三父Proposed、黄金场景及六域NO-GO整条不改。WIP由3降为2/5；TEST034待批准不占WIP，MAP-MODULE仅加TEST034 gap且旧gap保留，不新增递归GOV任务。

### 本轮单写、验证及回滚

最新fetched `origin/main@39fbb69e` 经process:plan/create建立 `process/t00-test033-closeout-next-test-plan-20261022`；原脏主目录、旧冻结树和历史证据不动。新树无本地Codex配置，不宣称自动继承配置或切换模型；独审使用项目显式审查角色。本候选自身窄验证为既有生命周期、仓库治理及文档事实专项，加process/documentation-facts验证，不新增断言或预填未来结果。

源独审无未决P0–P2后冻结精确commit/tree/两文件摘要，严格串行执行 governance:lifecycle → repository:governance:verify → documentation-facts:verify → process:verify → routes:check → routes:test → architecture:test → process:test → platform:iterations:test → build → lint → typecheck → test:unit → test:integration → test:smoke → test:all → security:browser:verify → static:test；原始命令、起止、退出、日志及跳过绑定外置 `.codex-platform-evidence/test033-closeout-next-test-plan-20261022/`，最终证据再独审。旧绿不替本候选，冻结后源变化必须复审/冻结/验证。回滚仅撤本轮两文件增量，不撤TEST033已集成测试或历史证据，无数据/schema/运行回退。本次新冻结推送合并另批。

## TEST-034 文档事实权威拒绝路径测试保护（待审）

### 准入、选项与准确范围

中风险、待批准/未建设、approval.pending，仅PLAN登记已批准。本轮选独立只读测试保护方向，不消费专业待签材料或高风险运行能力；另一选项是等专业准入后做运行切片，当前不在授权内。空dependencies不构成绕过OPS040/SEC016/OPS059/GOV045高风险DAG。API、仓库治理、SQLite和E2E这四个目标authority检查已有合法正向，缺少下表定向负例；既有对象存储/首发authority负例并非空缺，全部22项现有测试保留。

未来准确三文件为 `test/documentation-fact-drift.test.js`、`config/lifecycle-governance.json`、`ROADMAP.md`，T00单写。复用现有 `scripts/documentation-fact-drift.js` 导出及内存clone，不新增工具、helper、磁盘fixture、模块替换或依赖；不改脚本/权威文件、CI、预算、套件分区、六图正文、业务/API/schema。未来实施树/分支 `process/t00-documentation-fact-authority-tests-20261022` 尚未创建，本轮不授予test文件写权。批准后须重新核对main/CI/PR/保护/WIP及单写交接，再经process工具建立；日期调整同步登记。

### 四组18个拟议单因素场景

| 组 | 每例只改一个字段或数组 | 精确目标 |
| --- | --- | --- |
| A，7例 | catalogSummary.entries变为原值+0.5；writeRoutes分别变字符串、0；writeIdempotencyBehaviorProofRequired=-1；reviewRequired=原proof-1；productionNoGo=原entries-1；catalogErrors变单合成错误数组 | `authority:apiCatalog` |
| B，2例 | repositoryGovernanceReport.ok=false；markdown.total变原值字符串 | `authority:repositoryGovernance` |
| C，4例 | sqliteSchemaFacts.head=原head-1；tableCount变原值字符串；tables=null；tables副本删除末项 | `authority:sqliteSchema` |
| D，5例 | e2eFacts.root、resident、pwa分别0；total=原total+1；specFiles变原值字符串 | `authority:e2eInventory` |

拟四个新增顶层测试/18循环场景，不冒充18个顶层测试。每例独立合法repositoryState clone，先确认report.ok=true且精确目标check恰一项/为true，修改一个值后report.ok=false且该唯一目标false；仅反转已改字段/数组后与完整原state深相等，不能重置整个文档或子对象掩盖额外变化，不复用buildReport结果计算预期。允许其他检查同时失败，不由前序无关报错替代目标拒绝。

这里“单因素”仅指单字段/数组，不等于独立内部条件或MC/DC：entries小数会同时破坏整数和productionNoGo相等约束，tableCount字符串会同时破坏类型与长度严格相等，分区0会同时破坏正值和总和。不宣称各布尔子条件独立证明、变异充分或全部工具/边界覆盖；不据现代码推断未登记输入安全。

### 未来测试、验收与回滚（均待批准）

获批后先跑既有 `node --test --test-reporter=tap --test-concurrency=1 test/documentation-fact-drift.test.js` 基线，新增后同命令零失败零跳过，合法正向及旧22测试保留；登记真实testId/窄证据后按单写交只读独审、精确冻结、上述18项串行门禁和最终证据独审执行。本轮不登记TEST034执行testIds/evidenceIds、不运行18场景；本候选或PR365的通过不能替未来验证。

若未来暴露工具缺陷、异常逃逸、需要第四文件、权威/运行时/CI/预算变化或专业决定，保留复现并停止扩围集中另批，不改工具修绿。未来测试回滚只撤新增四测试及相应治理增量，保留旧22项、机器权威、TEST033收口和历史证据，无数据/schema/运行回退。专业签署由用户协调，运行时实现、OPS059正式实施和上线另批。


## TEST-033 批准实施与证据（2026-10-22）

用户批准原三文件测试实施，四组19个单因素场景。仅取代下方待审PLAN的实施状态，历史原日期和事实保留。准确写范围为 `test/documentation-fact-drift.test.js`、`config/lifecycle-governance.json`、`ROADMAP.md`；T00协调者唯一写者，独审只读。不改工具、机器权威、运行器、业务运行时、CI、依赖或测试分区。专业签署由用户协调；运行时实现、OPS-059正式实施、推送、合并和上线另行批准。

在最新主线 `7e9d238a26a0c888d78b3adf2421383357af7b64` 经process建立的已登记树/分支 `process/t00-documentation-fact-negative-tests-20261021` 继续；原脏主目录和旧冻结树不动。主线CI39565755105 attempt1九作业成功、开放PR零且保护有效，仅作基线，不替本片验证。新树无本地Codex配置，不宣称自动继承配置或切换模型。TEST033验证中/已实现、WIP3/5，未关闭或集成；其他任务、专业未决及六域NO-GO不改。

### 实际单因素保护和窄验证

A四例覆盖DATA_MODEL受管章节的head、table、migration当前版本及空库目标；B六例覆盖两份唯一API行的write/proof/review值；C三例覆盖对象存储权威ok/decisionStatus/implementationAuthorized；D六例覆盖首发权威ok/status/productionReady和三review数组。四个新增顶层测试、19循环场景，不冒充19个顶层测试，不宣称全部工具条件覆盖。每例独立合法clone、目标检查恰一项先真后假；A/B局部token命中一次且变化、保留章节外文本和CRLF；仅反转被改单token或字段后完整state与原状态深相等，保留旧断言。

实际专项命令 `node --test --test-reporter=tap --test-concurrency=1 test/documentation-fact-drift.test.js`：变更前18通过，变更后22通过，均零失败零跳过。外置 `.codex-platform-evidence/documentation-fact-negative-tests-20261021/` 保留baseline-tests/narrow原始日志、真实命令/时刻/退出回执；narrow.log SHA-256 `6bdee025c5e3751eb7a82a5ae20498352c431b9393c9581041d617c3f43ed183`。process和文档事实窄验证实际退出0；不是最终18门禁、独审或生产证据。

### 单写交接、冻结、串行门禁和回滚

T00完成三文件后停写交只读独审，无未决P0–P2后冻结commit/tree/三文件摘要。18项严格串行：governance:lifecycle → repository:governance:verify → documentation-facts:verify → process:verify → routes:check → routes:test → architecture:test → process:test → platform:iterations:test → build → lint → typecheck → test:unit → test:integration → test:smoke → test:all → security:browser:verify → static:test。重型不并行，冻结后源变化重新独审冻结及验证，最终原始证据再独审；此段不预填通过。重叠套件不累加、环境跳过不算通过，不宣称本地真实PG或Chromium E2E。

旧PR364封存中的“未来TEST033树不存在”仅为当时事实。本次批准合法建树后保留旧封存，以固定摘要核对178发布、92合并前及82本地绑定；仅为不可变历史证据完整性，不是旧完整验证器重放，也不验证本片。

回滚仅撤本片新增四测试及对应TEST033治理增量，保留旧测试、权威、工具和历史证据；无数据/schema迁移。若需第四文件、工具/运行时/CI修复或专业决定，保留复现并停扩围、集中另批，不弱化断言。


## 2026-10-21 TEST-032台账收口与下一测试切片规划

用户仅批准本次TEST032台账收口及下一独立切片梳理、登记供审批。当前源范围仅本路线图和 `config/lifecycle-governance.json` 两文件，T00协调者唯一写者、独立审查者只读；本候选自身仍须窄验证、独审、冻结、18项串行门禁及最终证据独审，不复用旧绿灯。专业签署由用户协调，运行时实现、OPS-059正式实施及本次新提交推送、合并和上线均另行批准。下方旧日期和阶段记录保留，不解释为当前授权。

### TEST032限定交付收口依据与边界

[PR363](https://github.com/xujiann/chronic-care-platform/pull/363) 将冻结 `356917c04de454e2d9ed1e46330e416d88f55d15` 依保护规则squash集成为 `a47a9e8ebb57bf6563c50d5a43d20f1cd3232d41`，同tree `866291761946ba36ae0f3f29056d4c52d1cb18d3`、单parent `88090d92e0795951572cd0ba01f241118379882e`。源码独审、18项本地串行门禁和最终证据独审通过；PR CI39543658323/main CI39550003419各attempt1、九项成功，每轮单测与集成4083通过/45环境跳过，独立真实PG45零跳过、Chromium76、依赖审计passed。重复套件及两轮结果不累加，跳过不算通过；Pages39550003381只为静态预览，不是生产上线。

旧封存证据 `.codex-platform-evidence/repository-governance-negative-tests-20261020/publication-20261021/delivery-publication-final.json`，SHA-256 `31275620bf53989db8414d1932e371868ab2fa7db3a3e72b26d4c99d9916293b`。本轮已重核191发布、101合并前与113本地传递绑定，并重新GET核实PR已合并、main精确SHA、九绿CI、保护/rulesets及开放PR零。原本地integration执行中断及PR观察进程中断没有完整退出回执，未知值保留、部分日志不覆盖；各自恢复单独记真实退出。main前两次观察因TLS读取失败退出1，第三次观察同run成功，未重跑CI、未重复合并。不把恢复命名或文件时间补造为旧进程成功。

仅将TEST032限定测试交付改为已关闭/已集成，补EVD-PR363-INTEGRATION与PR/CI引用，原需求、断言、验收及开放风险保留。OPS-040/SEC-016/OPS-059/GOV-045等所有其他旧任务、专业未决、三父Proposed、黄金场景及六域NO-GO整条不改。WIP从3降为2/5；TEST033待批准不占WIP。MAP-MODULE仅增加TEST033 gap，原gap保留，无新运行模块或接口，不新增递归GOV收口任务。

### 本轮单写、验证及回滚

从最新fetched `origin/main@a47a9e8e` 经process:plan/create建立 `process/t00-test032-closeout-next-test-plan-20261021`，原脏主目录、旧冻结树及历史证据不改。新树无 `.codex/config.toml`，不宣称自动继承模型配置；独审使用项目显式审查角色。批准范围是两文件治理事实及待审PLAN，不是未来三文件测试实施。

窄验证为既有生命周期、仓库治理与文档事实漂移测试，以及process:verify/documentation-facts:verify；不新增断言或伪填TEST033结果。独审无未决P0-P2后冻结精确commit/tree/两文件SHA-256，串行执行 governance:lifecycle → repository:governance:verify → documentation-facts:verify → process:verify → routes:check → routes:test → architecture:test → process:test → platform:iterations:test → build → lint → typecheck → test:unit → test:integration → test:smoke → test:all → security:browser:verify → static:test。原始命令、起止、退出码、日志及跳过绑定外置 `.codex-platform-evidence/test032-closeout-next-test-plan-20261021/`，最终证据再独审；冻结后源变化必须重新审查/冻结/验证。

本轮回滚只撤两文件本次增量，恢复旧台账状态；不修改已集成的TEST032测试、PDF/来源、工具、CI、业务或历史证据。未来若单独撤TEST033候选规划，不撤已核实的TEST032收口。本轮登记时自身门禁尚未完成，不预填结果；本次冻结待用户另行决定推送/合并。

## TEST-033 文档事实漂移单因素拒绝测试保护（待审）

### 准入、选项和准确范围

本候选为中风险、待批准/未建设、approval.pending，不占WIP；仅本PLAN登记获准，测试实施须用户另批。复用现有 `scripts/documentation-fact-drift.js` 的只读导出和既有 `test/documentation-fact-drift.test.js`，不新增工具、模块、依赖、helper、磁盘fixture或模块替换，不改六图正文/机器权威/测试分区/CI。它不消费OPS040/SEC016/OPS059/GOV045的运行或专业能力；dependencies为空表示技术保护独立，不是绕开高风险DAG。

已确认缺口是测试粒度而非已发现的工具缺陷：现有SQLite两数值和migration两值同时漂移、API proof/review组合变更，不能分别证明各条件；对象存储权威目前只有productionReady拒绝专项，首发范围权威六条件尚无分别负例。选项是维持组合保护、修改工具或补独立负例；推荐只补独立负例。仍未覆盖的migration其他字段及相邻拒绝条件留作后续，不宣称全工具覆盖。

| 未来准确文件 | 未来写权和允许变化 |
| --- | --- |
| `test/documentation-fact-drift.test.js` | T00唯一开发写者，仅下列四组新增顶层测试，保留全部旧断言 |
| `config/lifecycle-governance.json` | T00，仅本候选审批后实施状态、可执行testId、真实证据与必要gap |
| `ROADMAP.md` | T00，仅本候选PLAN和实际验证事实 |

拟议实施树/分支 `process/t00-documentation-fact-negative-tests-20261021` 尚未创建；获批后须重查main/CI/PR/保护/WIP和单写交接，再经process工具建立，日期调整同步登记。实施开发者完成后停写交给只读独审；任何源变化重新审查冻结。本轮不交付该测试文件写权。

### 四组19个拟议单因素场景

| 组 | 独立变更（每例仅一因素） | 精确目标检查 |
| --- | --- | --- |
| A，4例 | 仅唯一受管文档章节的SQLite head、table数、migration当前版本及空库迁移目标各自漂移；不改sqliteSchemaFacts权威 | `dataModel:sqliteSchemaFacts` 两例、`dataModel:migrationFacts` 两例 |
| B，6例 | roadmap/moduleMap各自唯一受管API行的write、proof、review数值分别漂移；entries和其他字段不变 | `roadmap:apiCatalogFacts` 与 `moduleMap:apiCatalogFacts` 各三例 |
| C，3例 | objectStorageReport的ok、summary.decisionStatus、implementationAuthorized分别改变；不重复已有productionReady负例 | `authority:objectStorageDecision` |
| D，6例 | productionReleaseScopeReport的ok、status、productionReady及repositoryReview中apiReviewRequired/collectionReviewRequired/collectionRepositoryPlanMissing三数组分别置为合成非空 | `authority:firstReleaseScope` |

每例从合法repositoryState独立clone：先确认基线report.ok及目标check为true；A/B只在唯一受管局部替换一个token，断言命中一次且确实变化，不能用全局replace掩盖多改；C/D只改一个字段，其余前置保持。变更后report.ok=false且精确目标check.passed=false；不能由前序无关错误代替目标拒绝，不复用buildReport结果计算预期。四个顶层测试/19个循环场景不冒充19个顶层测试。

### 未来测试、验收和回滚（均待批准）

批准实施后先运行既有 `node --test --test-reporter=tap --test-concurrency=1 test/documentation-fact-drift.test.js` 基线，新增后同命令零失败零跳过；再登记实际testId和窄证据。保留所有旧断言，合法正向仍通过。窄治理→只读独审→精确冻结→上述18项串行门禁→最终证据独审；本次两文件治理测试或PR363旧绿均不替未来三文件候选。

若暴露工具缺陷、需要第四文件、改变权威合同/运行器/CI/预算或专业决定，保留复现并停止扩围，集中另批，不弱化断言修绿。未来测试回滚只撤新增断言与对应治理增量，保留全部旧断言、机器权威、TEST032已核实交付和受控历史证据；无数据库/schema/数据/运行状态迁移或回退。专业签署由用户协调，运行时实现、OPS059正式实施、推送、合并和上线始终另行批准。

## TEST-032 文档与PDF治理拒绝路径测试保护（2026-10-20）

用户批准 `USER-TEST031-CLOSEOUT-TEST032-THREE-FILE-IMPLEMENTATION-2026-10-20`：TEST-031台账收口及本片测试实施，总源范围仅 `test/repository-governance.test.js`、`config/lifecycle-governance.json`、`ROADMAP.md`。本轮不推送、合并或上线，不修改工具、PDF、业务运行时或CI；专业签署仍由用户协调，运行时实现与OPS-059正式实现另批。下方旧日期/阶段记录保留，不重写为当前授权。

### TEST-031交付收口依据

[PR362](https://github.com/xujiann/chronic-care-platform/pull/362)已将冻结 `44096097abe420b9a183179a260b7361a438be10` 按保护规则squash合并为 `88090d92e0795951572cd0ba01f241118379882e`，同tree `15ac2cbe87e532577ddc361d06c68e3e956e0419`、parent `e1e3cc4a378ba86c1ee7c13f304d982edbd9d2e6`。本地源码独审、18串行门禁及最终证据独审通过；PR CI39357661190与main CI39358907256均attempt1、各9作业成功。每轮单元/集成4078通过、45环境跳过，独立真实PG45零跳过、Chromium76和依赖审计passed，不跨轮或重叠累加。Pages成功仅静态预览，不是生产上线。

旧最终发布证据 `.codex-platform-evidence/standard-runner-failure-tests-20261020/publication-20261020/delivery-publication-final.json`，SHA-256 `9d4f7a0dd70521e4379b675bbefe11cff55d3b2b61167072070983fd1ed0c46b`。本轮重核183发布绑定、90合并前绑定及87本地传递绑定，并重新GET核实PR已合并、当前main及九绿CI；保护/rulesets未变、开放PR为空。原main首次观察退出/完成仍未知；其startedAt源自日志birthtime、lastObservedAt源自mtime，均非精确进程/CI时刻；第二观察同run实际成功，未重跑CI、未重复合并。

仅将TEST-031限定测试交付关闭/已集成，补EVD-PR362-INTEGRATION与PR/CI引用，保留原需求/范围/验收和开放风险；不把旧证据当本片TEST-032通过。其他旧任务（含OPS-040/SEC-016/OPS-059/GOV-045）整条、专业未决、三父Proposed、黄金场景及六域NO-GO保持，不新增递归GOV任务。先释放TEST031治理写范围，WIP3降2，再登记独立TEST032回3/5；MAP-MODULE只新增本任务gap，保留旧gap。

### 基线、选项和单写范围

从最新fetched `origin/main@88090d92` 经 `process:plan/create` 建立 `process/t00-repository-governance-negative-tests-20261020`；本树无 `.codex/config.toml`，不宣称自动继承模型配置。原脏主目录、冻结树和证据不改。协调者T00是三文件唯一写者，独立审查者只读；不并行重型测试，冻结后修改须撤销冻结、重新审查和验证。

本片复用Accepted `docs/adr/2026-08-23-repository-documentation-and-artifact-governance.md`及既有导出，仅加强测试安全网，不改公共合同、安全模型或部署拓扑，不新建ADR/模块/运行边，不机械改六张地图正文。机器台账无对应历史TEST-001任务，不虚构依赖；`dependencies=[]` 表示独立技术测试不消费业务/专业能力，不删除真实依赖。

选项：维持仅现有组合负例会漏检独立分支；修改工具/制品不在授权内。采用现有测试文件加法、合法基线独立克隆及精确错误；不新增helper/依赖/磁盘fixture或模块替换，不调用外部材料，不宣称已发现工具缺陷。

| 准确文件 | 唯一写者与允许变化 |
| --- | --- |
| `test/repository-governance.test.js` | T00，仅下列五组新增测试，全部旧断言保留 |
| `config/lifecycle-governance.json` | T00，仅TEST031收口、本任务/需求/风险/testId/实际证据及MAP-MODULE新增gap |
| `ROADMAP.md` | T00，仅本PLAN、旧片收口事实及本片实际窄验证记录 |

### 拟实施的五组单因素拒绝保护

1. Markdown八例：总数、总路径摘要、current/snapshot/superseded三分类各自count和pathDigest。每例只改一个值，合法前序字段保持，精确错误；原snapshot内容负例继续保留，不重复宣称新增。
2. PDF清单两例：现有路径缺一项或增加一个合成未登记路径，使用现有options.paths并保持排序；合法清单先验证，测试不创建/删除PDF。
3. PDF政策与来源元数据六例：manualEditAllowed、retentionReason、introducedCommit、generation.status、producer、provenanceEvidence分别单独改变，精确错误，不能由前一校验掩盖。
4. PDF声明文件两例：verifier或sourcePaths各替换为明确不存在的合成路径，精确source is missing错误；不打开引用目标、不清空sourcePaths冒充当前必填规则，不改源文件。
5. PDF二进制指标两例：bytes或pages分别偏移，正确sha和另一数值不变，分别命中共享漂移错误。仅证明当前实现的字节/声明页数门禁，不证明PDF语义、布局、生成器可用性或专业接受。

### 测试、冻结、验收与回滚

已建立的新树原专项基线为6/6通过、0失败/0跳过；`npm ci`成功、锁文件未变。实施后同命令 `node --test --test-reporter=tap --test-concurrency=1 test/repository-governance.test.js`，五组共20个循环场景，不冒充20个顶层测试。窄治理依次运行governance:lifecycle、process:verify、repository:governance:verify和documentation-facts:verify；旧PR362不替本轮结果。

源码独审无未决P0-P2后冻结精确commit/tree/三文件SHA-256，严格串行执行：governance:lifecycle → repository:governance:verify → documentation-facts:verify → process:verify → routes:check → routes:test → architecture:test → process:test → platform:iterations:test → build → lint → typecheck → test:unit → test:integration → test:smoke → test:all → security:browser:verify → static:test。最终独审核对准确冻结、原始日志/退出码/摘要、顺序及环境跳过；未执行项不报通过，重叠不累加。外置证据目录 `.codex-platform-evidence/repository-governance-negative-tests-20261020/`，不进入源码/制品。

回滚仅撤本轮新增断言和两治理文件对应增量，保留全部旧断言、PDF本体/来源/摘要、历史证据、原业务/专业未决及生产限制；无数据/schema/回执/key或运行状态回退。发现工具缺陷、需要第四源文件、改清单/预算/CI或专业决定即停在复现并另批，不弱化测试。本PLAN登记时新增测试与冻结后门禁尚未执行，结果随后如实记录；本次新冻结推送合并上线另批。

### 本片实施与窄验证记录（冻结前）

三文件单写实施完成，既有测试仅加法新增五个顶层测试、20个单因素场景，原断言全保留；原专项6/6、新专项11/11，均0失败/0跳过。`narrow.log` SHA-256为 `a15e9480089bca505125a9b983bb9ebb724c1051d21de53a409a5c56e8c50bd7`，实际命令、起止、退出码和日志字节见外置 `narrow.json`。只记TEST032验证中/已实现和本片专项证据，不预支后续源码独审、冻结18门禁或集成；TEST031仅按旧精确交付收口，其余旧任务/风险/专业未决、六域NO-GO和WIP3/5保持。源码独审和准确冻结后的完整门禁随后另验，本次新提交无推送合并上线授权。

## TEST-031 标准测试运行器失败路径测试保护（2026-10-20）

用户批准 `USER-TEST031-THREE-FILE-IMPLEMENTATION-2026-10-20` 仅本三文件测试切片实施，非运行时；专业签署由用户协调，运行时实现、OPS-059正式实现、推送、合并和上线另行批准。该授权不覆盖文档/PDF负测备选，不新增递归GOV任务。

### 基线、依赖与单写交接

新树 `process/t00-standard-runner-failure-tests-20261020` 从最新 fetched `origin/main` 的 `e1e3cc4a378ba86c1ee7c13f304d982edbd9d2e6` 创建，同原规划冻结树 `66f24174312f943b71f46aadd1fdfdaf32767905`。开工核对主线CI39222672635及Lifecycle gates39328721182成功、开放PR为空、strict required checks `complete-unit-test`/`test` 不变；旧冻结树和脏主工作区不改。普通fetch曾报告旧工作树元数据自动清理权限警告，未手工清理，主线SHA以只读API再次核实。

本片保护 `scripts/run-standard-test-suite.js` 既有技术行为，文字基础线是 `ENGINEERING_GOVERNANCE.md` 的标准测试合同；机器台账没有TEST-001，不虚构依赖，也不任意挂已关闭任务。`dependencies=[]` 因不调用业务/专业能力，不是删除真实业务依赖；OPS-040/SEC-016/OPS-059及GOV-045整条、六条专业未决、风险和生产矩阵保持。无公共接口、数据Owner、schema、运行边或拓扑变化，不新建ADR或机械修改六张地图；MAP-MODULE仅增加本任务gap。批准登记WIP由2变3/5，不解除开放高风险阻断。

| 准确文件 | 唯一写者与允许变化 |
| --- | --- |
| `test/standard-engineering-gates.test.js` | 开发agent，保留旧断言，仅新增下列三组六场景 |
| `config/lifecycle-governance.json` | T00主控，新增本任务/需求/风险/可执行testId/本片证据与gap，不改旧记录 |
| `ROADMAP.md` | T00主控，仅本PLAN和本片真实验证记录 |

开发agent不改治理，第二开发角色只读核对证据设计；独立审查角色全程只读。主控登记完成后明确交付单文件写权，开发结束后停写并返回diff；审查无未决P0-P2再由T00冻结，任何后续修改撤销冻结并重新独审和门禁。工作树本地无 `.codex/config.toml`，不宣称自动继承模型配置；子agent按项目显式角色配置选择。

### 六个确定性场景与独立预期

1. 四个配置负例：规范化后重复integration路径、smoke缺失文件、未知isolated套件、isolated.unit包含属于integration的API。每例使用独立内存配置，断言validation失败及具体错误，`listStandardSuite("unit", config)`抛错，不写配置文件。
2. 中段隔离：合成a/b/c/d/e，c隔离，批大小**3**；严格得到 `[a,b] / [c] / [d,e]` 和 `false/true/false`，展开等于原序列且不重复。此批大小使隔离前pending未满，保护隔离前flush分支，而非仅保护满批逻辑。
3. 第二批失败：仅现有`spawnSync`/`now`/`batchSize`注入，integration批大小2，首批0、第二批7；严格两次准确Node argv/execPath/cwd/stdio/windowsHide，无后续或真实子进程。当前66文件/API首位且唯一隔离，计划批数独立数学预期`1+ceil((66-1)/2)=34`，基线变化须先重验。`tests/batches`是计划总数，不冒充实际执行数；假时钟初100、每次+5，批耗时`[5,5]`、总耗时25，`ok=false/failedBatch=2`且仅一条metrics与返回对应，不要求status7透传。

不调用被测batch builder计算失败用例预期，不做源码替换/模块monkeypatch，不新增helper、依赖、磁盘fixture或真实子进程。stdout捕获沿用现有模式并`finally`恢复；假时钟不设置真实耗时阈值，不改变标准runner默认批大小、成员顺序、断言、超时或CI预算。

### 验证、冻结与回滚

先执行专项原基线，再执行新增后的同一命令：`node --test --test-reporter=tap --test-concurrency=1 test/standard-engineering-gates.test.js`。执行治理/所有权/仓库窄门禁，实际结果和跳过项才进入本片外置证据，不预填通过，不以旧CI替代。独立源码审查通过后冻结准确commit/tree及三文件SHA-256，再严格串行执行：

`governance:lifecycle` → `repository:governance:verify` → `documentation-facts:verify` → `process:verify` → `routes:check` → `routes:test` → `architecture:test` → `process:test` → `platform:iterations:test` → `build` → `lint` → `typecheck` → `test:unit` → `test:integration` → `test:smoke` → `test:all` → `security:browser:verify` → `static:test`。

最终独审核对冻结完整性、18项顺序/退出码/原始日志及摘要、专项实际场景和跳过项；重叠套件不累加，未执行项不报成功。外置证据位于项目内仓库外 `.codex-platform-evidence/standard-runner-failure-tests-20261020/`，只记录本片开发与合成测试元数据；无生产连接或专业原件读取。

若发现工具真缺陷、需第四文件/helper/新行为/预算或CI改动，停止本片扩展并提交复现另批，不改工具或弱化预期。回滚仅撤新增断言及两份治理对应增量，保留旧断言、任务、未决、风险和历史证据；无数据库/schema/回执/key变更。冻结后改动必须重新审查、冻结和必要门禁。本PLAN登记时尚未实施或运行本片新测试；后续真实结果以外置精确冻结证据为准，未获推送、合并或上线授权，六域生产NO-GO不变。

### 实施与窄验证记录（冻结前）

开发单写交接完成，仅既有测试文件新增125行、三组六场景，原断言未删改。主控执行原专项9/9通过，新增后12/12通过，均0失败/0跳过；计数是顶层Node测试，四配置场景在一个参数化循环内，不冒充新增六个顶层测试。`governance:lifecycle`、`process:verify`、`repository:governance:verify`窄门禁均exit0；本树`npm ci`成功，锁文件未变。TEST031仅记验证中/已实现并绑定本片专项证据，不预支冻结18门禁或集成。

原始`narrow.log` SHA-256为`5564387edc8494f4384ae599f52ca62cbb4394463da5d730a110958759bfac29`，命令/起止/退出码/日志字节和摘要见本片外置`narrow.json`；原基线与安装证据各独立保留。全部旧台账记录保持，仅MAP-MODULE新增本片gap，WIP3/5、六域NO-GO不变。完整源码独审、准确冻结及18串行门禁与最终证据独审随后另验，不以本段预报通过；本轮无推送、合并或上线授权。

## 规划交付收口与高风险PLAN准入材料汇总（2026-10-19）

### 本次收口的事实与边界

[PR360](https://github.com/xujiann/chronic-care-platform/pull/360)已将冻结08d77fac7ca95d7fb82088b6a9d96008e1788a82保护squash合并为main7933288737bb37604e349be9294ea5d651a623cb，同tree2041245bfd926b8cd7d21dab5b3ccc5d5160e143、parent5a1ac2f5。PR CI39208104596与main CI39209507509均为attempt1、各9项成功；每轮单元/集成4075通过、45环境跳过，独立真实PG45零跳过、Chromium76、依赖审计passed。PR前三次观察网络读取中断和额外TLS诊断失败原件、第四次成功观察均保留；main首次观察成功，未重跑CI，未绕保护，唯一sha-bound PUT；Pages仅静态预览。

受控旧发布最终证据：.codex-platform-evidence/access-observability-high-risk-plan-20261019/publication-20261019/delivery-publication-final.json，SHA256=e75208b133d2196c85809cc6569626b03ce385545ef8e787ddaed24059f2e6b6；186个发布绑定及原本地传递证据已重核。它只证明旧规划发布闭合，不证明本轮新四文件验证、遥测功能、专业接受或真实现场验收。

本轮仅收口该规划交付并归并既有PLAN-ACCESS-OBS-HIGH-RISK-20261019的P01–P06、F01–F09、C01–C16及OBS01–OBS08索引，不另建任务、PLAN、签署系统或实施合同。本节是当前协调入口，准确拟议路径、三轴及未来测试正文仍以紧随其后的原高风险PLAN为准，原OBS问题与受控提交格式继续保留；后续日期段落按当时状态阅读，不重写历史。

T00经process:plan/create从最新fetched origin/main@79332887建立process/t00-access-observability-admission-closeout-20261019，协调者唯一写config/lifecycle-governance.json、ROADMAP.md、CURRENT_ARCHITECTURE.md、MODULE_MAP.md，独审只读，Git与重型测试串行。机器仅追加EVD-PR360-INTEGRATION、GOV045证据关联及RISK-GOV045追踪；GOV045保持已关闭/已集成、runtimeCapability=false、六条未决逐字保留，风险open/mapgap保留，OPS040/SEC016/OPS059整条、Owner/approval/writeScopes/testIds/依赖及WIP2/5不变。原脏主目录、既往冻结树和证据不改。

### P01–P06：当前实施准入缺口及所需输入

以下均仍阻断实施，不将规划、引用摘要或用户协调视为技术/专业接受；材料未提供不等于外部不存在。

| 既有索引 | 仍缺的准入证据 | 需用户确认或协调提供的受控输入 |
| --- | --- | --- |
| P01 原任务与单写交接 | 真实原Owner权限、停写/接收、生效边界及联合验收未核 | 原OPS040/SEC016逐文件交接包，含源/目标有权责任方、授权依据、精确基线、双方停写/接受与撤销条件；保持原任务内方向，不借GOV045关闭绕依赖 |
| P02 高风险PLAN与必要决策 | 高风险实施PLAN未批准；F02共享投影及相关测试不在原SEC016白名单，端口/隔离方案未Accepted | 明确拟批准的精确文件及首片排除项；必要限域决策的受控审查结论。需新ADR时，先另批准确路径、索引及分类范围，不改旧Accepted历史或本轮新增ADR |
| P03 专业接受 | OBS01–OBS08全待提供/待签/待核，未确认适用性及相互一致性 | 下表八组意见包及真实签署权限凭据；不适用/延期亦须有权专业方明确界限，技术方不能豁免 |
| P04 原任务范围与真实依赖 | F01–F09只是最大拟议路径，真实单写交接、机器范围及所需依赖未获更新授权 | 由原责任方确认最小实际源/测试范围及跨域影响；获批后再登记，不新增旁路任务、删依赖或改WIP/验证器。需要第十个路径或新helper时先扩围 |
| P05 测试、资源与回退 | C01–C16新遥测断言未实现未运行；预算/隔离及现场验收未证明 | 源分支→三轴映射/真实端口故障点、容量/基数/时间/溢出/缺样和隔离验收方案、原行为回归及回退责任；参数由有权方提供，不用mock或CI代现场 |
| P06 执行与发布授权 | 实施授权、后续发布及生产授权均未取得 | 材料核验后另行明确高风险实施批准；推送/合并按精确冻结SHA另批，生产另审；本轮只完成文档自身独审/冻结/18串行门禁，不预支通过 |

已确认的待审方向不变：原任务内限域续作；首片拟仅command覆盖、业务/提交/响应三轴分离，response固定unobserved，不等于交付失败、零写或回滚；只拟有界、最小、非持久本地技术投影。原路径隐私和客户端相关ID风险仍未修，不增加出口、关联、health、SLO、持久化或新拓扑；资源及语义隔离不能证明则不接线。2000条业务容量不作遥测容量批准，通用PG绿灯不作本声明PG/多实例准入。

### 单写交接包：角色只是责任域，实际接受均待核

| 既有拟议分工 | 拟议准确范围引用 | 实施前交接要求 |
| --- | --- | --- |
| T04／OPS040写者 | F01/F05/F06 | 原命令与两份专项原Owner逐项停写、新写者接受；原developer_a/b历史安排不能由本表自动改写 |
| T00／SEC016写者兼集成者 | F02/F03/F04/F07/F08/F09 | 共享端口/相关测试范围增补及必要Accepted先获准；组合根仅既有factory接线，不借此改路由或指标出口 |
| T01核验、T02审计数据责任域及适用专业方 | 原只读调用链与审计/隐私政策 | 仅明确核验/会签/验收责任，不写T04声明、不迁移原dataAccessLogs/securityEvents Owner |
| 独立审查者 | 只读源码、差异和证据 | 不共享写责任；实施前/冻结前及最终证据独审，重型门禁由T00串行调度 |

每份交接包沿用原PLAN字段：原任务ID、源/目标责任方及各自授权依据、基线commit/tree/材料版本、逐文件范围、原方停写与新方接受凭据、未决与ADR/专业依赖、测试/集成/联合验收/回退责任、生效及失效/撤销/重新交接条件。签署人、签署时间、批准范围和结果均待提供/待核，不代填。任何源方未停写、新方未接受、范围重叠或版本冲突均不启动实施；清楚列出冲突并交用户协调。

### OBS01–OBS08：沿用原待签索引的材料收集入口

本表仅汇总既有专业待签事项，不形成第二套签署事实源；八组全部仍待提供/待签/待核，意见和参数不预选。优先协调OBS01/02/03/08，OBS04–07可并行收集，但任何适用前置不得省略；不能以首片不实现health/SLO为由自行豁免相关专业接受。

| 既有组 | 需协调有权方提供的材料及裁决点 |
| --- | --- |
| OBS01 | 声明用途与本人知晓不追认合法性、三轴/新建/重放/拒绝/unknown、command覆盖口径及业务授权依据 |
| OBS02 | 首片不关联/不透传客户端ID的信任边界；未来内部关联的来源、生命周期和传播输出要求，不能将客户端ID当身份或命令权威 |
| OBS03 | 最小字段/原路径隐私风险处置、输出和访问控制、采样/留存/销毁、原审计与遥测隔离政策；真实值待签，无出口不等于全链路隐私完成 |
| OBS04 | 有效样本/缺样/drop/unknown/重启口径；SLO/告警的本片适用处置、参数、生效及接收升级责任；本片不计算不代表已获豁免 |
| OBS05 | 本片不加专属健康的边界、诊断权限与无副作用只读约束、后续验收责任；不得以追加业务审计的GET作探测 |
| OBS06 | 可信本地端口、样本/状态/基数/CPU内存预算，故障/超限/溢出/清理/重启及隔离验证责任；catch/非await或移锁外均非资源保证 |
| OBS07 | 已提交丢响应/提交未知的受控核验、值守升级、恢复/对账权限及演练要求；不自动补偿、不删声明/回执/key、不重封审计 |
| OBS08 | 实际Owner授权和停写/接受、原高风险范围/必要Accepted与联合验收/回退、T02数据责任不迁移的会签依据 |

### 集中提交给用户确认及提供的受控材料

需您确认的是协调及授权边界，不是由您代签各专业意见：

- 指定专业协调责任域、受控存放/提交渠道和有权复核方；提供何种材料以及允许读取的准确范围。尚未收到这些授权，不自动打开任何引用或连接生产。
- 协调原Owner逐项交接，并确认将来实施批准所对应的任务、最小准确文件范围、非目标及必要决策范围；当前仅待审方向，不因本轮收口授予实施权。
- 收齐并经有权方核验适用材料后，单独决定是否批准高风险实施PLAN。专业不同意、有条件、过期或冲突须先列明，不以总括“批准”替代签署或豁免。
- 测试/独审/回退及联合验收责任需在实施登记前确认；新推送/合并必须绑定届时冻结SHA另批，上线与OPS059正式实现仍各自另批。

材料只分为原任务交接包、限域决策/范围包、八组OBS意见包和测试/隔离/回退验收方案包；它们都沿用原受控提交格式，不新增schema、CLI、自动验签器或生产连接。请在用户指定渠道逐份填写：

| 待填写字段（原格式汇总） | 本轮状态 |
| --- | --- |
| 既有P/OBS/原任务关联、材料名称/版本、适用PLAN、commit/tree、环境和准确范围 | 待提供/待核 |
| 真实来源、签署/复核者权限依据及不透明受控引用 | 待提供/待核，真实身份材料不入Git |
| 专业意见、依据/限制、依赖/冲突、必要参数及仍未决项 | 待签/待核，不预选决定或代填数值 |
| controlledRef、版本、内容SHA-256、关联签署凭据及被允许读取的材料范围 | 待提供/待核，不创建假引用或假摘要 |
| 签署/生效/失效及变更重签、交接撤销条件 | 待提供/待签，不代填日期期限 |
| 有权复核者核对原文/摘要、来源权限、版本范围、有效性及一致性的记录/退回处置 | 待核，不预写通过 |

Git仅保留获准最小不透明引用、版本和SHA-256，不提交原文、真实人员清单、患者/审计内容、原路径、凭据/连接串/私钥或原始provider/告警正文。格式或摘要齐备不是原文匹配、真实授权、签署有效、专业接受或准入证明；未核、冲突和失效保持待核/退回，原件与失败核验记录均保全。OPS059的GS03 S01–S09及其全部前置整条保持，不借OBS签署代替，也不运行其固定校验器判定本PLAN准入。

### 本轮验证、冻结与回退边界

先重核旧闭合证据及19个只读源/测试/ADR锚点，运行既有9文件151项窄测及四文件/全台账不变性核验；新文档独审通过后冻结精确commit/tree/四文件SHA，再依次执行既有18门禁：governance:lifecycle、repository:governance:verify、documentation-facts:verify、process:verify、routes:check、routes:test、architecture:test、process:test、platform:iterations:test、build、lint、typecheck、test:unit、test:integration、test:smoke、test:all、security:browser:verify、static:test。新候选实际结果与最终证据独审完成后单独归档，不以PR360旧CI或文字计划冒充本轮已通过，也不把未来C01–C16当已执行遥测测试。

回退只撤本轮四文件台账/协调清单增量，保留历史、原声明/回执/审计、测试、受控原件与全部证据；无迁移、现库或业务状态回滚，不删除key、不重封审计。需人工或专业裁决的未知保持未决。本轮不实施运行时、不正式实现OPS059、不推送/合并/上线；三父Proposed、GS03未建设、默认schema19/41及六域NO-GO不变。

## OPS-040／SEC-016 原任务内限域续作高风险 PLAN（仅待审规划，2026-10-19）

### 本轮授权与可核基线

用户确认原任务内限域续作为待审方向，并仅批准把高风险PLAN、单写交接和专业待签整理进原四文件（USER-OPS040-SEC016-HIGH-RISK-PLAN-DOCUMENTATION-ONLY-2026-10-19）。人读规划标识PLAN-ACCESS-OBS-HIGH-RISK-20261019，不是新task、运行协议、测试ID或已Accepted决策。本稿可供后续评审，但高风险实现PLAN尚未获实施批准，实际Owner交接及适用专业接受均未完成。

最新fetched origin/main为5a1ac2f5135ae0ba9c5231a39d6961101dd84be2；冻结375d822d经[PR359](https://github.com/xujiann/chronic-care-platform/pull/359)保护squash集成，同tree10f99a929803be23c2eebe1cd304ae7d21c07273、parent467080f2。PR CI39194928982/main CI39195982510各9成功、各真实PG45零skip/Chromium76/依赖审计passed；保护未变，Pages仅静态。旧发布最终证据.codex-platform-evidence/access-observability-implementation-plan-20261019/publication-20261019/delivery-publication-final.json，SHA256=ec6b2d4bb5b6c4924869bfdd5a29f133e3c1b10edaa9b8a0f2a2e9a1be0ad7a4，212个发布绑定及原本地传递证据已重核。四次PR和两次main观察TLS故障、真实成功观察及唯一sha-bound PUT均保留，没有CI rerun；这些只证明旧规划发布，不替本轮验证或专业/运行验收。

T00经process:plan/create建立process/t00-access-observability-high-risk-plan-20261019独立规划树，协调者唯一写config/lifecycle-governance.json、ROADMAP.md、CURRENT_ARCHITECTURE.md、MODULE_MAP.md；独审只读，Git和重型测试串行。原脏主目录、既往冻结树和证据不改。机器台账只追加旧PR359的证据引用、GOV045 evidenceIds及RISK-GOV045的本PLAN追踪；GOV045仍已关闭/已集成且非runtime、六条未决逐字不变，风险open/mapgap保留。OPS040/SEC016/OPS059及其风险、审批、Owner、writeScopes、testIds、依赖整条不变；WIP仍OPS040/SEC016两项、2/5，不新增递归治理或运行时任务。

### Problem、方案比较与限定推荐

原命令已有本人重验、锁/CAS、同事务审计和稳定回执，但业务结果、本次写提交确认及响应交付不能从HTTP码推导；write异常可能统一为503，壳层未知异常也可能映射400。通用HTTP统计和业务审计不构成专属运行观测，当前客户端相关ID与慢请求原路径风险未修。

选项A：保持原实现，仅继续整理；改动成本最低，但不关闭运行缺口。选项B：在原两高风险任务内，经另批准入后，仅按受审控制流形成三轴映射与有界非持久最小本地技术投影；复用原组合，不接外部出口，影响面可限域，但端口/容量/隔离及专业约束必须先获接受。选项C：直接完成八项观测、接外部sink或新增collector/worker；会扩大信任/数据/拓扑及专业边界，本PLAN不采用。推荐B仅为已确认待审方向，不是实现方案或端口已被Accepted。

目标是保持原业务/身份/锁/CAS/事务/回执语义不变，为获批终点构造D-META最小primitive投影；不传req/res/user/session/payload/receipt/error对象、居民/机构/事件/回执/幂等标识及其摘要、原path/query/header/错误正文/客户端correlation。不改变原dataAccessLogs/securityEvents权威，T02仍是数据责任域。投影不是事实源，不用于恢复业务、身份判断或对账账本。

本首切片拟仅coverage=command，命令前认证、解析及环境壳层拒绝不冒称已覆盖；responseKnowledge固定unobserved，不新接finish/close，不改原响应或回执字段。unobserved不等于交付失败、业务失败、未写或已回滚。原路径/相关信任修复、公共snapshot/buildRuntimeMetrics出口、对外HTTP/日志/告警投递、追踪传播、专属health、SLO计算、持久化/回填、PG/多实例、schema/现库/迁移、依赖/CI/部署和新服务/线程进程拓扑均不在此拟议首片。现有隐私风险仍开放；没有获签输出政策和可靠隔离，不把新投影并入既有出口，不宣称全链路脱敏。

### 三轴、覆盖与不变量（仅待审逻辑映射）

| 受审控制流 | resultClass拟议 | commitKnowledge拟议 | responseKnowledge与限制 |
| --- | --- | --- | --- |
| 本次写成功返回且确认来自原受审提交端口 | new-ack | confirmed-committed | unobserved；201不证明客户收到 |
| 当前身份/事件/环境重验后的精确旧回执 | replay | not-attempted | unobserved；不否认旧声明已提交，不计本次新建 |
| 原明确业务/授权/输入/完整性/容量拒绝且未开始本次写 | rejected | not-attempted | unobserved；只描述本次声明写尝试，不泛称整个HTTP零副作用 |
| 读取、准备或其他受审写前故障 | fault或unknown，按明确阶段审查 | not-attempted（须确证未开始写） | unobserved；不按400/503或错误前缀分类 |
| 已进入写尝试后抛错或确认不足 | fault或unknown，按阶段审查 | unknown | unobserved；含无可靠证明的冲突，不由409/503推出回滚 |
| 有受审端口提供可靠未提交/回滚确认 | 待逐码逐阶段核验 | confirmed-not-committed仅在证明成立时允许 | 当前不预设现有通用异常能提供此证明 |
| 已确认提交后响应丢失或未观察响应终点 | 保留已证业务结果 | 保留已证提交状态 | 仍unobserved，不补写、不新key重发、不反向撤销提交 |

三轴来源须落到真实命令分支及适配端口，不能只给纯mapper喂枚举后称实际路径覆盖。非受信错误、未覆盖分支或证明不足保留unknown，不扩大原错误协议。原本人/当前会话和事件重验、重放零声明/零审计追加、原锁/CAS与一次事务、稳定回执、2000条业务容量及历史保全、生产/未知环境/PG或不支持会话配置拒绝均不改变；业务2000上限不是新观测容量批准。缺样/重启/时钟异常不填0或算成功，不自动建立SLO。duration是否采集及单调计时须另核，当前不以既有Date.now墙钟默认生成获准耗时。

### 单写交接与原任务治理（均未实际完成）

| 拟议责任域，不是真实已签人员 | 未来拟议写责任 | 准入前必须取得 |
| --- | --- | --- |
| T04／OPS040单写者 | 下表F01/F05/F06；原声明语义和真实命令回归 | 原源码与测试Owner逐项停写/接受、精确基线及未决移交，不假定原developer_a/b安排已变更 |
| T00／SEC016单写者兼集成协调 | 下表F02/F03/F04/F07/F08/F09 | 原SEC016/共享T00责任接受，尤其F02及相关测试的准确范围增补与必要限域Accepted |
| T01核验责任方 | 只读审查当前身份与原访问事件核验 | 保留事件只读权威，不写声明或改授权；确认联合验收边界 |
| T02审计数据及适用专业责任方 | 只读确认审计/隐私/输出政策 | 不迁移dataAccessLogs/securityEvents Owner，不以技术Owner替专业接受 |
| 独立审查者 | 只读源码、变更与证据审查 | 不与写者共享写责任，不代专业签署 |

实际交接每个写者须在用户指定受控渠道提交：原任务ID/源与目标责任方及授权依据、精确commit/tree/材料版本、逐文件单写范围、原写者停写与新写者接受、未决和必要ADR/专业依赖、测试/回滚/联合验收责任及生效/撤销条件。真实人员、签署、日期及批准值待提供/待核，不代填。未收到材料不推断外部不存在；没有有效交接不实施。

原任务内限域续作不是原审批自动扩围。本轮不修改原两任务审批或writeScopes。未来须先按原任务治理更新获批范围与交接，必要限域Accepted不能靠改写原ADR-OPS040历史来获得。依赖必须真实，不新建依赖GOV045而绕过开放高风险任务的旁路任务；不改验证器、WIP上限或测试规则。未来如创建原任务续作工作树，须另获实施批准后从当时最新origin/main经process:plan/create建立；本轮创建的只是四文件规划树。

### 准确拟议文件清单（不是本轮或已批准的实现白名单）

| 索引 | 既有准确路径 | 未来拟议限制 |
| --- | --- | --- |
| F01 | src/citizen-chronic/access-acknowledgement-command.js | 受审终点/阶段与最小投影；不改锁、CAS、事务、回执或公共错误 |
| F02 | src/platform/observability/request-context.js | 有界闭集本地接收/投影；不改通用run/correlation语义，不自动并入snapshot/公共指标 |
| F03 | src/http/resident-access-acknowledgement-runtime.js | 只传递获批端口，不改read/write/身份/存储与环境策略 |
| F04 | server.js | 仅既有createResidentAccessAcknowledgementRuntime调用处的端口接线；不改路由/slowRequests/buildRuntimeMetrics或server require预算 |
| F05 | test/citizen-access-acknowledgement.test.js | 真实命令的三轴/拒绝/重放/故障及业务不变量 |
| F06 | test/citizen-access-acknowledgement-api.test.js | 原真实HTTP/身份/慢body/事务/回执兼容和丢响应不二次写，不能冒称新响应观察已实现 |
| F07 | test/resident-access-acknowledgement-runtime.test.js | 适配传递、真实故障点与原持久边界，不把模拟证明泛化至生产 |
| F08 | test/platform-architecture-foundation.test.js | 既有PlatformObservability的最小投影、畸形输入/有界约束及隔离边界 |
| F09 | test/platform-runtime-composition.test.js | 既有组合/端口关系与不扩大路由、公共协议或部署的回归 |

九文件仅未来待批最大范围，不保证九份都需修改，也不是当前writeScopes。F02及相关测试不因原SEC016高风险批准而自动获写；若范围增补/共享边界及必要决策未获接受则保持只读、不接线。若实际端口需要其他文件、新helper/API/缓存查询出口或生命周期合同，暂停并提交准确扩围，不借名单预授新模块。src/http/routes/citizen-chronic.js、src/http/runtime-contexts/citizen-chronic.js、src/http/platform-runtime-composition.js、src/http/platform-request-handler.js、src/identity-security/resident-access-event-query.js及原数据/策略合同均为只读调用链锚点，不在拟议实现写范围。本轮绝不修改上述九文件、任何源码测试、ADR或其他地图。

未来治理同步仍拟限当前四文件；新限域ADR如确需形成，须独立批准其准确路径、ADR索引及文档分类等范围后再创建，不能将本PLAN当Accepted或扩写当前四文件。

### 端口与失败隔离准入

本PLAN只规定约束，不选定可执行hook、任意sink/回调、新collector、队列或线程方案。受审本地端口如何构造/识别、每样本及总状态/基数的有界容量、计数溢出/满载/丢弃/清理/重启、时钟与生命周期、CPU/内存影响、输出权限及验证责任，均待P02和OBS适用专业接受；不编造接口名、数值、期限或默认开关。

未来只能从可信本地控制流直接构造闭集primitive；不得在命令锁/提交关键路径调用任意外部sink、进行网络/磁盘/flush、附带原请求对象或遍历任意getter/Proxy/错误属性。即使移至锁外/响应后也必须证明资源边界，try/catch、非await、定时器名称不是隔离证明；正常投影开销也必须纳入批准预算。缺失/畸形端口、异常、资源满或不可证明隔离时不启用/放弃观测，不能反向改变业务控制流、补审计/重试命令/放宽授权或fallback JSON。不把有限合成mock测试说成任意恶意同进程代码的沙箱保证；若只能依赖新拓扑才能证明隔离，必须另行准入而不是暗中添加。

### P01–P06 本轮归档与正式实施前关口

| 项 | 本轮形成的待审输入 | 仍阻断正式实施的事项 |
| --- | --- | --- |
| P01 | 已确认原任务内限域续作方向与上表交接清单 | 真实Owner授权/停写接受/联合验收未核；原高风险与六未决不解除 |
| P02 | 本待审PLAN含problem/options/范围/非目标/成本/风险/回滚 | 限域Accepted、F02共享端口范围增补及人工高风险实施批准未完成 |
| P03 | 沿用唯一OBS01–OBS08及下表本切片核验问题 | 各组真实专业意见/权限/版本/摘要匹配/适用性均待签待核 |
| P04 | F01–F09准确拟议路径和只读调用链 | 实际端口/交接、原任务机器范围及真实依赖更新须另批，不靠删除依赖过门禁 |
| P05 | C01–C16未来测试分层及命令见下 | 新遥测断言、实际隔离/预算与现场验收未实现未运行 |
| P06 | 本轮仅四文件独审/冻结/18串行门禁 | 实施、任何新推送/合并、OPS059正式实现和上线仍另批，生产NO-GO |

### OBS01–OBS08 本切片待签追踪与受控交接

不建立第二套签署事实源；沿用下方“专业待签事项 OBS01–OBS08”和“受控材料提交与核验指引”，本表只是本PLAN适用问题追踪，八组全部仍待提供/待签/待核。原文、真实人员授权及签署保存在用户指定受控渠道，Git只记获准最小不透明引用/版本/SHA-256；不自动打开引用或建立生产连接，不使用GOV044/GS03 S01-S09格式与校验器处理OBS。

| 组 | 需用户协调有权责任方给出的专业输入 | 当前状态 |
| --- | --- | --- |
| OBS01 | 本人知晓不追认合法性；三轴业务解释、新建/重放/拒绝/未知和command覆盖口径 | 待签/待核，不按HTTP码预设接受 |
| OBS02 | 首片不关联/不透传客户端ID的信任边界；若需内部关联须另审来源/生命周期/输出 | 待签/待核，不引入第二身份或命令标识 |
| OBS03 | 最小字段/原路径风险/访问输出限制、审计隔离及采样/留存/销毁政策 | 待签/待核，无出口不等于全链路隐私已完成 |
| OBS04 | 本地样本/unknown/drop/重启口径、SLO/告警本切片的适用处置和批准参数 | 待签/待核，不计算SLO、不自行豁免 |
| OBS05 | 不新增健康探测的首片范围、诊断权限与只读约束、后续适用验收 | 待签/待核，保留健康缺口、不伪健康 |
| OBS06 | 端口/资源预算、隔离/故障/满载/溢出/重启策略及验证责任 | 待签/待核，未证明有界隔离不接线 |
| OBS07 | 提交未知/丢响应的受控核验、恢复与值守边界；本片不自动业务补偿 | 待签/待核，不删除回执/key或重封审计 |
| OBS08 | 原源码/测试Owner授权、真实停写/接受、跨域及T02数据责任、联合验收与回滚 | 待提供/待签/待核，不把拟议角色当已签人 |

每组材料须有OBS编号、明确版本、适用设计/基线/环境/范围、真实提交/签署权限依据的受控引用、专业意见及限制/依赖/冲突/必要参数、不透明controlledRef和内容SHA-256、关联签署凭据、生效/失效/重签条件，以及有权复核者的匹配与处置记录。原文、敏感身份列表、患者/审计正文、凭据/连接串/私钥或原始provider/告警内容不入库。意见可批准/不同意/有条件/仍未决，但不能预选批准；引用摘要齐备不等于真实性、签署有效或专业接受，冲突/过期/范围不符保持待核并退回。任何“不适用/延期”须有权专业方明确接受及界限，技术人员不能代签或豁免。优先协调OBS01/02/03/08，其余可并行收集但不省略任何适用前置；OPS059 S01-S09及其前置整条不变。

### 未来实现测试、验收与回滚（本轮不实现、不运行新用例）

| 既有未来索引 | 对应拟议测试锚点 | 未来必须证明／保留的边界 |
| --- | --- | --- |
| C01–C02 | F05/F06/F07 | 真实新建与重放/当前身份重验/稳定旧回执；投影与原一次提交及审计相符，重放不计新建 |
| C03–C07 | F05/F06/F07及只读event-query专项 | 撤权/慢body/等锁、冲突、业务容量、坏链/畸形、production/PG/会话拒绝；原公共协议和旁路保护不退化，承认命令前缺样 |
| C08–C09 | F05/F06/F07 | 写前/写中/提交阶段故障及已提交丢响应；按真实控制流判提交未知，不二次写/补审计；首片response仍unobserved，不冒称finish/close覆盖 |
| C10–C13 | F05/F07/F08/F09 | 真实端口边界的缺失/畸形/超限/不可用与有限受控故障、敏感字段/未知对象、时钟/零样本/重启/重复终点；预算和隔离未证明即不启用 |
| C14 | 只读健康/原环境拒绝回归 | 首片不新增health，保留unknown/权限与探测缺口，不以无新写测试冒称专属健康完成 |
| C15 | 未来另准入的受控现场联调 | 真实告警投递/回执/接收值守，不在本片执行，不由CI替代 |
| C16 | F05/F06既有合法重放回归及未来专业受控对账 | 不自动补偿或新key重发，不删声明/receipt/审计；人工unknown核验/恢复与现场证据仍未交付 |

正式实现若另获准，先以node --test --test-reporter=tap --test-concurrency=1执行F05–F09五个既有文件以及test/resident-access-event-query.test.js、test/citizen-care-workspace-session.test.js等原安全回归；准确新增断言须在实施登记中关联真实文件/命令，C编号不是已执行testId。不得只测纯mapper、删减断言、放宽超时/覆盖率或把受控mock当任意阻塞代码隔离证据。临时数据使用C:/Users/drxuj/Temp合成隔离目录，不读真实库。

原任务实现需要独审无P0–P2后冻结精确commit/tree，再串行执行既有18门禁；因拟涉及组合根/安全端口，另串行npm run test:coverage:boundaries和npm run test:e2e，保持原server覆盖阈值及Chromium root/resident/PWA拓扑/超时/端口与清理规则。真实PG专项沿用既有CI入口，但其成功不证明本声明允许PG或多实例；HTTP/业务、合成边界、真实PG/Chromium、实际告警/长时容量/多实例/恢复现场分别留证。未来新增断言/计数按实际记录，不预定旧151/4075为新通过数；skip不作通过、重叠不累加。局部首片验收不能将OPS040/SEC016置已关闭/已验证，或补全八项observability完成字段。

未来运行改动回滚先撤新增本地投影接线并回退本片增量至上一验证版本，原声明业务保持原语义；禁止因遥测失败回退原安全边界。保留已提交声明、receipt、幂等绑定和审计，不删记录、不重置key、不重封审计、不还原整库，也不自动重发提交未知结果。无需schema/数据迁移或回填；若现实需要这些，须暂停扩围。实际触发条件、执行/验证权限和获批版本由原Owner及OBS07/08在实施前确认，不代填人员/参数或提前执行回滚。

### 本轮四文件规划验证及结束条件

本轮只交付待审PLAN、交接/专业未决追踪及旧发布引用，不创建上述runtime工件、实施树、ADR、源码/测试/工具/API/schema/新依赖或部署改变。先审计恰好四文件差异、全部其他台账/历史正文/未来九文件及只读锚点保持，再执行既有九文件窄测，独审无P0–P2后冻结；串行governance:lifecycle、repository:governance:verify、documentation-facts:verify、process:verify、routes:check、routes:test、architecture:test、process:test、platform:iterations:test、build、lint、typecheck、test:unit、test:integration、test:smoke、test:all、security:browser:verify、static:test共18门禁。核原日志、实际退出/计数/批次/摘要及串行时序后最终证据再独审；本轮不运行未来实现所需的新遥测、覆盖率或E2E验收，也不预支本轮通过、PR或远端CI。失败留证回修复审重冻，不降门禁。

本轮回退仅撤四文件规划增量，保留全部历史/原六未决/开放风险、源码与受控证据；无业务回滚。本轮新规划仅本地待授权推送/合并；专业签署由用户协调，原任务运行实现、OPS059正式实现、专业代签及上线均未授权。三父Proposed、GS03未建设、默认schema19/41和生产六域NO-GO不变。下方既往阶段原文保留为历史，当前授权与本轮状态以本节及机器台账真实字段为准。

## GOV-045 设计交付收口与下一实现切片准入规划（2026-10-19）

### 授权、基线和限定收口

用户本轮确认精确冻结4545466a的推送/CI后保护合并/主线CI核验，并仅批准原四文件台账收口及下一实现切片准入规划（USER-GOV045-CLOSEOUT-IMPLEMENTATION-ADMISSION-PLAN-2026-10-19）。当前最新fetched origin/main为467080f22363e0b4fa61b875a4988ec91452c352，前轮[PR358](https://github.com/xujiann/chronic-care-platform/pull/358)受保护squash集成该冻结，同tree69b5eed77c597e798e1c1e06316aa70735b34f38，parent fa93877f。PR CI39188292597/main CI39190196947各九项成功，每轮真实PG45pass/0skip、Chromium76pass、依赖审计passed；完整保护及rulesets未变，无force/admin bypass，Pages仅静态预览。

旧本地18串行门禁、151项窄测、unit3689pass/45环境skip、integration386pass、smoke6pass、all4075pass/45环境skip均单独保留，重叠不累加、skip不改写为通过。受控发布最终证据.codex-platform-evidence/access-observability-design-20261019/publication-20261019/delivery-publication-final.json，SHA256=d8b9a0f114f860ad1e38ae41debe764cd912a8f27a791e60a8040e98fa8b71ad，本轮先重核其全部绑定。原网络观察/采集及两轮写前GET中断、读取器P2修复与复审均留证，实际仅一次sha-bound合并PUT，未重跑CI。这些旧结果不替本轮四文件验证或专业/运行验收。

T00经process:plan/create建立process/t00-access-observability-implementation-plan-20261019独立规划树，协调者唯一写config/lifecycle-governance.json、ROADMAP.md、CURRENT_ARCHITECTURE.md、MODULE_MAP.md；独审只读，Git及重型门禁串行。不改源码、测试、工具、ADR、注册表、CI、schema、依赖或部署，不动脏主目录和旧冻结树。仅将GOV045限定文档设计交付置已关闭/已集成，追加EVD-PR358-INTEGRATION和实际PR/mainCI引用；原六条未决逐字保留，RISK-GOV045仍open、地图gap不删，运行观测完成字段不填规划。原OPS040/SEC016/OPS059整条及其风险、其他台账完整不变，活动WIP3降2/5。不为达到建议WIP新增递归治理任务或启动候选。

### 下一实现切片准入 PLAN（未准入实施）

人读规划标识PLAN-ACCESS-OBS-IMPLEMENTATION-ADMISSION-20261019，仅作为已交付GOV045设计和原六条未决的追踪入口，不是新task/schema/Accepted协议或可执行测试ID；本轮没有登记可执行运行时任务、没有创建其实施工作树，也没有授予以下源码写权。下方历史各日期为原阶段快照，GOV045当前集成/关闭仅以本节和机器台账为准，不解除任何专业或高风险阻断。

比较三个方向：直接完成八项并接外部sink，会越过未签隔离/隐私/值守及跨域边界；先建平行collector/worker或套用worker观测合同，也不能解决请求命令语义或取得新拓扑权。推荐在原高风险任务治理下，先评审三轴结果映射、覆盖点与有界最小技术投影/隔离端口，再决定最小非生产实现切片；不默认外送、持久化、相关ID传播、专属HTTP探测或SLO数值。没有可靠有界隔离和完整适用批准就不接线，不以try/catch、非await、定时器或“响应后”名称承诺资源隔离。

推荐首切片只能作为待审范围：保留本人/当前身份事件重验、原锁/CAS/事务、同事务审计、稳定回执与重放及生产/PG配置拒绝；仅在获批受审终点构造D-META最小primitive技术投影，不把503或丢响应当零写，不把重放计新建业务。若共享原路径/客户端相关信任风险仍会传播，不得声称全链路脱敏完成或启用相应出口；具体修复是否纳入首切片须原Owner及必要决策另批。此局部方向不能证明八项运行观测交付，更不能关闭OPS040/SEC016或晋级已验证。

| 准入项 | 必须形成的可核输入/决定 | 当前结论 |
| --- | --- | --- |
| P01 原高风险任务与单写交接 | 原Owner确认OPS040/SEC016状态、停写/交接、联合验收和真正依赖；选择原任务内限域推进还是合规移交，保留开放未决 | 未接受，不可从开放高风险任务扩展下游；不得删依赖或假关闭以过校验 |
| P02 必要决策与人工高风险PLAN | 评审新信任/字段合同/隔离端口/跨域运行边及是否需独立限域Accepted；原ADR-OPS040只覆盖已批准首切片；冻结scope/non-goals/rollback/验收层次 | 尚未形成可授权实施的决策和PLAN，本轮不新增/改写ADR |
| P03 适用专业接受 | OBS01–OBS08逐项核真实Owner权责、材料版本/摘要原文匹配、范围/有效期/冲突及批准参数；专业由用户协调 | 全部仍待提供/待签/待核，不以未提供推断不存在，不代填或豁免 |
| P04 准确源码/测试与任务DAG | 明确实际端口、调用方、source/test准确路径、单写handoff、测试ID/命令、跨域组合顺序；依赖必须真实可满足 | 仅有下表只读锚点，不登记旁路runtime任务或预授写范围 |
| P05 故障隔离与合成证据计划 | C01–C16按实际端口定位，覆盖提交未知/丢响应/撤权/重放、敏感字段、畸形对象/时钟/资源满/阻塞等；数值预算按适用专业决定 | 未来用例尚未实现/执行；已有基线回归不证明遥测断言 |
| P06 正式实施与后续发布 | 用户另批准确高风险实施范围、必要Accepted/签署和单写登记后，方可建实施树；代码独审冻结、串行门禁、精确CI及发布另授权 | 当前仅规划，新规划提交也未获推送/合并授权，生产NO-GO |

现行机器规则禁止任何任务通过依赖边扩展开放高风险任务，包括仅pending的伪“实施候选”。本轮因此不建立新runtime任务，不将GOV045这个已关闭设计输入当成唯一依赖以绕过OPS040/SEC016。后续必须先诚实解决原高风险状态/移交与真正DAG，再按批准登记；如做不到，保持阻断，不改验证器或审批规则。

### 只读实现锚点与待交接责任域

| 责任域（不是已签真实人员） | 可复用的既有只读锚点 | 下轮必须另批的边界 |
| --- | --- | --- |
| T04 原声明语义 | src/citizen-chronic/access-acknowledgement-command.js；test/citizen-access-acknowledgement.test.js；test/citizen-access-acknowledgement-api.test.js | 三轴/终点映射及声明回归由原任务单写交接，不能绕开当前身份/事件/环境重验 |
| T00 共享请求/组合技术 | src/platform/observability/request-context.js；src/http/platform-request-handler.js；test/observability-alerting.test.js | 既有采集/出口、资源及失败隔离的实际端口；共享改动与调用方影响单独冻结，不能注入任意sink |
| T00 原SEC016适配与T01核验 | src/http/resident-access-acknowledgement-runtime.js；src/identity-security/resident-access-event-query.js及既有专项；server.js原慢路径 | 原适配/原事件只读权威不改，是否涉及路由/组合/原路径修复须准确再批准，不借只读锚点授写权 |
| T02 审计与专业/运维/隐私方 | 既有dataAccessLogs/securityEvents Owner与docs/production-observability-alerting.md | 不迁移审计权威、不复制正文为遥测；字段/采样留存/告警/SLO/健康权限/恢复签署及真实投递另核 |

以上不是最终文件白名单或新Owner事实源，未确定的新模块/端口/输出政策不编造路径或默认值。未来最小切片即使获批，也不包含新schema、现库/迁移、PG/多实例适配、公共API扩张、外部投递、生产激活、新collector/线程进程拓扑，除非对应事项另获准确准入。

### 专业材料和未来验证分层

沿用下方OBS01–OBS08原待签与受控材料格式，不建立第二套签署清单/工具，不把OBS写入GOV044固定S01-S09格式或改用GS03校验器。优先由用户协调用途/结果语义OBS01、信任OBS02、隐私/审计OBS03和责任交接OBS08，再结合实际首切片核OBS04–07的指标/告警、健康、隔离及恢复约束；这是协调顺序，不是省略任一适用签署。未知或冲突保持待核，真实人员、数值、期限、签署意见及结果均不代填。

合成边界、标准回归、真实PG/Chromium、实际告警投递/值守、长时容量/多实例/灾备现场分别留证，不能互相替代。零分母/缺窗/drop/重启/时钟异常保留unknown；C01–C16只是未来索引，不新增本轮testIds或通过数。OPS059及S01–S09整条不变，OBS接受不替GS03签署、正式反馈业务实现或上线批准。

### 本轮单写、独审、冻结与串行门禁

本轮先核四文件及旧记录/历史正文/源码测试不变，执行既有九文件窄测，独审无P0–P2后冻结精确SHA/tree，再串行governance:lifecycle、repository:governance:verify、documentation-facts:verify、process:verify、routes:check、routes:test、architecture:test、process:test、platform:iterations:test、build、lint、typecheck、test:unit、test:integration、test:smoke、test:all、security:browser:verify、static:test共18门禁。核原日志、实际退出码/计数/摘要和时序后最终证据再独审，不预支自身通过/PR/CI或生产；失败留证回修复审重冻，不降断言/预算。旧设计和CI结果不替新规划提交。

回退仅撤本轮四文件收口/规划增量，保留声明/回执/审计、原合同/源码/测试、专业未决及受控证据，无数据迁移或业务恢复。新提交仅本地待授权集成；任何运行时实现、OPS059正式实现、专业代签及上线均未授权，三父Proposed、GS03未建设、schema19/41和生产六域NO-GO不变。


## GOV-045 访问知晓声明观测合同设计（2026-10-19）

### 授权、基线与交付状态

用户明确批准GOV045仅合同设计（USER-GOV045-CONTRACT-DESIGN-ONLY-2026-10-19）。以今日最新fetched origin/main@fa93877f13f5f7181c91e926942f29ffe0bc47fc为基线，主线CI39130708224九项成功、开放PR查询成功为空。前轮准入准备已由冻结1c2e79dd经[PR357](https://github.com/xujiann/chronic-care-platform/pull/357)保护同tree934ac2d7集成，最终证据.codex-platform-evidence/access-observability-admission-plan-20261018/publication-20261018/delivery-publication-final.json的SHA256为f38ea53468e9fbba389ee3a997876aed5132b616801bb3972827e2332b2f0f9c；网络中断及恢复与两轮CI原件保留，只证明旧准入准备交付，不替本轮设计或门禁。

T00通过process:plan/create在process/t00-access-observability-design-20261019独立工作树，协调者唯一写config/lifecycle-governance.json、ROADMAP.md、CURRENT_ARCHITECTURE.md、MODULE_MAP.md四文件，独审只读，Git与重型门禁串行。原登记拟议日期18的设计树未创建，现按实际日期19登记，不复用旧冻结树。GOV045仅设计由待批准转验证中/已实现、runtimeCapability=false；“已实现”仅指文档草案形成，不是运行能力已实现/已验证/已集成。活动WIP2增3/5；原OPS040/SEC016/OPS059任务及其风险、专业未决、数据Owner和六域NO-GO不变。以下既往日期段落保留历史，当下设计授权以本节和机器台账为准。

本轮设计是后续专业评审和实现PLAN的输入，不注册新schema、合同registry、HTTP/SDK、CLI、worker、日志服务或签署系统，不新增/改写ADR，不选择新安全信任、数据权威或部署拓扑。需要这些决策时先集中申请另批ADR及准确写范围；Accepted ADR-OPS040仅原首切片，不被本草案扩张。专业接受、数值参数、实际有权Owner及签署均待用户协调，不代填；OPS059正式实现、新推送/PR/合并及上线另批。

### 现状与推荐边界（不是新增运行事实）

| 事实来源 | 现有可核行为 | 草案不得由此推断 |
| --- | --- | --- |
| F01 src/citizen-chronic/access-acknowledgement-command.js | 原命令锁内重验当前身份/事件；精确重放返回旧回执；新建在await writeDatabase后返回201；存储异常可能统一为503 | 503必然零写、缺回执必然回滚、遥测可选择或补写提交结果 |
| F02 src/http/resident-access-acknowledgement-runtime.js | JSON原快照摘要/CAS与文件替换，SQLite走既有状态提交；明确不因后续演示副本写失败把已提交视作失败 | 所有异常都有可靠提交确认、JSON进程锁证明跨实例exactly-once，或可开启PG/生产 |
| F03 src/http/routes/citizen-chronic.js的既有声明POST | 路由身份先行、body/命令/响应分层，返回既有公共code和回执；未知异常可能被映射为400 | HTTP400必为合法拒绝、HTTP200/201证明客户收到、壳层拒绝已被命令统计覆盖 |
| F04 src/platform/observability/request-context.js与platform-request-handler.js | 通用HTTP domain/subdomain/method计数、5xx与时长，请求相关ID可直接来自客户端 | 相关ID是可信身份/持久命令标识；现有计数就是声明SLO或跨重启账本 |
| F05 server.js既有recordRequestMetrics/buildRuntimeMetrics | 慢请求保留去query原路径；指标builder含更广业务投影，通用health/依赖存在 | 原路径已模板化脱敏、调用业务指标builder或追加审计的GET可作无副作用专属探测 |
| F06 docs/production-observability-alerting.md及既有SIEM边界 | 通用告警查询、受权dispatch/retry及配置存在；真实投递/值守需另有签署和现场证据 | 声明命令应同步调用外部sink、通用CI证明专属告警送达，或应另建一套collector/worker |

比较方案：只复用通用HTTP/业务审计会遗漏专属结果、隐私和恢复口径；直接插入任意外部sink或新增服务会越过原高风险及未签边界。推荐只设计“原命令控制流提供最小技术投影，既有平台承接受控观测”的兼容方向，先证明隔离和隐私，不能证明时不接线；端口、实现位置和参数在另批高风险PLAN/必要ADR中冻结。本推荐不是新增运行边已被Accepted。

### D-META 最小逻辑字段族与三轴语义

以下字段/枚举仅是本草案的逻辑闭集，用于评审和未来用例定位，不是已注册schema或已批准公开接口；不得直接当代码/配置默认值或业务事实源。实际序列化、接入路径、允许上限与输出政策须在后续实施准入时再次确认。

| 逻辑字段 | 草案约束 | 禁止替代 |
| --- | --- | --- |
| designRevision / operation | 只标本设计版本GOV045-20261019及既有固定动作access-acknowledge，不消费客户端字符串 | 不作命令版本、幂等域、签名或新身份 |
| coverage | 仅command或route-precommand；单独标明观测覆盖点，壳层/传输前拒绝未接线时必须承认缺样 | 不将命令样本称全入口总请求数 |
| resultClass | new-ack、replay、rejected、fault、unknown；只由受审控制流分类，异常或无法证明的情况保留unknown | 不能仅按HTTP状态、错误前缀或日志有无分类业务结果 |
| commitKnowledge | not-attempted、confirmed-not-committed、confirmed-committed、unknown，专指本次写尝试；重放为not-attempted，不否认旧声明已存在 | 不能由503/连接断开/回执缺失推零提交；旧回执不是本次新写 |
| responseKnowledge | unobserved、server-finished、connection-closed-unconfirmed；finish最多证明服务端发送阶段完成 | 不证明客户端收到，不反向改变commitKnowledge或声明事实 |
| reasonClass | none、authorization、input、event-unavailable、conflict、capacity、integrity、environment、storage、transport、unknown；只从逐码/阶段审查过的内部映射产生，未覆盖归unknown | 不输出原code/message/stack、错误对象或任意动态标签；前缀匹配不构成安全白名单 |
| durationMs（可缺省） | 仅有限非负单调耗时，明确是本次命令入口至终点，不和通用HTTP请求时长混为一谈；未进入命令、时钟异常/不可确定时省略并承认缺样 | 不把缺样填0，不把wall-clock差或负值当有效SLO样本；不得进入指标标签 |

同一次本地处理终点至多一份结果计数是未来需用回归证明的进程内不变量，不宣称跨进程exactly-once。一次合法重放是新的处理样本，但不新增业务声明/审计。resultClass=new-ack只能依据原命令的已确认提交成功控制流；replay依据原命令完成当前身份/事件/环境重验后的旧回执结果。confirmed-not-committed须有可靠的未写/回滚确认，现有通用存储拒绝并不总能提供；写尝试已开始而无法确认时commitKnowledge=unknown，哪怕对外已返回503。原HTTP协议和异常映射不在本轮改变。

不传req/res/user/session/payload/receipt/error对象，不遍历其属性以生成遥测；由受审本地代码直接构造最小primitive记录。未知字段、畸形枚举、无界字符串、非有限数值或非受信对象只放弃该条观测，不通过归一化/截断继续外送；这不是恶意同进程扩展的沙箱保证。所有字段族外的元数据（包括日志框架自动附加字段）均须另行审查；trace/host/绝对时间等未获签输出政策时不默认添加。

居民/actor/机构/账号/会话/访问事件/资源/回执/审计引用/幂等键、其摘要、业务正文、原URL/path/query、连接串、header、原始错误及其可逆/关联变体不得进入本逻辑观测记录、指标标签或外送追踪。简单哈希不自动匿名。现有客户端correlation不得直接透传，也不能以新观测记录反查居民事实；未来若需内部短期关联，来源/生命周期/关联和输出范围先完成OBS02/03及必要信任ADR，当前缺省不关联、不外送。

### D01–D08 专属观测合同草案

D编号是设计覆盖索引，不是原任务完成字段或可执行测试ID；所有运行实现与验收仍未交付。

| 设计项／原交付项 | 推荐合同和不变量 | 后续验收／专业未决 |
| --- | --- | --- |
| D01 structuredLogs | 仅D-META最小技术投影，明确新建/重放/拒绝/故障/未知与覆盖点；业务securityEvents继续原事务内、不可复制成遥测 | 全链路字段/框架附加字段审查、零敏感回显、有限输出；OBS01/03和输出/留存值待签 |
| D02 metricsAndAlerts | 固定低基数维度只取受审闭集，不把duration或任何ID/路径作为标签；各结果/提交未知/缺样分别计数，告警复用原SIEM技术边界，不在命令中dispatch | 不以普通200/5xx替业务口径；采集、导出、告警接收/阈值/窗口及真实回执待OBS03/04，未签不启用外送 |
| D03 tracing | 请求壳已有相关上下文只作现状，声明阶段边界与失败归因单独设计；默认不接受客户端相关ID、不持久化身份或建立回执权威 | 内部关联方案与可信来源、容量/寿命/输出范围待OBS02/03；未完成不得宣称端到端追踪 |
| D04 healthCheck | 仅技术只读探测，区分进程live、声明命令可用、被策略拒绝、unknown；不调用业务扫描/追加审计GET/normalize/修复；无专属安全端口时报告unknown而非伪健康 | 不改变原环境/生产拒绝；新路径/权限或存储端口须另批；OBS05权限及实际无写/无敏感探测证据待核 |
| D05 sloAndErrorBudget | 分开观察新建、重放、合法拒绝、故障、unknown、丢弃和缺样；零分母/缺窗/重启/时钟异常必须unknown，不能当100%或预算充足 | 业务分子分母/窗口/目标/预算及采样留存须OBS01/04，参数均未定；重启不能从业务历史补成监控账本 |
| D06 runbook | 固定诊断顺序：核权限及环境→只读技术状态/版本→区分业务结果/提交确认/响应→保留受控证据→按获签责任升级→获准后恢复验证 | 值守/升级时限、联系人、真实告警与演练待OBS04/07；不读取患者正文作普通日志，不保证未经证明的零写 |
| D07 degradation | 遥测是非权威旁路，不参与锁、CAS、事务、回执或HTTP响应决策；资源不足/错误/出口不可用时拒绝或丢弃观测，保留可证明的缺样信息 | sink缺失/抛错/超时/缓冲满/重启矩阵待实施；资源边界/预算/实现隔离尚未批准，OBS06待签 |
| D08 compensation | 观测故障不触发业务补偿；提交未知进入受控人工核验，不自动新key重发；合法同键重放仍先核当前身份/事件/环境 | OBS07恢复/对账权限、证据和流程待签；不删除声明/receipt/key、重封审计或还原整库，不把人工方案视已实现 |

### 计数、SLO及失败隔离的精确定义

观察计数只描述“已覆盖并得到有效技术记录”的本进程样本。各resultClass分量之和是observedCount，不等于所有发起请求或唯一业务声明数；coverage不同的样本不得静默混为同一分母。已知drop/invalid/clock异常可单列技术缺样，但没有观察到的处理不能被算成零丢失。重放不计新建业务吞吐，合法拒绝不自动算故障或成功，unknown不得划入已知成功。SLO率只能在OBS01/04签认eligible集合及success集合后，由各自样本计数构造；当前只留公式族successCount/eligibleCount，不选分母、不填目标/窗口/预算。缺样、无eligible样本、窗口过期或重启无基线均不计算有效率，时长统计不等于已获准的SLO。

实施时必须首先证明遥测不能改变业务控制流，不能以try/catch、Promise不await、setTimeout或异步队列名称冒充CPU/事件循环/资源隔离。不得在原命令锁/提交关键路径调用任意sink、进行网络/磁盘投递、等待flush或用遥测错误补写成功/失败审计；业务响应丢失不能被观测“修复”为回滚。单纯放到response后也不证明不会阻塞后续请求或突破资源上限。

兼容优先方向为受审、有界、非持久的本地技术投影配合既有授权观测出口；本轮不决定collector、队列、线程/进程或新存储拓扑，不提供可执行hook或注入任意回调。数值容量/超时/采样/清理及隔离端口均待真实技术Owner与专业政策接受。若未来不能证明有界和语义隔离，应不接线/关闭该遥测分支、保留观测缺口，不能降低业务授权或改为JSON回退，也不能在无审批时新建服务来规避。故障恢复最多恢复观测采集，不重放业务命令，不从原审计/居民事实回填所谓丢失遥测。

### 未来合成验收矩阵（未实现、未运行）

以下C01–C16只是设计用例索引，不登记为已执行testIds；本轮治理/原实现回归通过不等于这些未来遥测断言通过。实际文件、端口、命令、负责Owner、故障注入和观测出口随另批高风险实施PLAN冻结。

| 索引 | 合成场景 | 必须保持／验证的边界 |
| --- | --- | --- |
| C01 | 新建命令正常返回201 | 原声明/回执/同事务审计仅原一次；new-ack与本次提交确认来源可证明，零敏感输出 |
| C02 | 同键精确重放返回旧回执 | 当前身份/事件/环境先重验；replay新处理样本但无新业务/审计，本次写not-attempted |
| C03 | 未认证、代理、撤权及等锁/传输期间身份变化 | 仍原拒绝语义，不能读旧回执或以相关ID取代主体；明确壳层/路由/命令覆盖缺口 |
| C04 | 异载荷、不同键重复及CAS冲突 | 不以HTTP409混淆各类结果；不新增声明/补审计，不把未知存储错误当已证回滚 |
| C05 | 原容量边界、已有超额历史 | 失败关闭且不裁剪历史；仅已有容量政策的兼容回归，不代定新观测容量参数 |
| C06 | 原事件或securityEvents坏链/孤儿/畸形 | 拒绝、不重封/补链/修复；探测不得另读会追加审计的GET |
| C07 | production、未知环境或不支持PG/会话配置 | 原拒绝先于重放；health/日志开关不能解锁命令或生产 |
| C08 | 写入前、事务内及提交阶段故障 | 可靠确认存在才记confirmed-not-committed，否则unknown；不由状态码推零写 |
| C09 | 提交已成但HTTP响应丢失、连接关闭/终点未见 | 业务/提交/响应三轴独立，不二次投递、不新key重发，不夸称客户端送达 |
| C10 | sink缺失、抛错、Promise/超时或CPU阻塞、缓冲满 | 不靠catch/非await承诺隔离；先证明资源边界与端口约束，未能证明则不接线 |
| C11 | 动态ID/原路径/错误正文、未知字段或非受信对象 | 最小本地primitive构造、闭集投影；不能截断后外送、不能形成高基数标签或读取任意getter |
| C12 | 单调计时异常、无命令时长、负值/非有限数 | 省略并标缺样，不填0或改业务响应；不误算SLO |
| C13 | 零分母、缺窗、drop、重启、重复终点通知 | unknown不充作成功；进程内终点计数不重入，跨重启不宣称耐久计量 |
| C14 | health拒绝/无安全技术读端口/权限错误 | unknown或原拒绝，不做业务读写/normalize/修复，不泄露身份/连接/路径 |
| C15 | 实际受权告警投递、错误回执、接收端不可用 | 后续单独受控联调；合成/CI与真实投递、值守和现场分层，当前不执行 |
| C16 | unknown人工核验、恢复及原key合法重放 | 当前权限先验、最小受控证据，保留声明/receipt/审计；观测恢复不成为业务补偿引擎 |

### Owner单写拆分、专业未决与下一准入

| 责任域（不是已签真实人员） | 后续需另批的实现/验证职责 | 本轮不授予 |
| --- | --- | --- |
| T04原声明语义 | 原命令结果/原回执语义与拒绝矩阵、拟议观测覆盖点，C01–C09 | 变更原命令/路由/客户端源码或认可访问合法性 |
| T01原事件核验及健康/身份 | 当前主体/原事件只读核验、相关信任/健康边界与负向验收 | 新身份权威、原事件写入、以process Owner取代专业Owner |
| T00共享观测/组合技术 | 既有观测出口的受审投影、资源/失败隔离与端口组合，C10–C14 | 任意跨域源码写权、新平台/worker/拓扑或可绕过高风险任务的下游 |
| T02原审计数据责任域 | 原dataAccessLogs/securityEvents权威、留存/只读诊断责任接受，配合真实Owner | 迁移/删除/重封原审计、把审计正文外送为遥测 |
| 用户协调的专业/运维/隐私责任方 | OBS01–OBS08政策、阈值/有效性、值守及恢复受控签署，C15–C16现场证据 | 由协调者或agent代填人员、批准参数或签署结果 |

OBS01–OBS08全部仍待提供/待签/待核，沿用下方[原待签问题和受控提交格式](#专业待签事项-obs01obs08)，不制造新的签署事实源。对应关系为D01→OBS01/03，D02→OBS03/04，D03→OBS02/03，D04→OBS05，D05→OBS01/04，D06→OBS04/07，D07→OBS06，D08→OBS07，共同责任由OBS08确认；这只是追踪，不证明专业已接受。真实Owner及其权责凭据、SLO/预算/告警窗口和接收、采样/保留/容量/隔离预算、健康权限、关联生命周期、恢复和unknown对账均未定。引用摘要齐备也不等于原文匹配、授权有效、专业接受或生产准入；签署由用户协调，不推断未提供即不存在。

台账原五条未决按2026-10-18历史原文逐条保留，2026-10-19逐项承接：设计授权这一阶段事实现已改变，原运行观测/真实PG多实例/长期审计/隐私/专业接受/高风险单写限制未解除。只新增本设计的不阻断文档交付但阻断相应实施的隔离及参数未决。GOV014仍只是已闭合行为合同的只读基线，不通过缺少高风险依赖边扩展OPS040/SEC016下游。OPS059及其S01-S09整条不变，OBS签认不自动替代GS03签认，不运行或改其固定校验器作为本观测设计准入依据。

后续实施必须先处理原Owner单写交接、OPS040/SEC016状态及依赖准入，形成必要的独立限域Accepted决策/人工高风险PLAN，明确实际任务DAG、准确源/测试/出口路径、正式测试ID与命令、隐私/资源边界、专业必需签署、回滚及验收分层。设计完成/关闭不自动解除这些条件，不注册待批实现任务来抢占scope；跨域/安全/公共API/权威/拓扑决定须另批ADR。真实监控投递、PG/多实例、长期容量/灾备/现场和上线另行准入，生产六域NO-GO。

### 本轮验证、冻结与回退

本轮testIds仅复用现有生命周期/仓库治理检查；原声明/事件/适配/通用观测专项只保护未改变的基线，不证明D-META、D01–D08或C01–C16已实现。先窄测和四文件/旧记录/源码不变审计，独审无P0-P2后冻结精确SHA/tree，再依次串行governance:lifecycle、repository:governance:verify、documentation-facts:verify、process:verify、routes:check、routes:test、architecture:test、process:test、platform:iterations:test、build、lint、typecheck、test:unit、test:integration、test:smoke、test:all、security:browser:verify、static:test共18门禁，最终核验原日志、计数、退出码及SHA后再独审。失败留证后回修/复审/重冻，不改断言或预算；环境skip不算通过、重叠套件不累加。旧CI和18门禁不替本轮，本节不预支通过或远端集成。

回退仅撤本轮四文件设计/登记增量，保留原声明、回执、审计、代码、测试、专业未决及所有历史证据，无schema/迁移/业务或生产回滚。已有签署材料如未来提供须按范围另核，不随代码回退删除。仅本地交付，OPS059正式实现、任何源码观测接线、推送/合并/上线均未授权，三父Proposed、GS03未建设及默认schema19/41和六域NO-GO不变。

## GOV-045 合同设计准入准备（仅规划）

### 本轮基线与单写范围

用户仅批准设计准入范围和专业待签事项梳理（USER-GOV045-DESIGN-ADMISSION-PLAN-2026-10-18），不是合同设计批准。基线为最新fetched origin/main@d62aa8b4cc7a85c67fa43c9625a0113b5002f1ab，主线CI39114313995九项成功、无开放PR。T00经process:plan/create建立process/t00-access-observability-admission-plan-20261018规划工作树，协调者唯一写config/lifecycle-governance.json、ROADMAP.md、CURRENT_ARCHITECTURE.md、MODULE_MAP.md；独审只读，Git及重型门禁串行。不创建候选登记的design工作树，不新增在制任务或修改原高风险任务，活动WIP仍2/5；原脏主目录、已交付树和历史证据保持不动。

前轮冻结0d695112已由[PR356](https://github.com/xujiann/chronic-care-platform/pull/356)保护squash合并为上述主线，同treefa6f2f0695bd66f3d92766bf3ce3f92790db66c7；PR CI39113450707/main CI39114313995各9成功，真实PG每轮45pass/0skip、Chromium每轮76pass、依赖审计passed，保护未变。旧18本地门禁、181项窄测及unit/all45环境skip保持原证据；受控delivery-publication-final.json位于.codex-platform-evidence/access-observability-closeout-20261018/publication-20261018，SHA256为6ffd5ea8249b482b6b4b1aba381ca92b1d01dc48bc34bbbbecce977337912dfa。Pages仅静态预览，旧结果不替本轮验证。下方既有日期段落及“本轮未集成”等表述为各轮阶段快照，本节优先说明本轮边界。

### 下一设计的待审批范围

推荐仍是先另批非运行时合同设计，再决定是否准入实现。直接接线会越过开放高风险/隐私边界；把通用HTTP或securityEvents视为专属完成会误关缺口；重复建设collector、worker profile或签署平台不在范围。当前只确定待讨论题目、所需输入和后续验收关联，不预选日志schema、指标名称/标签闭集、端口API、采样率、保留期限、SLO数值、阈值或sink隔离实现方案，不新建或改写ADR。

| 拟另批的设计议题 | 需形成的设计交付边界（尚未形成） | 本轮不能据此声称 |
| --- | --- | --- |
| 既有事实与八项观测差距 | 只读复核原声明/核验/共享HTTP能力，现状、建议和未知分离，逐项关联原盘点表 | 专属观测已交付、原路径已脱敏或客户端相关ID可信 |
| 业务结果、隐私及观测复用 | 在已签专业输入内比较日志、低基数指标/告警、追踪及只读health的兼容方案，审计事实与遥测严格区分 | 业务协议、原事件/审计Owner或信任源已改变 |
| SLO、运行手册与故障边界 | 提出可评审的口径/故障/恢复/降级补偿和证据矩阵，未签参数仍明确未决 | 数值已获准、sink策略已选定、unknown可自动重发或修复 |
| Owner拆分与后续准入 | 列拟议责任域、受保护路径交接、Accepted/人工高风险PLAN前置及实际测试映射要求 | 设计批准自动授予源码/HTTP/存储或生产写权 |

GOV-045继续待批准/未建设、runtimeCapability=false、testIds/evidenceIds为空；其原四条unresolved逐字保留。GOV014仅为已集成行为合同的只读基线，不替OPS040/SEC016开放高风险依赖准入。未来设计若需超出候选四文件、新ADR、其他路径或新专业边界，先集中申请扩围，不借规划创建正式设计工件。

### 专业待签事项 OBS01–OBS08

以下编号只是本计划的人工协调索引，不是新任务、协议、观测字段或机器审批规则。责任域均为拟议，不能当作真实有权Owner或签署人；八组当前全部待提供/待签/待核，未收到不等于外部不存在。验收关联指未来需要证明的范围，不是本轮已运行用例。专业由用户统一协调，不由T00技术责任代签。

| 索引与待确认问题 | 拟议协调责任域（待确认） | 需提供的受控决策/材料 | 未来验收关联 |
| --- | --- | --- | --- |
| OBS01 声明语义与结果分类 | T04业务、授权业务责任方，T01/T00协同 | 本人知晓不追认合法性的语义确认；新建/重放/拒绝/故障/未知的业务解释及适用边界、Owner授权依据 | structuredLogs、metricsAndAlerts、sloAndErrorBudget的业务口径；不改既有回执/响应 |
| OBS02 身份与相关追踪信任 | T01身份/安全、T04、T00共享请求技术 | 相关ID来源和可信边界、受控传播/有界关联及不得作为身份或耐久命令标识的决策；仅脱敏合成示例 | tracing、日志关联及当前身份重验，不以客户端ID建立第二身份 |
| OBS03 隐私、审计与留存 | 隐私/安全、真实审计数据责任方，T02及T04/T00协同 | 分类、可外送字段依据、原路径风险处置要求、访问控制、采样/保留/销毁及审计与遥测隔离政策；具体值待签 | structuredLogs、metricsAndAlerts、tracing；简单哈希不自动匿名，原审计权威不迁移 |
| OBS04 指标、SLO与告警职责 | T04业务、运维/值守、告警接收责任方 | 成功/重放/合法拒绝/未知分母、缺样/重启窗口、批准SLO/预算/阈值与生效条件、告警接收/升级责任和受控投递证据要求；数值/人员不代填 | metricsAndAlerts、sloAndErrorBudget；通用HTTP200/5xx和CI不替业务成功或真实送达 |
| OBS05 专属健康与只读诊断 | T01健康技术、T04、存储及隐私责任方 | 存活/命令可用/未知的判定责任、只读探测约束、访问权限和诊断输出审查；不提交居民事实或现库样本 | healthCheck、runbook；不得调用追加访问审计的GET、扫描修复或开生产 |
| OBS06 遥测故障与失败隔离 | T00共享技术、T04、存储/审计及安全责任方 | sink缺失/抛错/超时/缓冲满影响边界与资源约束、超限处置待决项、业务不变量及验证责任；隔离方案仍待设计比较 | degradation、日志/指标/追踪失败矩阵；不得补写审计、自动重试命令、放宽授权或回退JSON |
| OBS07 值守、恢复与未知对账 | 获授权业务/存储/审计/隐私及运维责任方 | 告警诊断/升级/恢复权限、已提交丢响应与明确失败/未知的处置、受控核验和人工恢复责任、演练及现场证据要求 | runbook、compensation；不删声明/receipt/key、不重封审计、不重置整库，恢复不承诺未经证明的零写/exactly-once |
| OBS08 Owner交接与高风险准入 | T04声明、T01核验、T00共享/组合，T02审计数据责任方及实际受影响Owner | 责任接受与原Owner授权、单写交接/停写边界、跨域影响、Accepted范围及人工高风险PLAN的审批依据、后续验证/回滚职责 | 八项共同验收的责任归属；GOV045不得关闭或绕过OPS040/SEC016的原高风险阻断 |

协调顺序建议：先确认OBS01/02/03/08的用途、信任、隐私和责任框架；OBS04–07可并行收集专业意见。任何相互矛盾、范围不符、未知签署权限或过期版本先退回，不填默认值。进入另批设计时可明确携带尚未裁决问题，但不得把未签条目表述为已接受参数或冻结最终合同；正式实施前须按获批设计和高风险PLAN核验对应必需签署及可执行证据。

### 受控材料提交与核验指引

以下只是人读提交指引，不是新JSON schema/CLI或签署系统；不得把OBS组塞入GOV044固定S01-S09输入，也不修改/运行GS03校验器作为本准入依据。每组各填一份，原文和真实人员授权材料保存在用户指定受控渠道，Git只登记获准的最小不透明引用/摘要，不提交患者数据、审计原文、原始路径、身份列表、凭据/连接串、私钥或未脱敏provider/告警正文。

| 提交/核验项 | 待填写或核对的内容 | 当前状态 |
| --- | --- | --- |
| 清单与版本 | OBS编号、材料版本、拟审批设计范围、适用基线及相关合同摘要 | 待提供 |
| 来源与签署权限 | 真实提交者/签署人及被授权角色、授权依据受控引用；T00仅核不代签 | 待提供/待核 |
| 决定与依赖 | 批准/不同意/有条件或仍未决的专业意见、依据、限制、相关OBS依赖/冲突及所需参数 | 待签，不代填意见或数值 |
| 受控材料身份 | 每份材料不透明controlledRef、明确版本、内容SHA-256及关联签署凭据引用；原文不入库 | 待提供/待核 |
| 生效与变更 | 签署/生效/失效条件、有效期或变更重签条件、适用环境/范围；未定项明确列出 | 待签，不代填日期期限 |
| 复核与处置 | 来源/版本/摘要内容匹配、权限与范围、相互一致性、异常退回、复核者授权及复核记录 | 待核，不预写通过 |

收到材料不自动读取引用目标或进行生产连接；由用户明确提供可访问受控材料和读取范围后再按授权核验。引用或SHA格式齐备不证明内容真实、签署有效、摘要与原文匹配或专业接受。未核/冲突/失效保持待核，不伪造已签和“全部齐备”；核验记录不写回业务事实或晋级生产。

OPS-059的S01-S09仍以[既有集中清单](#集中提交的专业待签清单)和既有受控模板为准，整条候选及原未决不变。OBS与S组可由同一专业域协调，但用途、基线、范围及审批对象必须分别明确；一组签署不能默认为另一组已获准，OPS059仍需其独立限域Accepted、全写者/外部scope及人工高风险PLAN。

### 后续审批关口与本轮验证

| 关口 | 所需批准或证据 | 本轮停留规则 |
| --- | --- | --- |
| A 本轮准入准备 | 四文件规划与待签清单、差异审计、独审、精确冻结及18串行门禁 | 只证明准备文档可交付，不为候选填设计证据 |
| B 合同设计 | 用户另批GOV045限域设计PLAN、实际四文件/Owner边界和可携带未决；专业输入按来源/权限/范围核验，扩围另审 | 当前未授权，不创建design树或合同/ADR工件 |
| C 正式实现 | 原Owner处理OPS040/SEC016状态/依赖及单写交接，明确限域Accepted、专业必需签署、人工高风险PLAN、真实任务DAG/文件/测试命令/观测与回滚证据 | 当前未授权；设计关闭不自动解除阻断，OPS059另立准入 |
| D 推送与合并 | 本轮冻结精确SHA的另行授权、PR CI、保护规则、独审及主线CI | 旧0d695112发布授权已执行，不外推 |
| E 上线 | 真实外部/现场/专业/环境审批及正式发布授权 | 当前不执行，六域生产NO-GO |

先运行治理窄测及四文件/原台账不变审计，独审无P0-P2后冻结精确SHA/tree，再按既有顺序串行governance:lifecycle、repository:governance:verify、documentation-facts:verify、process:verify、routes:check、routes:test、architecture:test、process:test、platform:iterations:test、build、lint、typecheck、test:unit、test:integration、test:smoke、test:all、security:browser:verify、static:test共18门禁。核原始日志、退出码、计数与SHA，最终证据另独审；失败留证后回修、复审、重冻，不改预算/断言。旧CI和18门禁不替本轮，环境skip不作通过、重叠套件不累加；本节不预支通过。

回退仅撤本轮治理准备增量，保留候选及原未决、声明/回执/审计、测试、受控材料和历史证据，无数据迁移或业务回滚。原路径隐私、真实PG/多实例及长期/现场缺口继续保留，不新增实现、签署或生产权威；三父Proposed、GS03未建设、默认schema19/41与六域NO-GO不变。本轮仅本地，设计、OPS059正式实现、新推送/合并和上线均另获批准。

## 2026-10-18 TEST-030 台账收口与访问知晓观测规划

用户本轮仅批准TEST-030台账收口、OPS-040/SEC-016运行观测缺口梳理和下一候选登记（USER-TEST030-CLOSEOUT-OBSERVABILITY-CANDIDATE-PLAN-2026-10-18）。基线为最新fetched origin/main@9c6f7b8e49087a3ea8bb9dc7ce276c36430c2840，主线CI39090689988九项成功、无开放PR。T00经process:plan/create建立process/t00-access-observability-closeout-20261018，仅协调者单写config/lifecycle-governance.json、ROADMAP.md、CURRENT_ARCHITECTURE.md、MODULE_MAP.md四文件；独审只读，Git及重型门禁串行。原脏主目录、已交付工作树和历史证据不动，不修改源码、测试、工具、helper、ADR、CI、依赖、schema或部署。

### 已核交付与本轮收口边界

TEST-030冻结94d7eeedef1f8d84db7dee2dd6f569a28435d5a7已由[PR355](https://github.com/xujiann/chronic-care-platform/pull/355)保护squash合并为上述主线，同tree8efef30aaf7b523bd7b0a9263f20659bd88b0387。独审无遗留P0-P2，18项本地串行门禁通过；专项88pass（新增43）、治理窄测173pass，9个指定语义变异由目标断言检出，其中4个新增检出、5个旧新均检出，不解释为穷尽证明。本地unit3689pass/45环境skip、integration386pass、smoke6pass、all4075pass/45环境skip，均0fail/cancel；重叠套件不累加，skip不作通过。

[PR CI39082878010](https://github.com/xujiann/chronic-care-platform/actions/runs/39082878010)与[main CI39090689988](https://github.com/xujiann/chronic-care-platform/actions/runs/39090689988)各九项成功；每轮独立真实PG1+44pass/0skip、Chromium60+13+3pass、依赖审计passed。保护未变、无admin/force绕过；Pages39090689951只是静态预览。受控交付证据为.codex-platform-evidence/feedback-material-test-protection-20261017/publication-20261018/delivery-publication-final.json，SHA256=e85dc93db37c1441e191c4ac7cd9ff1ced76974dab4b0dce2faa1f8ab699ca23，本轮重核其202份绑定证据；这些结果只证明旧交付，不替本轮四文件验证。

本轮仅把TEST-030限定测试任务置已关闭/已集成并关联EVD-PR355-INTEGRATION，移除已经兑现的“独审/冻结门禁待执行”阶段未决；原专业未决逐字保留，RISK-TEST-030仍open，MAP-MODULE仍保留其专业边界gap。OPS-040、SEC-016、OPS-059整条记录及其旧证据/风险不变；活动WIP3/5降为2/5，OPS-015原阻塞继续保留，不为凑推荐WIP启动候选。不新增递归收口任务。以下日期段落为各轮历史，当前TEST-030集成状态以本节和台账为准；本轮新治理提交尚未推送、合并或通过远端CI。

### OPS-040／SEC-016 运行观测缺口盘点

盘点只读既有实现，不运行现场探测、不读取真实审计/居民/监控材料。声明语义仍仅本人知晓，不追认访问合法性；生产/不支持的存储与PG会话配置拒绝不变。两项原高风险任务仍验证中/已实现，已集成代码与运行能力完成分开记录。

已有通用能力：src/http/platform-request-handler.js接入PlatformObservability；src/platform/observability/request-context.js提供请求相关ID及domain/subdomain/method计数、5xx错误和时长，server.js的recordRequestMetrics/buildRuntimeMetrics提供总体计数、慢请求、/api/metrics与Prometheus投影。相关ID可来自客户端，不作为可信身份或耐久命令标识。既有慢请求保留去query后的原路径，可能含事件标识，不能称为模板化脱敏日志；本轮不复制真实路径或修复共享实现。通用SIEM/Webhook及docs/production-observability-alerting.md已存在，但不能证明本声明专属告警和现场闭环完成，也不另建平行观测平台或套用worker合同。

| 交付项 | 当前可核事实 | 专属缺口与下一合同需明确的验收 |
| --- | --- | --- |
| structuredLogs | access-acknowledgement-command.js生成稳定错误码与同事务securityEvents；这是业务审计，不是可外送遥测，成功审计含actor/target | 固定事件/结果分类、字段白名单、脱敏与有界输出，区分新建、重放、拒绝及存储失败；禁止居民/actor/事件/回执/幂等键/载荷和原路径进入标签或日志，不把简单哈希自动视为匿名 |
| metricsAndAlerts | 通用HTTP聚合与既有SIEM适配存在；专属路由只返回状态与错误，没有按声明结果验收的指标链 | 低基数结果、错误、时长、容量/存储风险及告警复用方式；不能以普通HTTP200或只计5xx代表业务成功，阈值/窗口/接收责任及投递实证待批准 |
| tracing | 请求相关ID在壳层存在，声明调用未传专属关联端口 | 信任来源、有界关联与命令阶段边界及失败归因；不将客户端相关ID、业务ID、摘要或审计引用直接外送；不引入第二身份或持久回执权威 |
| healthCheck | /api/live与/api/health有通用存活/会话/存储信息，命令按环境与存储准入 | 明确专属不可用/拒绝/未知与通用存活区别；只读、不扫描或输出居民事实，不调用会追加访问审计的GET，不以探测补链/规范化/修复或开生产 |
| sloAndErrorBudget | 已有HTTP计数/累计与最大时长，没有本声明经批准的分母、窗口和预算合同 | 成功、重放、合法拒绝、故障及未知分别归类，明确样本缺失/重启/窗口；业务/运维批准SLO数值与误差预算后才可验收，本轮不代填数值 |
| runbook | 通用生产观测手册存在，命令已有容量拒绝、坏链拒绝、CAS冲突、生产拒绝 | 专属诊断/告警/升级/恢复步骤及权限、证据引用；区分已提交但响应丢失、明确失败与无法确认，不承诺未经证明的零写或跨实例exactly-once |
| degradation | 原命令遇环境、会话、坏链、容量与存储问题失败关闭 | 遥测sink缺失/抛错/超时/缓冲满不得改变原事务/回执/响应、再写成功或失败审计、自动重试命令、放宽授权或降级至JSON；精确隔离策略待合同准入 |
| compensation | 精确重放返回既有回执，冲突与容量拒绝均保留历史；没有自动撤销声明方案 | 只提出受控核验与人工恢复合同，未知结果不自动重发；不得删除声明/receipt/key、重封审计或还原整库来“补偿”；合法同键重放仍须当前身份/事件/环境重验 |

上述八项是待设计/待验证清单，不向OPS-040/SEC-016.observability八个完成字段填入规划文字。原真实PG/多实例、长期审计/容量、现场及高风险API目录元数据边界继续保留，通用PG绿灯不作为本声明生产适配证据。

### GOV-045 访问知晓声明观测合同设计候选

仅登记T00中风险非运行时设计候选，待批准/未建设，testIds/evidenceIds为空；本轮不创建候选工作树、ADR、测试或实现。拟议工作树/分支为process/t00-access-observability-design-20261018，未来拟仅写本轮同四份治理文件细化合同设计；若需要新ADR或其他路径须重新核准，不重写Accepted历史。

选项比较：直接增加专属遥测会跨入开放高风险源码及隐私/失败语义，当前未准入；只把通用HTTP与业务审计当完成会误关缺口；推荐后续另批限域合同设计，先冻结结果分类、敏感字段禁令、复用端口、失败隔离、八项证据边界与Owner拆分，再决定是否准入实施。设计本身无新运行能力或数据迁移，回退只撤设计/登记增量，保留原声明、审计、回执、旁路保护和全部旧证据。

候选dependencies仅GOV-014，含义是已闭合幂等行为合同的只读盘点基线，不是以无高风险依赖边规避门禁。OPS-040/SEC-016仍开放高风险任务，现行机器规则禁止从其扩展任何下游实施；GOV-045不能授予运行时权限，也不能由其关闭自动解除这些阻断。任何实现须先由原Owner处理任务边界/单写交接、高风险状态与依赖准入，接受明确限域设计和人工高风险PLAN，再登记真正可执行的测试和验证证据。T04负责声明语义，T01核验身份/原事件，T00负责共享观测/组合技术，T02原审计数据Owner不迁移；这些是待确认责任域，不代填真实签署人。

未来合同应提出合成验收矩阵：201新建、200精确重放、403当前撤权/越权、409重复/异载荷/CAS/容量/坏链、503环境/存储拒绝及已提交响应丢失/未知恢复；日志/指标/追踪零敏感回显、低基数、只读health、sink缺失/失败不改变原业务/审计/重放。届时先搜索并复用现有专项和HTTP基础设施，实际文件、测试ID和接入命令随高风险实施PLAN冻结，不在本轮制造新通过证据或替代真实监控投递。

### 本轮验证与后续授权

先执行治理窄测和四文件/原记录不变审计，独审无P0-P2后冻结精确提交/tree；再串行governance:lifecycle、repository:governance:verify、documentation-facts:verify、process:verify、routes:check、routes:test、architecture:test、process:test、platform:iterations:test、build、lint、typecheck、test:unit、test:integration、test:smoke、test:all、security:browser:verify、static:test共18门禁，复核原始日志、计数、SHA及最终证据。失败留证回修复审重冻，不改变预算/断言。旧18门禁与CI不替本轮，环境skip单列，重叠套件不累加；本节不预支本轮通过或集成结果。

本轮仅本地待集成，推送/PR/合并/上线另获授权。专业签署由用户协调，不代填责任人、参数、阈值或签署结果。OPS-059整条候选、S01-S09待签、三父Proposed、GS03未建设、默认schema19/41与六域生产NO-GO不变；不把观测规划当正式业务或生产准入。

## TEST-030 测试保护实施 PLAN

2026-10-17用户批准既有专项的离线元数据属性与变异测试实施（USER-TEST030-TEST-PROTECTION-2026-10-17）。基线origin/main@fe4822cbc3df05c206a297df4a3bf27948654335，PR354已闭合，main CI39013459334成功且无开放PR。T00通过process:plan/create建立process/t00-feedback-material-test-protection-20261017，协调者唯一写既有test/gs03-feedback-materials.test.js及必要台账、本PLAN、CURRENT_ARCHITECTURE、MODULE_MAP五路径；独审只读，其他工作树不动。WIP2增3/5，OPS040/SEC016及OPS059整条保持不变。下方候选段落保留登记时历史，本节及台账为当前授权状态。

目标与选项：补强既有Accepted离线合同，不新建校验器、通用生成框架或helper。仅测试保护和治理同步，不改scripts/src/模板/API/schema/CI/依赖，不读取真实签署或材料，不代填批准参数。若发现需改工具，保留失败和最小复现，另提准入。

实施前固定有限矩阵：种子1、7、23各构造每组两份材料的独立有向无环图，依赖仅指向较早组/同组较早材料；对组、材料及引用逆序和种子旋转、材料ID双射重命名验证接受且关系保真。单边破坏分别断言悬空、错属、重复、未声明跨组和组/材料三节点环错误码，不要求排列后错误索引路径一致。所有接受/拒绝均固定五项false与NO-GO，验证零回显、输入值/所有层描述符/原型不变。

对象矩阵覆盖root/baseline/每组/每材料普通与null原型以及全层冻结（数组仍为Array.prototype）；每个自有字段的访问器、非枚举，以及全部根数组/三种引用数组的索引描述符、Proxy及revoked Proxy，断言零getter/trap调用。资源矩阵对纯函数精确材料行128/129、ID64/65字符、引用160/161字符及依赖链验证，分别记录128行/引用边界的接受与越界拒绝；纯函数大输入不冒充CLI64KiB边界（旧专项另保护CLI）。

仓库外固定9变异点：M01引用上限159改158；M02标识符上限63改62；M03材料行上限128改127；M04关闭组环检测；M05关闭材料环检测；M06移除错属判定；M07移除重复引用判定；M08仅submissionRef非枚举绕过；M09引用数组Proxy检测移除。原件及旧专项先绿、新专项再绿；每变异检查精确单锚点替换、node --check及导入，再分别运行旧整专项与新目标命名测试。仅目标ERR_ASSERTION失败算检出；解析/导入/非目标异常不算，旧已检出与新增检出分列，不制造“新测试独占”结论。副本、runner和日志仅放工作树外.codex-platform-evidence/feedback-material-test-protection-20261017，记录来源/新旧测试/副本SHA、退出码、计数及原件前后不变。

先运行node --test --test-concurrency=1 test/gs03-feedback-materials.test.js test/gs03-admission.test.js及治理窄测；独审无P0-P2后冻结精确提交/tree，再串行governance:lifecycle、repository:governance:verify、documentation-facts:verify、process:verify、routes:check、routes:test、architecture:test、process:test、platform:iterations:test、build、lint、typecheck、test:unit、test:integration、test:smoke、test:all、security:browser:verify、static:test共18门禁。失败留证回修复审重冻；环境skip不算通过，重叠套件不累加，最终证据另独审。当前未预支任何测试或门禁结果。

回退只撤本片测试/治理增量，无迁移，不改业务事实或旧证据。签署真实性、材料内容与OPS059共同写者/正式限域Accepted/高风险PLAN缺口保持；三父Proposed、GS03未建设、schema19/41和六域NO-GO不变。完成仅本地待集成，不推送、创建PR、合并或上线。

实施结果（冻结前）：原45项保留，新专项88pass（新增43项），治理窄测173pass，均0fail/cancel/skip。外置mutation-results-v2.json记录9个语义变异目标断言检出，M01/M02/M03/M08为旧未检出而新增检出，另5个旧新均检出；不解释为全部缺陷可被发现。M08原短锚点出现两次，首次运行在创建该变异前安全中止；改为唯一shape描述符声明后重新隔离复跑，前次不完整结果保留。原件SHA未变。引用列表127项合法，128个唯一现有依赖必含self（语义拒绝），129项由资源上限拒绝；不虚造合法128依赖。组/材料三环分离、描述符及原型不变已测；冻结后18门禁和最终证据独审仍待执行，未集成。

## GOV-044 台账收口与下一测试候选

2026-10-17用户仅批准GOV-044台账收口及下一切片梳理登记。基线origin/main@112652379d233d0e1591608068414b5c506808a2，主线CI38994117630成功、无开放PR。T00在process/t00-feedback-material-closeout-20261017独立工作树唯一写config/lifecycle-governance.json、ROADMAP.md、CURRENT_ARCHITECTURE.md、MODULE_MAP.md四文件；独审只读，Git和重型门禁串行。不新增递归收口任务、源码、测试、helper、ADR或工具，不动脏主目录和已交付工作树。

冻结a4fc4bb4008eb29b684557acdafae62abec31cad已经PR353受保护squash合并为上述主线，同treedaff16753c1dc21a21a3f39b8bff51adbc81511b；独审无遗留P0-P2，18本地串行门禁成功。窄测112pass；unit3646pass/45skip、integration386pass、smoke6pass、all4032pass/45skip，失败取消均0，重叠套件不累加，环境跳过不算通过。PR CI38993566983/main CI38994117630各9项成功，真实PG每轮1+44pass/0skip、Chromium每轮76pass、依赖审计passed。分支保护未变、无admin/force；Pages38994117632仅静态预览，不是生产上线。观察器一次TLS超时单独留证、未重跑测试。受控交付证据为.codex-platform-evidence/feedback-material-index-20261016/publication-20261017/delivery-publication-final.json，SHA256为8cd0cb18fa6d607aa8c52108b1745a5e112c782e6492742dc724ce5a3b4c96dc；旧结果不代替本次收口验证。

仅将GOV-044限定离线工具任务关闭、能力标为已集成；原前两条专业unresolved逐字保留，RISK-GOV-044保持open，MAP-ARCH gap不删除。旧“本地门禁待执行/未集成”条款由已核证据替代，并关联待批准TEST-030。OPS-059整条候选及其他旧任务、风险、ADR、测试/证据、黄金场景和六域生产矩阵不变。活动WIP从3/5降为2/5；候选不占WIP，不为凑推荐WIP而启动未批准工作。

### TEST-030 离线元数据测试保护候选

仅登记待批准/未建设、中风险T00测试候选，依赖已集成GOV-044，不是OPS-059前置已满足或专业接受。现有专项已保护字段缺失、格式、引用归属/环、访问器/Proxy拒绝及CLI边界；本候选拟补独立合成图的确定性属性与变异保护，不声称已发现工具缺陷。现有TEST-GS03-FEEDBACK-MATERIALS仅定位基线，不是新增测试通过证据，候选evidenceIds为空。

选项：直接接入签署验真或正式业务会跨越未签范围；新增平行校验器/通用生成框架会重复既有工具；推荐获准后仅在既有test/gs03-feedback-materials.test.js补测试，不改scripts/src/helper/模板/CI/schema/依赖，不以新增合成实验替代正式准入。拟议工作树与分支为process/t00-feedback-material-test-protection-20261017，当前未创建、未授权实施。若测试揭示需修改工具，保留失败和最小复现，修复范围另批，不夹带源码修改。

未来PLAN需先冻结有限确定性样例/种子、独立预期和变异清单：覆盖合法DAG的组/材料排列、等价ID重命名且关系保真，逐边引入悬空/错属/重复/环的拒绝，普通/null原型对象及多层冻结、逐字段描述符/Proxy零调用、行数/引用长度等资源边界。不得要求错误路径在重新排列后不变；路径可随索引变化，接受/拒绝结论及固定false/NO-GO不变。只使用合成数据，不计算真实材料摘要或读取签署原件。

测试实施若另获批准，由T00唯一写上述专项，独审只读；变异副本/运行日志放仓库外。原件摘要及原专项先通过，变异须成功解析/导入并由目标断言检出，非目标失败或脚本异常不算检出；保留新旧计数、退出码和SHA，不改原件或降低门禁。具体矩阵、可执行命令和验收仍待准入，不在本轮运行属性生成或mutation。本候选无新运行能力，可观测性不适用；回退仅撤未来测试增量，保留原专项、工具和全部历史证据。

### 本轮收口验证与后续权限

先运行治理窄测及四文件/旧记录不变审计；独审无P0-P2后冻结精确提交/tree，再串行运行18项既有必需门禁并复核原始日志/计数/摘要。旧PR353绿灯不替本候选，冻结后若失败则保留日志、修复、复审、重冻。回退只撤本轮治理增量，不删工具、签署材料、receipt或业务数据。本节不预支本轮独审/门禁/集成结果；新推送、合并和上线另获明确授权。

S01-S09专业签署和材料核验仍由用户统一协调，未提供不代表不存在。GOV044格式metadataComplete即使为true，专业签署/原文/准入/正式实现/生产仍固定false；CALLBACK/STORAGE/S2三父Proposed、GS03未建设、schema19/41表和六域NO-GO不变。OPS-059正式实施须另有真实专业输入、限域Accepted、跨Owner前置和高风险PLAN；TEST-030不能解除这些条件。以下日期段落保留各轮历史在制描述，当前状态以本节和机器台账为准。

## 2026年10月16日 反馈材料离线核验

用户批准GOV-044，仅登记并实施反馈材料索引的必填项、版本与摘要格式、跨组引用和缺失检查。基线origin/main@f5fb989000fbb6695e533079d5c6b665bd058e8c，主线CI38835820511成功且无开放PR。T00独立process/t00-feedback-material-index-20261016单写15个登记路径，WIP2增3；独审只读，冻结后18门禁串行，失败回修复审重冻。

新增独立反馈格式，不伪填排期/报告；旧GOV031三合同语义不改，仅加法导出其有界只读读取函数。输入只含受控引用与摘要元数据，不读取原件/引用目标，不联网、不核专业签署有效性；输出固定专业签署、原文匹配、实施与生产未授权。完整索引也不能自动批准、销项或晋升候选。

详细字段、接口、验收及回滚见[限域ADR](docs/adr/2026-10-16-gs03-feedback-materials.md)。OPS059整条候选、S01至S09待签、三父Proposed、GS03未建设、默认schema19/41及生产六域NO-GO不变。专业签署由用户协调，正式业务实现、推送、合并和上线另行批准。本节不预支本轮测试、独审或集成结果。

## GOV-043 台账收口与 OPS-059 后续准入

2026-10-15本轮仅获批GOV-043台账收口及OPS-059下一准入事项梳理。基线为origin/main@bd029dda7fee442a2649a2d1000f509abc9e7c08；T00在process/t00-ops059-admission-closeout-20261015独立工作树唯一写台账、ROADMAP、CURRENT_ARCHITECTURE、MODULE_MAP四文件，独审只读，Git与重型门禁串行。原脏主目录和已交付工作树不动；不新增收口任务、专业合同、实施工作树、源码、测试、校验器或ADR。

冻结928cfde5e87427afd655b23888830511b412b36f经PR351保护合并为上述基线，同treee41e2a678e86795cf9ff6bcac833c187b304e647；原独审、45项窄测和18本地串行门禁通过，unit3601pass/45环境skip、integration386pass、smoke6pass、all3987pass/45环境skip，失败取消均0、重叠套件不累加。PR38696824497/main38708794923各9成功，保护未变，无admin/force；Pages38708794734仅静态。受控main-verification-351.json在.codex-platform-evidence/ops059-admission-plan-20261015，SHA256为c002131d156e70259cbae4d47a08500bec309f1489e469de2aa9fbc6e2d374c3。今天复核main未前移且无开放PR，旧证据只支持已集成规划，不替本轮四文件验证。

GOV-043仅关闭规划交付、能力标为已集成；原三条unresolved、MAP-ARCH gap及RISK-GOV043完整保留，S01-S09仍全部待签。OPS-059整条候选记录不变，仍为T05高风险待批准/未建设、正式testIds/evidenceIds为空；GOV042原四组与OPS059六条未决均未销项。OPS040/SEC016不变，活动WIP由3/5降为2/5，不新建递归收口任务。三父CALLBACK/STORAGE/S2仍Proposed，GS03未建设、默认schema19/41及六域生产NO-GO不变。

### OPS-059 下一步准入事项

下列是已集成准入计划的行动索引，不增加专业决定或新的实施授权。S01-S09详细清单、受控材料格式、P1-P4关口及未来职责/测试要求继续以[既有计划](#ops-059-正式实施准入计划)为准；本轮未收到真实Owner授权、批准参数、期限或专业签署材料，不将未提供解释为外部不存在。

| 顺序 | 下一事项及协作方式 | 进入下一关口的条件 | 当前状态 |
| --- | --- | --- | --- |
| 1 专业提交 | 由用户统一协调，优先S01主体用途/身份、S02字段/消息隐私、S03确切授权；据此核定S04签名摘要和S05唯一receipt/真实审计，S06-S09留存/恢复世代/全写者围栏/unknown对账可并行收集 | 每组提供真实Owner授权与签署的受控引用、决策版本/反馈-only范围、基线/合同摘要、批准方案和数值、适用/失效条件、依赖/未决及复核记录；不代填Owner、值或期限 | 九组均待签 |
| 2 材料核验 | T00收到授权可访问的引用后只读核对来源、SHA-256/版本、实际签署权限、范围/期限、依赖与各组一致性；原始专业正文/签名/凭据留在受控外部系统 | 缺失、不可访问、过期、冲突或不匹配材料先退回，不把收到、字段齐备或聊天确认标为有效签署；仓库只保存经授权引用和摘要 | 尚无材料可核 |
| 3 架构与前置 | 专业输入核验后，另提明确限域Accepted决策及与三父未决的接受关系；按真实机器/数据Owner拆分T01身份scope、T04授权、T08协议、T00事务/审计技术及全写者/恢复前置 | 逐入口覆盖含动态/间接/外部来源，证明共同fence持续至线性化；22项静态盘点、局部锁/CAS或一次版本复读不能代替，未知写者使新lane保持关闭 | 待限域架构评审 |
| 4 实施审批 | 另登记真实前置任务/DAG、单写路径、正式测试ID/文件/接入命令及日志/指标/追踪/健康/SLO/告警手册/降级补偿、兼容与回退；随后由用户另批OPS059及必要前置的高风险PLAN | 签署、架构Accepted与具体实现批准分别满足；未接线命令/库级、跨进程、HTTP与真实provider/现场证据分层，不用mock或旧治理绿灯晋升 | 正式实现未批准 |

现有GOV031离线工具仍固定feedback/schedule/report三合同且仅验证资料形状；不得伪填schedule/report或将documented/eligibleForManualReview解释为专业接受。若后续需要反馈-only资料适配，另行准入，不在本轮修改。历史空授权、500裁剪、200项观测、留存/legacy窗口、源身份世代及提交未知仍由原未决承接；不设默认数值，不暗改S1/default registry，不默降v1/JSON或删除receipt/key。

### 本轮验证与授权边界

本轮先治理窄测、四文件范围/原任务与风险不变审计，独审无P0-P2后冻结精确SHA/tree，再串行18必需门禁，核原始日志/计数/退出码及最终证据独审。旧PR351绿灯不替本轮通过；PG环境跳过不作通过。失败保留证据后回修、复审、重冻。回退仅撤治理增量，保留全部原设计、证据、未决和业务事实。专业签署由用户协调；正式实现、本轮新冻结推送/合并及上线均未授权。以下2026-10-15准入计划段落保留当轮在制文字；当前规划集成/收口状态以本节为准，专业与正式实施关口不因此改变。

## OPS-059 正式实施准入计划

2026-10-15本轮仅批准准入计划和专业待签梳理，由用户统一协调专业签署，正式实现另行批准。T00以main@499f9b899a87eecfc80dce75a560cf2998113f6a为基线，在process/t00-ops059-admission-plan-20261015独立工作树单写台账、ROADMAP、CURRENT_ARCHITECTURE、MODULE_MAP四文件，登记GOV-043。独审只读，Git与重型门禁串行；不改源码、测试、父ADR、校验器、schema或现库，不新增签署系统、服务、模型或实施工作树。OPS-059仍为T05高风险待批准/未建设，testIds/evidenceIds继续为空；OPS040/SEC016不变，活动WIP3/5仅因本治理计划在制增加。

PR350已将上一四文件收口保护合并为上述基线，与冻结3484f7d47c76cfe4569368a91c7f8a5207e8c78c同tree90bb48e17d3576c77db36013341e204fc18ac3a5；PR38665296071/main38666350042各9成功、保护未变，Pages38666349795仅静态。旧18本地门禁通过，全量3987pass/45环境skip/0fail/cancel，重叠套件不累加。受控main-verification-350.json位于.codex-platform-evidence/gs03-inventory-closeout-20261014，SHA256为0ab5245b38ed23f820fbfd152b5d395232ef9fad334fcde7f2e7a2aaab0ffbb7；这些事实只证明旧交付，不替本轮验证或正式准入。

### 已证事实与拟议方向

CALLBACK/STORAGE/S2三父ADR仍Proposed。S1、内存事务、结果判定、receipt组件及合成预检只各自达到Accepted的限定范围，未提供正式反馈命令、可信provider身份或共同写者围栏。写者事实详表继续唯一引用[STORAGE的W01-W22盘点](docs/adr/2026-10-01-referral-callback-storage-atomicity.md#gov-042-逐写入口事实盘点2026-10-12)，22项与18源码摘要不是穷尽证明；不再复制或扩写第二份入口清单。默认schema19/41、GS03未建设及生产六域NO-GO不变。

推荐仍是先完成专业决策和跨Owner前置，再按明确限域Accepted及高风险PLAN实施反馈-only业务命令。直接接HTTP/现库会跨越未签边界；重复合成组合只能重复局部证明，不能建立真实授权、全写者和外部scope提交协议；本计划不替这些选项作最终技术接受，也不正式选定SQLite或PG权威。

### 集中提交的专业待签清单

S01-S09是对既有九组未决的协调提交视图，不是新的权限、协议或签署事实源。各组候选责任域仅供用户协调，不代表真实Owner已经接受；全部当前状态为待签，真实签署人及其授权依据、批准值、生效/到期/撤销条件、受控签署引用和内容摘要均待提供。原GOV042四组未决及OPS059六条未决逐字保留在台账，不能用本计划销项。

| 组别 | 候选协作责任域 | 需作出的专业决定与提交材料 | 解除条件 |
| --- | --- | --- | --- |
| S01 主体用途与身份范围 | T05资源、T01身份scope、T08调用方及四类真实主体 | 来源机构/接诊机构/区县/主管部门逐格读、反馈写和最小重放权限；稳定principal、账号机构/医生/居民scope目录、跨principal同逻辑事件责任 | 经授权Owner签认每格及身份目录/fence责任；可读不自动等于可写，role/body标签不作可信身份 |
| S02 字段状态与消息隐私 | T05业务、消息与隐私责任方 | 正式反馈字段/类型/长度/时间、feedbackStatus与performance白名单、终态/hold转移、两类站内消息收件/命名空间/最小正文、公共结果投影 | 正式字段及全部持久意图覆盖获签；反馈不归档报告、不外发，站内sent不解释为外部送达 |
| S03 确切授权与受控时钟 | T04授权语义/citizen-chronic数据、T05及T01撤权入口 | residentAuthorizationId、resident/目标/purpose/dataScopes、root/meta冲突、到期及提交前时钟复核、revoke/resume/reassign、续权新ID、历史空ID及500裁剪 | 同ID授权及其只读版本受共同围栏保护，缺失/失效不借另一授权，时钟容差不代填 |
| S04 版本签名与意图摘要 | T08协议、T01身份、T05与真实调用方/入口运维 | 显式版本、method/canonical path/principal/body字节、URL编码代理保真、正式digest版本/字段、key重试、keyId分配轮换、独立已知向量 | 签署规范及独立向量一致；合成摘要和共享v1 HMAC不作正式provider信任，B片信任另审 |
| S05 唯一receipt与真实审计 | T08语义提名、数据/存储、platform-governance审计责任方 | 唯一入站receipt事实源/Owner、最小存储/公共字段、namespace+合同版本+key、真实v15本次principal/目标/成功事件关联、拒绝审计策略 | 同事务真实hook责任及业务绑定获签，FK存在不替成功语义；不复制患者正文或第二账本 |
| S06 留存容量与legacy兼容 | 隐私/留存、存储、T08与真实调用方 | 保留期限、容量/隐私删除、tombstone和key可否复用、legacy名单/截止/已迁移禁止回流、无摘要历史及冲突处置 | 批准真实值与受控历史政策；不从200项观测推长期去重，不自动补历史receipt，不无限双轨 |
| S07 权威身份与恢复世代 | T00存储技术及数据/身份/恢复责任方 | 唯一存储权威、源身份/恢复世代与namespace/key/audit源绑定、全进程停写、备份回放/核对、RPO/RTO及旧runtime兼容 | 恢复/停写及完整已提交事实保护获签；不暗改S1或预占迁移版本，不删回执/重置key |
| S08 全写者与外部scope围栏 | T00、T01及T04/T05/T06/兼容状态/维护各事实Owner | 对W01-W22及动态/间接/scripts/外部目录补交完整覆盖声明；逐入口同端口或激活前拒绝，外部授权版本/租约/锁持续至线性化及失效处置 | 真实Owner逐入口受控签认与可验证协议，未知来源继续阻断；一次重读版本/进程锁/局部CAS不是共同fence |
| S09 unknown受控对账 | 获授权业务/存储/隐私/审计及运维责任方 | 原principal/合同版本/原key/同意图的重启核验、当前授权与公共最小投影、撤权后私有对账权限/渠道/时限/审计、补偿与值守 | 明确提交/回滚/丢响应/未知四态政策获签；unknown不作零写，不换key盲重发或伪补拒绝/成功审计 |

建议用户先协调S01-S03确定业务/身份/授权边界，S04-S05据此冻结协议与事实责任，再联合核定S06-S09的留存、围栏、恢复及对账；可以并行收集材料，但任何未决不得因其他组已签而被默认接受。所有真实签署和专业正文留在受控外部系统，仓库只登记经授权的引用、版本与SHA-256，不保存原始签名、凭据或患者/provider正文。

提交每组时请附：组号、决策版本与适用反馈-only范围、基线/相关合同摘要、真实Owner授权和签署材料的受控引用、批准方案及参数、有效/失效条件、依赖与未决、复核记录及内容SHA-256。收到材料仅表示待复核；T00核对来源、适用范围、版本/摘要、签署权限和相互一致性后才能登记已核，不把普通聊天确认或引用字符串当专业有效签署。缺值明确待签，不先填默认天数、时钟容差、legacy期限或RPO/RTO。

### 正式实施的分阶段准入

| 阶段 | 完成条件与停留规则 | 当前状态 |
| --- | --- | --- |
| P0 本轮计划交付 | 四文件规划、集中待签表、独审、精确冻结及本轮串行门禁；只证明计划可交付 | 本轮在制，门禁另验 |
| P1 专业输入核验 | S01-S09受控决策及全写者补查材料逐项真实核验，冲突/过期/未知先退回；GOV042关闭不替运行前置满足 | 待专业签署 |
| P2 架构与实施拆分 | 正式限域Accepted决策需明确与三父未决的接受关系，冻结版本/权威/接口/不变量/恢复；按真实Owner另登记存储、身份scope、授权与业务任务及依赖DAG/单写范围 | 待独立架构及高风险评审 |
| P3 实施方向审批 | 用户另批OPS059及必要前置的具体高风险PLAN、可执行测试ID/文件/命令、观测/回滚/兼容及验收；不得用本治理批准激活候选 | 未授权正式实现 |
| P4 限域实施与验收 | 获准后逐片测试、独审、冻结和串行门禁；全部写者/外部scope未获证明时新lane仍关闭，接HTTP/默认registry/现库/生产各独立准入 | 本轮不执行 |

P1资料真实齐备不是P2架构Accepted，P2 Accepted也不代替P3具体实现批准；签署未齐时停在计划和材料收集，不修改OPS059为已批准。现有GOV031六节离线校验器只检查资料形状，固定feedback/schedule/report三合同；不能为了反馈-only伪填schedule/report、改空模板为documented或把eligibleForManualReview当实施授权。后续如需反馈-only资料适配须另行准入，本轮不修改或运行该工具作为正式审批依据。

### 未来职责拆分与单写边界

以下仅为待审批拆分方向，不创建新实施任务或授予写权。实施任务登记时重新核实实际机器Owner、受保护路径、最新main、WIP及依赖；不得把源码process归属等同数据/专业Owner。

| 责任单元 | 未来应单独审批的交付 | 不得代替的责任 |
| --- | --- | --- |
| T01身份scope及真实目录权威 | 可信principal/账号机构/医生居民scope与全部变更写者共同fence，当前身份拒绝边界 | T08验签或T05业务不能自造provider身份 |
| T04授权语义与数据 | 确切授权端口/到期续权/裁剪及授权冲突写者；与T01直接撤权入口协同 | 不以任一有效授权或客户端同意替确切授权 |
| T08入站协议 | 经签认版本/规范字节/调用方迁移和最小回执语义；真实provider信任另片 | 不拥有T05业务或替存储Owner选择权威 |
| T00存储/组合及审计技术集成 | 已批准同源事务端口、真实v15 hook责任接点、全部通用/维护写者围栏、恢复与迁移治理 | 不在T00任务中承载T05领域实现，不改变审计机器数据Owner |
| T05 OPS059 | 在已准入可信端口上实现反馈业务白名单/状态与消息/receipt意图并提供领域专项；当前拟议两路径仍未创建 | 不接管身份/授权/共享存储；无正式端口时不以mock或内存实验宣称共同提交验收 |

未来T00/T01/T04/T08前置任务须有明确限域批准和可执行证据，再与OPS059建立真实依赖。OPS059待批准不能作为本治理计划的已获准高风险实施前置；本轮GOV043仅依赖已关闭设计GOV042，不形成候选的运行时下游。若涉及其他数据Owner、报告/排期或维护路径，须按实际覆盖另拆，不假定本表穷尽。

### 未来测试证据和回退要求

未来正式测试应覆盖：四主体读/写/最小重放逐格正负；严格字段及method/path/版本/principal/正文/key逐项篡改；精确授权/purpose/dataScopes/root-meta/时钟与续权新ID；当前授权优先于回执、每个持久意图字段冲突、跨principal事件与消息key；双连接/进程撤权/重绑/只读授权版本变化/第500条裁剪/旧快照拼新版本；真实v15本次主体目标绑定及逐案例/每消息/观测/双审计/source/receipt/COMMIT前后故障；原key重启核验丢响应/unknown、撤权隐藏旧receipt、超过200观测/历史冲突/留存到期/恢复世代及通用旁路。上述均为未来验收族，不新建虚假的可执行testIds，也不把本轮治理或旧合成测试标为通过这些用例。

正式准入时需把各测试族映射到实际文件/命令、事实源和负责Owner，区分库级、跨进程、HTTP与真实provider/现场层；未接HTTP的命令测试不证明HTTP接线，离线/合成证据不替现场。运行能力还必须交付脱敏日志、指标/追踪、健康、SLO/告警、故障手册、值守、降级与补偿；具体阈值与期限待Owner批准。

本轮先治理窄测、四文件/旧台账不变审计，独审无P0-P2后冻结精确SHA/tree，再串行18必需门禁并核原始日志/计数/退出码。旧18门禁及CI不替本轮，PG环境跳过不作通过；失败保留证据再回修、复审、重冻。回退只撤本轮规划增量，不删除原设计、未决、receipt或业务数据。未来正式回退须先停新lane、保留已提交事实，再按获批恢复/对账方案处理，不默降v1/JSON。3484f7d4发布授权已执行；本轮新冻结的推送、合并和上线均另行授权。

## GOV-042 盘点设计收口与候选登记

本轮批准范围仅为台账收口及下一正式实现候选登记，日期为2026-10-14。基线为origin/main@3c652f5827044380d253063a3c7c90342045d060；独立工作树process-v2/t00-gs03-inventory-closeout-20261014，分支process/t00-gs03-inventory-closeout-20261014。T00唯一写config/lifecycle-governance.json、ROADMAP.md、CURRENT_ARCHITECTURE.md、MODULE_MAP.md四文件；独立审查只读，Git与重型测试串行。原脏主目录及已交付工作树保持不动，不新建收口任务、Markdown、源码、测试或ADR。

GOV-042的盘点设计已由冻结be5a0944d36095efb1a4f69266d425450c6ad1d0经PR349保护合并至上述主线，同tree2cc631668dead261f304ef43cdc74dc721bffd4f。独审及旧18串行门禁成功；unit3601通过/45跳过、integration386通过、smoke6通过、all3987通过/45跳过，失败取消均0，套件不累加。PR CI38328776115、main CI38333268125各9成功，保护规则未改变；Pages38333268261仅静态。受控main-verification-349.json的SHA256为80d40fcd9431258c1a7ea101db07db0ce42d47a779b05151a1c9f7f527032f8e，路径为.codex-platform-evidence/gs03-writer-inventory-20261012；旧证据只支持盘点交付，不替本次四文件门禁。今天复核主线未变、无开放PR，最新夜间Lifecycle gates38473877623成功。

GOV-042仅关闭限定设计交付、能力为已集成；原四组unresolved完整保留并关联OPS-059及下方集中专业待签清单。RISK-GOV041/042仍open，22项已发现入口与18源码摘要不证明穷尽、专业齐备或共同围栏成立。OPS040/SEC016保持原状，活动WIP从3/5降为2/5，候选不占WIP。三父CALLBACK/STORAGE/S2仍Proposed；GS03未建设、默认schema19/41表、生产六域NO-GO不变。以下2026-10-12及此前段落是当轮记录，不覆盖本节当前状态。

### 下一正式实现候选 OPS-059

OPS-059仅登记为待批准/未建设、高风险，由T05负责反馈业务命令，T00负责集成。候选目标是反馈-only业务命令首切片，复用已存在的S1候选、receipt组件、真实v15 hook及父合同拟议共同事务，不重做GOV041协议或GOV042清单，不以追加合成实验代替正式前置。选项比较：直接启用HTTP/现库会跨越未签边界；重复内存组合不能证明真实授权与全写者围栏；推荐前置齐备后按限域Accepted ADR及高风险PLAN实施业务命令，排期/报告及后续接线独立准入。

未来拟议单写路径为src/care-coordination/gs03-feedback-command.js与test/gs03-feedback-command.test.js，工作树/分支仅登记拟议名称，未创建或授权写入。输入版本、具体端口、正式测试ID及命令须在准入时冻结。T00正式存储/全写者/恢复围栏、T08可信身份签名各需另立限域任务和审批；本候选不授予其源码写权，不在T00任务中夹带领域实现。

正式实施准入至少须满足：

- 用户协调真实Owner分别签署四主体用途/principal/最小重放、专业字段状态/消息隐私、确切授权purpose/dataScopes/root-meta/到期续权、正式canonical字节/摘要/key及跨主体事件责任。
- 唯一receipt Owner、真实v15当前目标/principal/成功事件绑定、留存/tombstone/key复用/legacy窗口/历史冲突、源身份恢复世代和unknown受控对账已有受控决策。
- 逐入口覆盖全部冲突与外部scope变更写者，共同fence持续至线性化；未知/未签来源不作不存在，一次版本复读不作围栏证明。停写恢复与激活前拒绝策略须可验证。
- 独立限域Accepted决策、人工高风险PLAN、可执行正式测试及接入命令齐备；当前testIds/evidenceIds为空，不把既有治理或合成实验当正式业务验收。
- 窄测及未来完整门禁证明当前授权优先于重放、撤权/500裁剪/重绑/旧快照交错、业务/两消息/审计/source/receipt同事务、失败回滚及COMMIT未知四态；日志、指标、追踪、健康、SLO、告警/手册、降级补偿须随运行能力交付。

本候选不含排期/报告HTTP、现库升级、默认S1注册、provider信任、专业代签或生产激活。正式实施审批及专业签署均未授予；风险保持open，生产NO-GO。

### 本轮门禁与回退

四文件范围与台账状态先窄测，独审无P0-P2后冻结精确SHA/tree，再串行执行18项必需门禁；本轮证据独立绑定，不预写通过。门禁失败保留原始日志，回修、复审、重新冻结；45项本地PG环境跳过不作通过。回退仅撤治理增量，保留原设计、历史证据和全部业务数据，不删除receipt或重置key。be5a0944精确推送合并授权已执行，不外推；本次新冻结推送、合并与上线均未授权。

## GS03 写者与事实源盘点设计 PLAN（2026-10-12）

用户已批准GOV-042仅逐写者/事实源盘点设计与Owner决策收集，正式实现另准入。上一冻结42567e3864f7bde6b123feeac6bcc6b579869796经PR348保护合并为e64835fed38561ee8232296c7aaffd84aec1ef81，同tree c7d7c0646b9c0541f4429f49c05de3d42a01054b；PR38203379624/main38204090520各9成功、保护不变，Pages38204090497仅静态。受控main-verification-348.json只证明旧四文件交付，不替本设计测试。

新独立T00工作树process-v2/t00-gs03-writer-inventory-20261012/分支process/t00-gs03-writer-inventory-20261012来自上述最新主线。T00唯一写台账、ROADMAP、既有STORAGE/S2两ADR、CURRENT_ARCHITECTURE、MODULE_MAP六文件；A只读服务/授权调用链，B只读档案/身份scope/状态/恢复/审计，独审只读，Git与18重型门禁串行。原脏主目录及旧工作树不动。GOV042验证中只表示文档形成；OPS040/SEC016不变，活动WIP3/5，不预支验证或集成。

目标为将GOV029入口类别补成可复核逐入口证据。单一详表落在STORAGE的GOV042段，22项W01-W22分列调用链、事实源/读集、版本采集/检查/提交时点、写集/裁剪、局部锁/CAS及拟议处置/待签；S2引用它并列共同提交依赖和未来验证。受控source-inventory.json绑定18份源码/机器合同摘要、两开发只读发现及搜索边界。选项中，重复协议设计或合成组合不解决旁路；推荐先盘点并显式暴露未知，专业决策齐备后再审正式实现。不新增模型/服务/校验器/Markdown，不改GOV041协议或GOV031离线校验器。

当前发现：S0业务读与metadata采样未证明同一锁内快照；S1仅检查传入版本键；进程key锁/可选CAS与角色限制不等于共同围栏；500裁剪会影响授权只读依赖；SQLite读后normalize不能直接称立即写盘；真实v15 hook在旧事务内不证明未来receipt成功语义。安全/访问审计机器归属来自SYSTEM_COLLECTIONS而非普通domain-data-ownership条目，仍待真实审计责任接受。动态/间接引用、全部scripts/部署维护、派生scope数组写者及真实外部目录尚未穷尽，不凭22项或静态搜索宣布全写者已封堵。

专业事项继续由用户统一协调、分别签署，沿用下方九组集中清单，补明确跨principal同逻辑事件责任及receipt隐私删除/容量/到期政策亦未定。真实Owner、批准值、期限及签署凭据不代填。RISK-GOV041/042仍open，三父Proposed、GS03未建设、schema19/41及六域生产NO-GO不变；盘点设计可以限域交付，不把专业未决销项。

先治理窄测及六文件/源码不变审计，独审无P0-P2后冻结SHA/tree，串行18必需门禁并复核原始日志计数/摘要/退出码；失败保留证据后回修、复审、重冻。既有testIds仅治理验证，W01-W22的正式交错/fence/故障矩阵是未来验收，不称本轮已运行。PG环境跳过不作通过，不累加重叠套件。

回退仅撤本设计文档增量，保留源码、数据库、旧风险及证据，不删receipt/重置key。42567e38精确发布授权已执行，不能外推至本设计新冻结推送合并。正式命令/HTTP/现库/S1默认注册、全部写者接线、身份provider信任、专业接受及上线均须分别准入。

## GS03 设计收口与写者盘点候选 PLAN（2026-10-12）

本轮仅批准 GOV-041 台账收口、下一切片梳理登记及专业待签事项集中提交。基线为 origin/main@a704be427f29968ee6981bdf11b0b7848be0313b；独立工作树 process-v2/t00-gs03-design-closeout-20261012，分支 process/t00-gs03-design-closeout-20261012。原脏主目录保留不动。T00 唯一写 config/lifecycle-governance.json、ROADMAP.md、CURRENT_ARCHITECTURE.md、MODULE_MAP.md 四文件，开发 A/B 与独审只读；不修改源码、测试、schema 或 ADR，不递归创建收口任务。

GOV-041 限定反馈合同设计由冻结 b6c8fb00751e6439c11c2b85e72e976253738f27 经 PR347 保护合并为上述基线，同 tree 12a43e8ae00bb6003f97d766bd5a76852a1f7491。旧交付18串行本地门禁成功；unit 3601通过/45跳过，integration 386通过，smoke 6通过，all 3987通过/45跳过，失败和取消均0，不累加重叠套件。PR CI38032848795、main CI38033530133 各9成功，保护规则不变；Pages 38033530157 仅静态。受控证据为 .codex-platform-evidence/gs03-feedback-contract-20261010/main-verification-347.json，SHA256 2bf21cf8cc8ad51deb90f6b68c05fdb6217915036a686585135bac3a362d20aa。今天复核主线未变，后续生命周期检查成功；这些旧证据不替代本轮四文件验证。

关闭 GOV-041 仅表示设计交付已集成；其专业未决完整承接至待批准 GOV-042、仍 open 的 RISK-GOV-041 和下列集中待签清单，不表示问题解决或三父 ADR Accepted。GOV-041 unresolved 清空仅用于限定设计闭合，专业缺口没有销项。OPS040/SEC016 保持原状，活动 WIP 从3/5降为2/5；待批准候选不占活动 WIP。默认 schema19/41表、GS03未建设及生产六域NO-GO不变。

### 下一候选：GOV-042（待批准，不实施）

推荐仅做共同提交的逐写入口与事实源准入盘点：逐入口列实际文件/调用链、机器事实源与语义/数据/路由责任域、读集及采样/版本时点、写集及裁剪、CAS/锁/事务、反馈冲突、外部 scope 变更写者、拟议共同端口或接线前拒绝策略，以及证据、待签状态与未知项。按“已证现状/拟议处置/待签/未知”分离，不凭非穷尽清单宣称围栏完整。

盘点至少涵盖三类 callback、直接建案及 case actions、workflow-actions/SLA、授权 grant/revoke/resume/reassign 与独立撤权、personalRecords POST/PATCH 和其他新增/导入及500条裁剪、状态集合/reset/启动seed、管理脚本/备份恢复/源世代、principal/机构/居民scope全部变更入口，以及真实v15审计接点。现有 GOV029/S2 端口设计与非穷尽写者表、GOV041反馈协议、GOV031六节离线校验器不重做；合成预检及未接线组件不升级为正式能力。

GOV-042 实施须另获仅盘点设计准入。拟由 T00 单写六份既有文件：config/lifecycle-governance.json、ROADMAP.md、docs/adr/2026-10-01-referral-callback-storage-atomicity.md、docs/adr/2026-10-04-gs03-shared-transaction-contract.md、CURRENT_ARCHITECTURE.md、MODULE_MAP.md；这些未来范围并非本轮授权，当前不改 ADR。不新建 Markdown、服务、模型、校验器或合成组合，不接正式命令/HTTP/共同写者，不启用默认S1注册或provider信任。事实与责任输入齐备后，正式实现另立限域 Accepted 决策和高风险领域任务。

### 集中专业待签清单

以下均为未决输入；协作责任域只是候选，不是已任命的真实 Owner。由用户统一协调，各专业事项另行签署；真实签署人、批准值、期限及受控凭据均未提供，不代填或用一般聊天批准替代。

| 决策组 | 候选协作责任域 | 必需签署输入 | 当前状态 |
| --- | --- | --- | --- |
| 四类真实主体与用途 | T05/T08/T01、真实调用方 | 接收机构、源机构、县级及行政部门的业务用途、稳定principal与账号机构目录、读写/最小重放逐格权限 | 待签 |
| 专业字段与消息隐私 | T05、业务及隐私责任方 | 专业字段、状态转换、效能口径、两类应用消息的最小投影与隐私约束 | 待签 |
| 确切授权 | T04、语义及慢病数据责任方 | 授权ID、purpose、teleconsultation/dataScopes、root/meta、到期、续权/恢复、历史空ID政策 | 待签 |
| 正式签名与摘要 | T08、身份及真实调用方 | method/path/version、canonical字节、keyId及轮换、v2字段顺序/类型、独立已知向量；不沿用合成摘要 | 待签 |
| 唯一receipt与审计事实源 | T08提名、存储/数据/审计责任方 | 单一入站receipt权威、最小投影、真实v15源与当前principal/目标/事件绑定 | 待签 |
| 留存与历史兼容 | 隐私、留存及调用方 | 留存天数、tombstone/key复用、legacy白名单/期限、无摘要历史冲突和人工对账 | 待签 |
| 源身份及恢复世代 | T00、存储/数据/身份责任方 | 源身份/恢复世代、namespace/key/审计源绑定、停写与恢复批准 | 待签 |
| 全写者及外部scope围栏 | T01、身份scope及全部写者责任方 | 穷尽变更入口、共同fence连续覆盖至线性化、停写/恢复与接线前拒绝策略；一次重读版本不等于围栏 | 待签 |
| unknown受控对账 | 获授权对账、隐私及审计责任方 | 丢失响应后的原key/当前授权、读权限、隐私与审计、响应时限；撤权后不公开receipt | 待签 |

### 验证、回退与授权边界

本轮先完成窄测与四文件范围核验，独审无P0-P2后冻结精确SHA/tree，再串行运行18必需门禁；本轮日志与证据独立绑定，不预写通过或借用旧绿灯。失败保留日志并回修、复审、重冻。45项真实PG环境跳过不作通过，CI环境证据不代替现场/生产验收。回退仅撤治理文档增量，保留源码、现库、旧风险和历史证据，不删除receipt或重置key。

旧 b6c8fb00 推送/合并授权已执行，不外推。本轮新冻结推送及CI后保护合并须另授权；GOV-042盘点设计须另批准；正式实现、上线及各专业接受仍分别准入。

## GS03 反馈-only 合同设计 PLAN（2026-10-10）

用户明确批准 GOV-041 仅合同设计与准入梳理，不含正式实现或上线；精确 84f00b99 推送/保护合并授权仅用于上一治理冻结，不外推至本片。T00 从 fetched origin/main@10722a08f17618ad32af02efc97c3585d0cd5d41 建立 process/t00-gs03-feedback-contract-20261010，原工作树和脏主目录不动。上一 PR346 的主线验证另由仓库外精确证据闭合，不用旧 CI 代替本片门禁。

目标是将现有 CALLBACK/STORAGE/S2 三份 Proposed ADR 的反馈子合同整理为可供 Owner 决策的现状、推荐、备选及验收矩阵；不接受父 ADR，不替真实调用方、授权、存储、身份、隐私或留存责任方签署。选项比较：只增合成测试无法选择正式合同；一次接三条 HTTP 缺准入且越界；本片推荐先设计反馈-only，排期/报告、正式命令、共同事务及全部写者接线、provider 信任和生产分别另审。

单写范围固定为台账、本 PLAN、三份既有 Proposed ADR、ADR README 及六份 AS-IS 图共12文件。开发 A 只读核 T05 字段、四类调用用途、确切授权与副作用；开发 B 只读核 T08 principal、签名、key/版本与旧 lane；T00 唯一写合同治理、Git 和串行门禁，独审只读。已有 OPS040/SEC016 不变，批准 GOV041 后活动 WIP 为3/5；登记的 testIds 仅现有治理检查，未来验收矩阵不是本轮通过的 v2 测试。

设计风险中；正式领域实现仍高风险另立准入。缺可信调用方目录、反馈专业字段/状态、purpose/dataScopes、签名规范字节、唯一receipt Owner、留存/tombstone/legacy期限、源世代、全冲突写者及外部scope fence、未知结果对账等输入时逐项标待签署，不编造生产值或正式摘要/HMAC golden。既有合成预检与未接线内存组件不升级为正式协议，默认schema19/41表、GS03未建设与生产六域NO-GO不变。

先核方向与独立准入，再细化设计及治理窄测；终审无P0-P2后冻结精确SHA/tree，串行18必需门禁，失败保留日志并回修、复审、重冻。完成仅指限域设计文档和本地门禁，不能预支新PR/main CI或专业接受。回滚只撤本片文档/治理增量，保留源代码、数据库、旧风险和历史证据；不删除回执、重置key或放宽v1。新提交推送/合并须另获精确授权，专业事项由用户统一协调并另行签署。

## GS03 测试收口与反馈合同准入 PLAN（2026-10-10）

本轮授权仅为 GOV-040/TEST-029 台账收口及下一切片梳理、登记。T00 从最新 fetched origin/main@a75563f1288a3101770b65b722f74e5c4657673c 创建独立 process/t00-gs03-next-intake-20261010；保留原工作树及脏主目录，不移动或覆盖用户改动。本候选只改台账、ROADMAP、CURRENT_ARCHITECTURE、MODULE_MAP 四文件，不递归创建收口任务；其自身审查、冻结和门禁证据在仓库外单独绑定，旧交付绿灯不替代本候选验证。

PR #345 已保护合并：冻结 bbf2dab3b8300e98d851015ad0b347fd8124a9e5 与 main a75563f1288a3101770b65b722f74e5c4657673c 同 tree 4b9121a8109cc45b01621c0548ed4bf242e19d96；最终独审、18 本地串行门禁、PR CI38023425215 和 main CI38024073744 各9项成功。全发现3987pass/45真实PG环境skip/0fail；Pages38024073823仅静态发布。按 EVD-PR345-INTEGRATION 精确证据仅将 GOV-040/TEST-029 标为已关闭/已集成，释放相应 map gap，WIP4降2；OPS-040/SEC-016不变，RISK-GOV-040/RISK-TEST-029继续open。初版P2、mutation解析失败和门禁依赖缺失原日志保留。

下一片 GOV-041 为“反馈-only v2合同与Owner准入候选”，待批准/未建设，不占活动WIP。当前只登记方向，不修改 Proposed ADR 或实现正式协议。建议先细化现有 CALLBACK/STORAGE/S2 的反馈子合同与审批输入，避免把合成摘要剥前缀当 S1 正式 digest_version=2。现有内存事务、结果判定、回执store和预检都未接 HTTP；追加合成组合不能替代正式身份、授权及全写者共同提交证明。

选项：继续合成测试增量不解决正式合同未决；直接接三类回调缺审批前置且范围过大；推荐先完成反馈-only合同设计与Owner决策表，再另行准入未接线正式命令。后续排期/报告、provider信任B片、正式共同事务/默认migration注册、HTTP新lane及生产现场分别登记，不默许一片授权全部。

合同设计获批后，开发A只读梳理T05反馈字段、四类既有调用主体用途、确切授权purpose/scopes/续权与副作用；开发B只读梳理T08可信principal命名空间、签名方法/规范路径/主体绑定、key与旧lane迁移条件。T00是 Proposed合同和治理文件的唯一写者，独审只读；不由agent签署真实Owner、隐私/留存或供应方事项。正式字段/摘要算法、唯一receipt数据Owner与留存/过期策略、legacy名单/截止期、全冲突写者及外部scope fence、源世代和未知提交对账政策必须逐项待决，不预填专业值。

GOV-041 testIds仅复用现有治理验证，TEST-024/025只作v1现状基线，均不是正式v2验收。设计完成标准为已证现状/推荐/未决分离、Owner输入和审批层次完整、字段与摘要/签名/授权/重放/四态故障验收矩阵可审查；父ADR仍Proposed，设计完成不授权正式实现。正式命令须另有明确限域Accepted决定和高风险领域任务，T05/T08单写src/test、T00单写公共组合，明确无HTTP/现库时才能实施；不提前创建或宣称该能力。

本四文件收口先治理窄测与独审，独审通过后冻结精确SHA/tree，再串行18必需门禁；失败回修、重审、重冻，不覆盖旧日志或并发重型门禁。回滚只撤本次台账/文档增量，保留PR345测试、组件、数据库和历史证据。新提交推送/合并须精确授权；原bbf2dab3授权已执行，不外推。专业事项由用户统一协调并另行签署，GS03整体验收未建设、默认schema19/41表及生产六域NO-GO不变。

## GS03 预检测试保护 PLAN（2026-10-10）

当前交付状态以上方PR345收口记录为准；下文阶段结果为冻结前历史，不追改其失败/待验事实。

阶段结果：初版独审发现P2描述符深比较漏掉等内容对象替换，A补严格value/get/set身份断言及两个oracle反例，T05修复7fb72c4c经T00串行cherry为39c5a942。最终仅追加94行，旧13组不变；修后专项15/15、八文件组合162/162，零失败零跳过。外置run-QgXhIb证明旧13组在原版及mutant均通过，增强原版15通过、mutant14通过/1个指定新增组失败；16字段逐项原INPUT/变ACCEPTED，源与测试摘要不变。旧P2及run-tMmmIp解析失败保留；预期mutant失败不是门禁失败或通过。GOV040/TEST029仍验证中/已实现，最终独审、冻结18门禁及远端集成另以精确新证据证明。

用户要求完成台账收口并登记实施下一测试切片。PR344冻结90621078与保护合并71b7f0a8同tree66df893b，18本地串行门禁、PR38014750414及main38015479057各9成功；全发现3985pass/45环境skip/0fail，Pages仅静态发布。仅关闭GOV039/OPS058限定非生产合成预检交付；原风险仍open、GS03未建设、六域NO-GO。精确证据见受控main-verification-344.json，不替代本候选验证。

最新fetched origin/main@71b7f0a8为T00/T05共同基线；WIP先4降2，再登记GOV040/TEST029回4/5，OPS040/SEC016保持原范围。复用Accepted ADR-GS03-FEEDBACK-PRECHECK-001；旧非枚举负测添加未知hidden字段，即使删除enumerable检查仍会因字段集合拒绝，缺少独立回归保护，未发现运行时缺陷。

选择仅补既有专项，不改实现或另建正式协议。开发A独占test/gs03-feedback-precheck.test.js，覆盖3+9+4已知字段分别非枚举、合法值getter及setter-only拒绝/零调用，三层普通或null原型的冻结合法输入及原golden摘要，接纳/拒绝路径原型和描述符不变；保留旧13组。开发B只写仓库外受控mutation探针/证据，在独立child内存编译唯一删enumerable判定的mutant，旧冻结13组应通过而新增矩阵明确失败；核具体失败名/计数/退出与timeout、原源码和测试摘要不变，不将预期mutant失败算门禁通过。无宽泛纯度guard。

T00唯一写台账、本PLAN、架构及模块图，唯一操作Git索引与串行集成；两开发不互改文件，独立审查者只读。先治理窄门禁及独立准入，再实施和窄测；最终独审通过后冻结精确SHA/tree，串行18必需门禁；失败回修重审重冻，历史日志保留。本轮不推送、合并、上线；新冻结需独立授权。回滚只撤本片测试/治理增量，不动已集成组件、库或业务事实。无src/helper、HTTP、授权签名、S1/default schema、依赖或CI拓扑变化；专业仍另签。

## GS03 非生产反馈协议预检 PLAN（2026-10-09）

用户批准 GOV-039/OPS-058 合成纯函数与负测，详见 docs/adr/2026-10-09-gs03-feedback-precheck.md。基线 main@5929fe18，PR343旧执行器限定交付已同树保护集成、PR/main各9成功；只关闭 GOV038/OPS057，风险open，WIP4降2再增4。T00治理单写；T05 A新src、B新test互不交叉，独审准入后实现、复审后冻结，18必需门禁串行。本片不推送合并上线；无 HTTP、真实身份授权、签名、现库/S1/default schema改变；专业另签、GS03未建设、六域NO-GO不变。

## GS03 执行器输入边界修复 PLAN（2026-10-09）

用户要求继续开发，GOV-038/OPS-057只修复既有Accepted ADR-GS03-OUTCOME-001合同内输入异常逃逸，不扩大接口或专业权限。基线origin/main@8942e1c2；PR342同树保护集成、PR/main各9成功后，仅关闭GOV037/OPS056限定初始化交付，风险保持open，WIP先4降2再登记回4。

目标是输入null、撤销Proxy或environment/port访问异常时返回固定rejected/admission/productionReady=false，先核环境、无效环境不得访问port，无事务调用或遗留占用。方案选择受保护读取，保留合法访问器、额外字段、原并发/unknown及四态行为；不新增精确字段限制、身份规则、HTTP、现库、默认schema、依赖或生产装配。

T00单写台账、本PLAN、架构和模块地图；A在独立T08只写gs03-transaction-outcome.js，B只写既有专项gs03-transaction-outcome.test.js，Git索引串行；独立审查者只读。先准入核验，回归先证旧缺陷，再修复及相关组合测试；独审通过后冻结，串行18项必需门禁，最终SHA/日志摘要保存在仓库外受控证据。不借PR342结果证明本候选，不推送、合并或部署；回滚仅撤本片增量，不动库和已提交历史。

后续业务优先评审反馈回调纵向闭环，其正式事务、确切授权、全写者围栏、留存和未知结果恢复仍需独立准入及责任人决定。影像质控缺机构归属核验及外调/本地提交耐久对账；医保日终对账当前只比较汇总，需逐笔绑定以识别相互抵消的差错；公卫已有合成闭环及租约恢复，仍需共同持久事务/CAS和跨实例竞争验证；后台任务已有checkpoint及未知恢复组件，仍缺受控常驻调度、围栏和运行交付。以上新协议分别准入，不因模块存在或局部测试通过晋升整体验收；黄金场景及生产六域保持未闭合/NO-GO。

## 2026-10-09 GS03 非生产内存初始化 PLAN

用户批准GOV-037/OPS-056显式自有内存初始化：真实runner与未注册S1先于端口发放，复用原租约引擎，旧空库工厂兼容。ADR见docs/adr/2026-10-09-gs03-memory-bootstrap.md。PR341已同tree集成e835fd2f，PR/main各9成功、18本地门禁，全发现3962pass/45skip/0fail，仅闭合GOV036/OPS055限定交付；风险仍open。T00治理、A单写adapter、B单写新专项，独审冻结后串行18门禁并按已有保护流程推送合并。默认19/41、父Proposed、GS03未建设与生产六域NO-GO不变。

## GS03 回执检查修复与组件组合 PLAN（2026-10-09）

GOV-036/OPS-055修复store TEMP元数据观察导致适配器unknown的合同内缺陷，组合三个已集成组件与原生v15/S1结构及真实hook开展隔离回归。真实migration runner专项独立，不新增bootstrap或正式业务接线；准入和专业决定清单见docs/adr/2026-10-09-gs03-receipt-composition.md。PR340已同树集成42a90fee，PR/main各9成功及演示Pages成功；仅关闭GOV035/OPS054限定交付，风险/GS03未建设及六域NO-GO保留。用户继续开发并沿用既有保护交付流程；T00治理、T08 A源/helper与B两测试单写，独审冻结后串行18门禁。

## GS03 未接线回执读写组件 PLAN（2026-10-08）

用户批准GOV-035/OPS-054开发测试，复用S1定义，新增未装配回执组件与专项。固定namespace、同键精确匹配/冲突拒绝、不可变INSERT；调用方持有事务，matched/staged不表示授权有效或已提交。基线main@c69e25b0，PR339与冻结8871d6e3同tree67932107、PR/main各9成功，先闭合GOV034/TEST028限定测试交付，WIP2增4。T00治理、T08两开发分别单写组件/测试、独审只读；详见docs/adr/2026-10-08-gs03-receipt-store.md。默认schema/HTTP/现库不变，父Proposed及生产NO-GO保留；用户协调专业另签。本片不推送合并上线。

## GS03 事务组件组合验收 PLAN（2026-10-08）

用户批准GOV-034/TEST-028仅开发测试：组合已集成结果执行器和内存适配器，验证多类合成事实首次、重放、故障回滚和未知隔离。合成审计占位不是真实v15或专业证据，详见docs/adr/2026-10-08-gs03-transaction-composition.md。基线main@302919c5；PR338冻结b57f44d5同tree1e12e7f9，PR/main各9成功，先闭合GOV033/OPS053限定交付，WIP2增4。T00治理、T08双开发分别单写helper/专项、独审只读；冻结后串行18门禁。不改src、HTTP、现库、默认schema或父Proposed，不推送合并上线；用户协调、专业另签。

## GS03 内存事务适配 PLAN（2026-10-07）

GOV-033/OPS-053沿用户确认的非生产路线实施自建内存连接的事务适配，专业事项另签。核PR337精确同树与PR/main九成功后闭合GOV032/OPS052，释放单写范围，WIP2增4。基线main@fba3c706。详见docs/adr/2026-10-07-gs03-memory-transaction.md；不接外部连接、文件库、现库、HTTP、持久业务或生产；独审冻结后串行18门禁，本轮不推送合并。

## GS03 非生产提交结果判定 PLAN（2026-10-07）

用户统一协调、专业事项另行签署；按已确认非生产路线实施最小提交结果组件。GOV-032负责准入，OPS-052在T08独立工作树写模块和专项；核PR336精确提交、同树与PR/main CI后闭合GOV031限定交付并释放治理写范围，再登记两任务，WIP2增4。基线main@574b4dd8。详见docs/adr/2026-10-07-gs03-transaction-outcome.md：明确commit前后失败、异步端口和unknown，测试真实内存SQLite；不接HTTP、现库、默认启动、完整共同事务或生产。独审后冻结串行门禁，本轮不推送合并。

## GS03 离线准入资料校验 PLAN（2026-10-05）

用户批准 GOV-031 非生产离线校验与负向测试，限域 Accepted 见 docs/adr/2026-10-05-gs03-admission-validator.md。基线 main@4a831303，WIP2增3，T00 唯一写工具、模板、专项及治理。缺项/待定拒绝，齐备仅可人工评审，永远不授予实施或生产权限，父 Proposed 不变。专项及独审后冻结串行门禁，本轮不推送、合并、HTTP、现库或上线；回滚只撤本片增量。

## GS03 隔离实验交付事实收口 PLAN（2026-10-05）

- 用户已授权原范围修复、验证、推送与保护合并，并指示继续推进。本收口是该交付的必要事实更新，只改台账、路线图和数据地图三文件，不增加业务能力或运行时范围。
- PR334冻结2a5671f9与保护合并fe925ffb共享tree9a3ad272；PR CI37259811096及main CI37264160208各9项成功，主线提交已fetch核对。新Linux真实文件链接负测通过；PR真实PG认证影子1项、主回放CAS44项均零跳过，浏览器E2E60+13+3通过。独审和18项本地串行门禁通过；全发现3816通过/45环境跳过/0失败。旧失败与修复记录保留，精确证据见受控pr334-delivery.json。
- T00从最新origin/main@fe925ffb建立process/t00-gs03-storage-experiment-closeout-20261005，唯一写三份治理文件，独审只读。GOV030/TEST027只关闭已集成的限定准入和隔离实验交付，WIP4降2，仅释放MAP-DATA对应两个gap；OPS040/SEC016保持原状，原任务编号、分支与证据链保留。
- 正式协议、Owner、外部scope、全写入口fence、历史留存/容量、恢复世代及provider/现场缺口仍由开放RISK-GOV030、RISK-TEST027与父Proposed设计承接。默认schema19/41、GS03未建设与生产六域NO-GO不变。
- 本收口自身须专项、独审、冻结18项串行门禁后推送，精确新head CI全通过后保护合并，再核主线CI；PR334绿灯不能证明本候选。最终提交与验证写仓库外受控证据，避免递归新建收口任务；回滚仅撤销本次三文件事实增量，不动已集成代码、数据库和历史证据。

## GS03 Linux CI 修复与保护集成 PLAN（2026-10-05）

- 用户确认原切片内修复、独审、重新冻结及完整18项串行门禁后推送新提交，在该提交CI全通过时按既有保护规则合并PR334。批准标识为USER-GS03-STORAGE-CI-REPAIR-MERGE-2026-10-05；不授权部署、生产或新增业务范围，原实验ADR与父Proposed边界不变。
- 旧冻结da556bb3本地18门禁通过、全发现3816通过/45环境跳过/0失败，但PR334 CI37253921134在Linux真实文件符号链接负测失败：期望UNSAFE_LINK，helper却分类FOREIGN_FILE。该run其余8作业成功仍不能抵消独立required单元全集失败；旧日志和摘要保留，不重试原错误换绿灯。
- A在原T08单写helper，只把文件链接拒绝与普通foreign条件分离，须在stat/realpath/数据库打开前拒绝；B只读核原测试真实分支及目标摘要/目录不变断言。T00单写审批、事实与证据；独审只读。默认schema19/41、实验20/42、运行时/HTTP/现库/CI拓扑均不变。
- 原GOV030/TEST027继续验证中／已实现，WIP4/5，不提前关闭或释放gap。新专项、组合独审、冻结全18门禁及新head远端CI必须分别完成；Linux本机未执行须如实列出，只由新CI确认。合并限定实验交付后核精确merge/tree及主线CI，不把仓库证据解释为GS03完整或生产GO。
- A最小修复T08提交741ebae6，helper先lstat链接拒绝UNSAFE_LINK，之后才普通stat/realpath；测试/child不变，narrow-6-linux-ci-fix本机18通过/0失败/0跳过，Windowsjunction分支实际执行。Linux分支、新组合独审与冻结门禁以及新head CI待验；旧失败不能由本机通过覆盖。

## GS03 隔离存储事务验证 PLAN（2026-10-04）

- 2026-10-04原准入历史：用户仅批准限定开发测试，独立Accepted ADR只授权新测试harness；父Proposed、正式Owner/协议/外部scope/留存/恢复不变。当时不推送、合并或上线；2026-10-05的当前交付权限和顺序以本页上方追加PLAN为准，仍不部署上线。
- PR333已保护同树集成eeb7730e，PR/main各九项CI成功、真实PG各44项零跳过；上一片限定闭合，不作为本片证据。最新fetched origin/main为本T00/T08工作树共同基线，WIP2登记为4（GOV030/TEST027与OPS040/SEC016），原两任务不变。
- T00单写治理及独立ADR/六图，A只写新harness，B只写新专项和child。先准入独审及专项再放行T08，复用真实runner、未注册S1、严格audit-chain与真实v15 appendAuditDeliverySourceChanges，不改生产模块或默认schema19/41表。
- 验收与回滚以新ADR为准：三合同精确事实/source关联、双进程撤权与同键、expiry、逐副作用回滚及四态恢复、审计错绑与路径拒绝。只测试合成同库身份，不宣称正式外部scope fence或全写者修复；实验库禁止交旧runtime。
- 三份新测试文件已由T08提交cf24895c并准备到T00；实际专项已登记，第三轮16通过/0失败/0跳过，前两轮12通过/4失败与14通过/2失败日志保留。Windows junction分支实际执行，Linux分支未在本机执行。GOV030/TEST027为验证中／已实现，非已集成；代码独审后组合冻结并串行执行18项门禁，不预支独审/全门禁/PR/CI。GS03未建设、六域生产NO-GO。
- 修复使用新库WAL模式、真实锁忙unknown，以及自有临时副本的身份/schema/ledger预检；副本绝不参与授权、回执或提交判断。预检后敌对并发替换源文件的TOCTOU不在受控合成实验边界内，须独审确认限域说明，不将本方案用作生产现库接入。
- ed3c9def独审发现两P2，原记录保留：reconcile提交前缺expiry复核、冲突负测缺逐字段及合法授权重绑。A/B各在原单写范围修复，T08提交5678f6d1，narrow-4-review-fix为18通过/0失败/0跳过；新组合需独立复审后冻结，不复用旧候选放行结论。
- 1febf3b5复审通过后冻结；串行前10门禁通过，第11 lint发现预检finally不安全throw，后7项未执行，旧冻结失败证据保留。原A修清理错误保留结构，T08 a1c46a44，narrow-5-lint-fix为18通过/0失败/0跳过，单文件eslint通过；新组合需独审后重新冻结并完整重跑18门禁，旧10项不替代新提交验证。

## GS03 S2 限定设计交付闭合 PLAN（2026-10-04）

- 用户“批准并闭合”追加授权 `USER-GS03-S2-CLOSEOUT-2026-10-04`：推送冻结S2、精确CI成功后保护合并及限定治理闭合。原设计授权 `USER-GS03-S1-MERGE-S2-DESIGN-2026-10-04` 保留为历史来源，不扩大为HTTP/UoW、现库、默认迁移注册或生产授权。
- PR332冻结 `2791aa19` 经保护规则合并为 `713ab5d0`，同tree `c49f56e2`；PR CI `37176589829`、主线CI `37177140686` 各九项成功，PR真实PG44pass/0fail/0skip。Pages `37177140739` 成功只说明静态发布。原S2独审无P0-P2、18项冻结串行门禁通过，本地test:all3798pass/45环境skip/0fail；旧P2及准入失败记录保留。
- T00单写台账、路线图和数据地图三文件，独立审查者只读；复用GOV029限定交付，不新增领域任务。工作树由process:create从最新origin/main `713ab5d0` 建立；主线验证成功后，本候选将限定设计任务标为“已关闭／已集成”、WIP3降2，MAP-DATA只释放此设计gap。OPS040/SEC016不变，原任务工作树/分支和需求来源保留。
- 正式Owner、共同事务权威、外部scope协议、历史留存及恢复继续由开放RISK-GOV029及两份Proposed ADR承接。设计完成不表示这些事项已解决；正式schema仍v19/41表，GS03未建设、六域生产NO-GO。
- 本三文件收口是独立候选：专项、独审通过后冻结，重新串行执行18项门禁，再推送、精确CI及保护合并。此PLAN不预支自身测试或集成结果；最终提交/CI由仓库外受控证据绑定，不递归创建收口任务。回滚只撤回本片治理事实，不动已集成设计、业务库或历史证据。

## GS03 S2 写入口与事务合同设计 PLAN（2026-10-04）

- 用户确认两项授权：S1冻结b74a2136推送、CI成功后保护合并；S2仅inventory/Owner/旁路策略、事务接口及故障验收设计。新设计本身不授予源码、现库或生产权限，父ADR保持Proposed。
- PR331已保护合并为5134be76，与freeze b74a2136同tree8ac26212；PR37171948143/main37172517261各9success，真实PG各44pass/0skip，Pages37172517393静态success。GOV028/DATA009仅关闭S1限定交付，正式head19/41表不变，风险由父Proposed与GOV029承接。GOV029转实施中并依赖两项闭合任务，WIP3/5；OPS040/SEC016不变。
- 工作树由process:create以明确S1待集成依赖基线b74a2136建立，合并后已核main同tree；最终提交须承接最新main基线，不把候选当main。初始在制重叠校验失败后改候选等待；B提前落盘的未跟踪Proposed草稿已停笔保留，直到保护合并/mainCI核实及单写权移交后才正式承接，记录见受控intake-check.json。
- A唯一写旧存储ADR的写入口清单；B唯一写新S2事务合同ADR；协调者唯一写治理/索引/六图必要事实，独立审查者只读。设计涵盖授权、会诊、三回调、档案、消息、成功审计、通用状态/导入/恢复/裁剪及身份scope变更写者，不把模型盘点作为真实Owner签字或穷尽证明。
- 复用现有端口概念，比较共同事务与现有全状态写入，明确外部身份fence、首次/重放/冲突、失败四态和逐副作用回滚。未知提交只经受控同key核验，不fallback或补写成功审计；留存/历史/回滚方案供人工选择。
- 回滚仅撤回本片自有设计及登记，旧证据和数据库不动。文档/生命周期专项及独审后冻结18项串行门禁，未执行项如实列出；GS03未建设，六域NO-GO。新S2推送/合并另需授权。

## GS03 S1 未装配迁移 PLAN（2026-10-03）

- PR330精确head c100a9f6、merge1abd8a40同树，PR/main CI各9成功；GOV027和TEST026仅关闭限定交付，风险由父Proposed及新任务承接。
- GOV028单写中央准入；DATA009独立共享迁移任务，A只写定义、B只写新专项。新Accepted ADR只授权S1，WIP4/5，OPS040/SEC016不变。
- 范围、字段、事务责任、验收与回滚见 [S1 ADR](docs/adr/2026-10-03-gs03-receipt-migration-definition.md)。正式head19不变，无现库/自动注册/HTTP；独审后冻结串行门禁，本轮本候选不推送合并，GS03未建设，六域NO-GO。

## TEST-026 独审恢复与测试补强（2026-10-02）

- 对旧候选 `458fc4d1` 的独审已恢复：无P0/P1，提出两类P2——成功/并发副作用缺精确字段与关联断言，三合同冲突及路径隔离负测不完整。原审查记录见 `review-458fc4d1.json`，旧候选不直接冻结。
- 开发B重新独占T08既有测试文件，补三合同逐字段意图冲突、合法异目标/跨主体、完整业务/receipt/消息/双审计/source关联及并发零重复写断言，并用自有合成tempRoot边界负测验证拒绝前后库字节与目录不变。helper/child与正式运行时均未改；`narrow-review-fix.log` 为20通过/0失败/0跳过。复审与完整门禁以新候选精确证据为准，不复用旧候选通过结论。
- TEST-026仍为验证中／已实现，WIP4/5；独审通过后才冻结并串行运行18项门禁。本轮不推送、合并或上线；正式协议/存储ADR仍Proposed、实验Accepted边界和六域NO-GO不变。

## TEST-026 旧候选与当时审查阻塞（2026-10-02）

- T08 候选 `194d29a2315144027ef4e9c715bfa04e1ae2cd1f` 已准备到 T00 为 `fd068f6817b30f250a2e5dbeec3e0600a623fc04`，仅三份测试目录文件，尚非主线集成或审查冻结。准入独审通过；最终代码独审因 reviewer agent 额度耗尽未完成，不得由协调者自审替代。
- 首轮专项 `narrow-1.log` 15通过/2失败；开发者停笔后由 T00 接管测试文件，修正错误码预期分类与漏传预期值，未放宽断言、未改授权语义。`narrow-2.log` 17通过/0失败/0跳过，含真实 SQLite、多进程同键、撤权双排序、逐事实回滚、提交前后进程退出及同键恢复；失败日志保留。已绑定专用 testId，状态仅“验证中／已实现”，WIP4/5。
- 本次准备仅为后续独审保留一致候选。额度恢复后先完成代码独审并修复，再冻结运行18项串行门禁；当前未执行冻结重型门禁、远端CI、推送、合并或上线。正式ADR仍Proposed，实验Accepted不解除现网旁路/迁移/provider/现场风险。

## TEST-026 隔离 SQLite 回调实验 PLAN（2026-10-01）

- 用户已批准无 HTTP、一次性合成库实验。独立 Accepted `ADR-GS03-EXPERIMENT-001` 只提供实验例外，正式协议和存储 ADR 仍 Proposed。GOV-027 沿既有单写范围承接本次准入治理，TEST-026 为独立 T08 高风险任务；WIP 从 3/5 到 4/5，不关闭未推送的 GOV-027 设计交付。
- T00 原设计候选 `073a25a4` 的18项本地门禁通过、主线 `b37e3ce9` 的 CI 成功，仅为前置事实，不作本次候选证据。T08 由 process:plan/create 从最新 fetched origin/main 创建 `process/t08-gs03-sqlite-experiment-20261001`；A 单写 experiment helper，B 单写实验测试与 child helper，T00 单写 ADR/总账/六图，审查者只读。
- 目标是唯一回执、确切授权与同库副作用的真实 SQLite 原子性、撤权竞争及四态恢复；新库临时 DDL 不属于平台 migration，不改 schema head。范围、非目标、数据最小化、测试矩阵与回滚完整见新 ADR 的 PLAN。实验生命周期不 TTL、不删单条 receipt、不复用 key；只清理自有合成目录。
- 先核准入与文件所有权，再专项测试和独审；通过后冻结，串行执行18项适用门禁。准入阶段测试尚未落地，不提前声称已实现或通过。正式旁路接线、provider、迁移、留存和现场另审；GS-03 未建设、生产六域 NO-GO。本轮不推送、合并或上线。

## GOV-027 GS-03回调receipt与撤权原子提交设计 PLAN（2026-10-01）

- 准入与事实：PR #329 的 Proposed 合同细化冻结 `29bd1a72` 与受保护合并 `b37e3ce9` 共享 tree `b836be04`；18项冻结本地门禁通过，PR CI `36873994691`、main CI `36875552422` 各九项成功，静态 Pages `36875552482` 成功。精确证据见 `.codex-platform-evidence/gs03-callback-repair-design-20261001/pr329-delivery.json`。GOV-026 只关闭已集成的限定设计文档交付，原 ADR 仍 Proposed、风险仍 open、五项外部待决由原 ADR/RISK 与新 GOV-027 继续承接，不解释为实施批准。WIP 先由 3/5 释放到 2/5，再登记独立中风险设计任务 GOV-027 回 3/5；本分支基线 `origin/main@b37e3ce9` 起始干净。
- 目标、选项与所有权：仅评审入站回调 receipt 与撤权/续授权的同一事实提交边界。独立 Proposed `ADR-GS03-STORAGE-001` 比较现有 JSON 快照、SQLite 事务及已批准持久命令机制是否可承载资源/主体/意图/授权绑定的耐久 receipt；允许提出具体推荐（例如隔离 SQLite 候选），但存储权威、集合和迁移均未正式选定或获实施批准。GOV-027 依赖已有限关闭的 GOV-026 父协议设计交付，不把父 ADR 当 Accepted。T05 持有会诊业务事实，T04 持有居民授权事实，T08 持有外部来源，T00 协调存储/跨域合同；隐私与存储责任人须确认保留/删除和失败恢复。T00 唯一治理写者负责总账、ROADMAP、文档清单、DATA_MODEL/API_MAP及另三图必要当前库存数字；独立 ADR 作者只写新 ADR 正文与 `docs/adr/README.md`，不互改文件。
- 风险、迁移与回滚：必须区分首次、精确重放、撤权与回调竞争、明确回滚、提交成功但响应丢失和提交结果未知；旧无 digest 回执不倒算或自动接受，200 项网关事件不当作耐久权威。新 ADR 只提出迁移/兼容/对账备选、前置条件和回滚策略，不执行 schema、runtime、权限、API、provider、worker 或生产变更。失败时撤销本轮设计和治理增量，已提交会诊、回执与审计事实保持原样；既有回调合同 ADR 继续 Proposed，GS-03 未建设、六域生产 NO-GO。
- 验收与交接：任务、需求、风险、Owner、精确写范围及 MAP-DATA/MAP-API gap 已登记；作者新建的 ADR 仍为 Proposed，机器 decision 与当前文档闭集已同步，仅代表设计材料存在。独审→冻结→18 项适用本地串行门禁后才可称本候选验证通过；当前不写测试通过、PR/CI或用户已选存储权威。后续任何高风险实现、迁移或生产接线须另立 Accepted ADR/审批与任务。本轮不推送、合并或部署。

## PR327/PR328 GS-03 v1限定测试交付事实收口（2026-10-01）

- TEST-024 的 [PR #327](https://github.com/xujiann/chronic-care-platform/pull/327) 冻结 `4d50c225` 与保护合并 `07d67bbe` 共享 tree `d8d68a5b`；冻结18项串行门禁通过、`test:all` 3763pass/45环境skip/0fail，PR CI `36744134039`、main CI `36745604162` 各九项成功，静态 Pages `36745604150` 成功。精确交付记录见 `.codex-platform-evidence/gs03-callback-v1-20260930/pr327-delivery.json`，不复用为 TEST-025 证据。
- TEST-025 的 [PR #328](https://github.com/xujiann/chronic-care-platform/pull/328) 冻结 `afac898d` 与保护合并 `028801cd` 共享 tree `a937f62f`；冻结18项串行门禁通过、`test:all` 3764pass/45环境skip/0fail，PR CI `36826912177`、main CI `36827895768` 各九项成功，静态 Pages `36827895752` 成功。精确交付记录见 `.codex-platform-evidence/gs03-callback-boundaries-20261001/pr328-delivery.json`，不复用为 TEST-024 证据。
- 两项仅关闭 v1 隔离合成真实 HTTP 现状测试交付，状态“已关闭／已集成”，WIP 从 5/5 降为 3/5（GOV-026、OPS-040、SEC-016）。风险保留 open：跨 URL 签名、跨主体同键、撤权后回调和旧回执/200项窗口均未修复；GOV-026 继续细化 Proposed ADR，GS-03 仍未建设，生产六域 NO-GO。本三文件元数据收口及同期 ADR 细化是新候选，仍须自身独审→冻结→18 项适用串行门禁，不把 PR #327/#328 绿灯自证为本候选通过，也不推送、合并或部署。

## GOV-026 GS-03 回调修复合同细化 PLAN（2026-10-01）

- 用户新增授权仅为既有 Proposed `ADR-GS03-CALLBACK-001` 的设计细化，不是 Accepted 或高风险实现批准。基线 `origin/main@028801cd`，本 T00 分支 `process/t00-gs03-callback-repair-design-20261001` 起始干净。GOV-026 沿原编号转“实施中／已实现”（只指已有设计文档）；T00 单写 `config/lifecycle-governance.json`、`ROADMAP.md`、`API_MAP.md`，独立 ADR 作者单写既有 ADR 与 `docs/adr/README.md`，不创建新 Markdown。TEST-024/025 在主线 CI 精确核验和另行事实收口前仍为“验证中／已实现”，WIP 仍 5/5，不预支释放。
- 目标与方案：以 TEST-024 的三合同角色/签名/副作用现状和 TEST-025 的跨 URL 签名、跨主体同键、撤权首次/重放现状为反例与迁移输入，细化五项待决及拟议 v2 资源签名、可信 principal 命名空间、精确授权、回执/副作用原子性和历史兼容。维持 ADR 原三选项顺序：方案1仅刻画 v1 不晋升；方案2分阶段 A+B 为待评审推荐方向；方案3完整中继/独立账本为高代价备选。不得将现状断言、推荐方向或本轮批准写成已接受协议、已验证修复或现场信任。
- 风险与非目标：五项调用方、存储/原子提交、旧无 digest 回执迁移、供应方信任与生产现场决策继续待外部 Owner/用户裁定；旧回执不倒算、不自动接受，200 项事件窗口不证明耐久。仅编辑既有设计/索引及三份治理文件；不改 source、test、API、签名、权限、schema、CI、worker、部署或生产。GS-03 仍未建设，生产六域 NO-GO。
- 验收与退出：ADR 明确 v1 事实和 v2 提案、五项未决、Owner、迁移/回滚、安全负测与失败/越权/恢复矩阵；本轮新候选须独审→冻结→18 项本地串行门禁，完成前不写为通过，之后才交用户决策，不推送、合并或部署。回滚仅撤销本轮设计细化和治理增量，保留 TEST-024/025 的已集成测试及历史回执/审计；PR #327/#328 的成功不能替代本轮文档与元数据候选自身验证。

## TEST-025 GS-03 v1回调边界现状测试 PLAN（2026-10-01）

- 准入与基线：用户仅批准下一测试/治理切片。PR #327 已保护合并至 `origin/main@07d67bbe`，PR CI `36744134039`、main CI `36745604162` 各九项成功，静态 Pages `36745604150` 成功；最新 main Lifecycle `36779524950` 成功。本 T00 分支 `process/t00-gs03-callback-boundaries-20261001` 起始干净；机器在制从 4/5 登记为 5/5，TEST-024 和 GOV-026 均不伪关闭。T00 唯一写者负责总账、路线图及 API 地图最小准入，T05 在独立工作树 `.codex-platform-worktrees/process-v2/t05-gs03-callback-boundaries-20261001`、同名分支单写新测试 `test/gs03-referral-callback-boundaries-api.test.js`。
- 目标与选择：补齐 v1 现状的三个未定边界：同一已签 body 换会诊 URL 的跨资源提交、不同当前可访问主体复用同一 `contractId + idempotencyKey` 的回执、授权撤销后的首次提交与旧键重放。复用隔离合成真实 HTTP 和既有角色/签名夹具，新建独立专项文件以隔离 TEST-024 的已交付基线；不扩写旧文件。按当前实现分别断言状态码、现行响应中的回执/事件字段及资源绑定、会诊/报告档案/消息/网关事件与拒绝审计的实际变化，不能预设拟议 v2 应有的 403/409 或零审计写。
- 非目标、风险与回滚：不修改运行时、API、授权、签名、幂等、数据库、schema、CI、worker、ADR 或生产接线；不接真实供应方、凭据或患者数据。body-only HMAC、跨主体全局键、旧无 digest 回执与 200 项窗口仍是风险，Proposed `ADR-GS03-CALLBACK-001` 不授权修复。测试如发现脆弱现状，保留失败/差异证据并交后续高风险决策，不在本切片改语义；回滚只撤销单一新测试与本轮治理登记，旧业务/审计事实不动。GS-03 未建设、生产六域 NO-GO。
- 验收与交接：先登记 TASK/需求/风险/写范围/地图 gap 并通过生命周期及所有权窄门禁再放行 T05；新测试路径实际存在后再注册机器 testId 和受控窄测证据。T05 独立审查与专项零失败零跳过、T00 组合冻结及适用串行门禁均以各自精确 SHA 证明；PR #327 的绿灯不得替代本切片验证。本轮不推送、合并或部署。
- 阶段结果：T05 提交 `9d5b013e` 经 T00 cherry-pick 为 `dfdfe9da4bc4b504f36a0b3baf7814800d3ba4be`，新测试 blob `4a4d6562e3c60f32aedf732a165b03fb877975d3`；独审无 P0–P2。受控 `narrow-test-2.log` 记录一个顶层测试 1pass/0fail/0skip、6.76 秒，覆盖三合同 27 次 callback 请求及一次真实授权撤销；只证明隔离合成 v1 现状。TEST-025 暂为“验证中／已实现”，T00 组合冻结及串行门禁未完成，旧 TEST-024/GOV-026、GS-03 和六域生产状态不晋升。

## TEST-024 GS-03 v1回调现状测试 PLAN（2026-09-30）

- 用户批准下一测试切片，基线 `origin/main@92179d2f`，T00 当前候选 `3b2c77a7`；T05 独立工作树 `.codex-platform-worktrees/process-v2/t05-gs03-callback-v1-20260930` 与分支 `process/t05-gs03-callback-v1-20260930` 已确认。独立中风险 `TEST-024` 登记后 WIP 4/5；T00 控制塔单写总账、路线图与必要地图，T05 单写新增 `test/gs03-referral-callback-v1-api.test.js`，双方不覆盖彼此文件。GOV-026 仍是设计任务，本轮用户测试授权独立登记，不借 Proposed ADR 作实现准入。
- 目标与范围：隔离合成真实 HTTP，刻画 feedback、schedule、report 三类既有 v1 回调的当前允许/拒绝角色、body HMAC 正误签、`contractId + idempotencyKey` 同键精确及异意图重放、首次/重放/失败的会诊、居民档案、通知、网关事件及审计等实际持久副作用；测试要如实固定现状，不把 body-only 签名、异意图 200 或 200 项事件窗口描述为安全目标。复用既有夹具，新增文件自动进入 unit 发现，无需改 CI/测试发现配置。
- 非目标与风险：不改运行时、API、权限、数据库、schema、合同版本、Proposed ADR、worker或部署；不造真实供应方、现场回执/凭据/患者数据。v1 测试仅为后续合同决策基线，五项未决及历史无 digest 回执不倒算、不自动接受；GS-03 仍未建设，生产六域 NO-GO。角色样本遵循现行来源/接诊机构、区县和主管部门分支，不把拟议 v2 收窄规则冒充现状。
- 依赖、验收与退出：T05 测试文件存在后 T00 才补机器 tests 注册与 TEST-024 testId，核对真实 HTTP 专项零失败零跳过及持久副作用；独立审查、精确冻结与适用串行门禁由主控执行。测试引发预期差异时保留失败证据，不改生产合同来“修绿”。回滚仅撤销新增测试及本轮登记，不改旧回执、业务事实或运行时。本轮不推送、合并或部署。
- 阶段结果：T05 独立提交 `1ae060cff8dd06d3c3f3d1e671c8dccf560e9eea` 经 T00 cherry-pick 为 `d50a8dc79aa7730ad337b3ac0a5696d28841e7be`，新增测试 blob `8d2af741c00d9f3670b099d00c7beba6488699f1`。T05 独审无 P0–P2，`narrow-test-review-fix.log` 为 1 个顶层真实 HTTP 测试通过、0 失败、0 跳过，耗时 13.3 秒；记录位于 `.codex-platform-evidence/gs03-callback-v1-20260930/`。TEST-024 仅进入“验证中／已实现”，T00 组合冻结及串行门禁仍待完成；不将 v1 现状测试误称为 GS-03 完成、v2 安全证明或生产证据。

## GOV-026 GS-03 回调合同设计 PLAN（2026-09-30）

- 用户批准“进行下一步”仅指设计与准入评审；基线 `origin/main@92179d2f`，分支 `process/t00-gs03-callback-design-20260930` 起始干净。T00 登记中风险 GOV-026，WIP 由 2/5 至 3/5；本轮形成 Proposed `ADR-GS03-CALLBACK-001`，不能据此实施高风险运行时或生产接线。
- 目标和范围：核对现有三条 v1 回调、T05业务Owner、T08外部来源/签名合同、跨域数据Owner与历史回执，提出最小v2及替代方案、五项未决、验收矩阵、迁移和回滚条件。T00单写总账、路线图、文档分类清单及必要六图；独立ADR作者单写 `docs/adr/2026-09-30-referral-callback-contract.md` 与 `docs/adr/README.md`，只读审查者不写。双方不覆盖彼此文件。
- 非目标与风险：不改source、test、权限、数据库、API、CI、worker或部署，不存凭据/患者数据/原始报文；v1旧无digest回执不倒算、不自动接受。T08验真、T05业务命令与T00跨域治理的实施分工仅为建议；任何新版可信身份、耐久receipt、版本迁移和历史兼容实施须后续单独Accepted ADR与高风险任务准入。GS-03仍“未建设”，生产六域NO-GO。
- 方案与退出：ADR选项1保持v1并刻画现状、不晋升；选项2为待审批的分阶段A（资源、授权、回执语义）和B（供应方验真）设计，A需要耐久迁移时不得推迟到B；选项3为完整独立中继/账本，须列兼容与运维代价。选项2仅是优先评审方向，不预选外部主体、存储或版本切换。回滚仅撤销本轮文档/登记，不动旧回执和业务事实。完成条件为独审、文档分类与生命周期/仓库/所有权窄门禁通过并交用户决定五项未决；本轮不推送、合并或部署。

## PR325 限定交付事实收口 PLAN（2026-09-30）

- 目标与准入：在原 GOV-024 的 T00 总账与六图单写范围内，核实 [PR #325](https://github.com/xujiann/chronic-care-platform/pull/325) 的受保护合并和精确证据后，关闭 GOV-024、GOV-025、TEST-023、OPS-051 四项限定交付并释放 WIP。基线 `origin/main@2c96ee48`，本工作树起始干净，分支 `process/t00-pr325-closure-20260930`；不新增任务或业务运行时。
- 事实：独审冻结 `4cba709e` 与合并 `2c96ee48` 共享 tree `d42e904b`；冻结候选本地19项串行门禁全过，原 `test:all` 3762pass/45环境skip/0fail，E2E平台60、居民13、PWA3通过。PR CI `36539718357` 和 main CI `36540868726` 各九项成功，真实 PostgreSQL 专项各44pass/0skip；静态 Pages `36540868719` 成功。证据见 `.codex-platform-evidence/physical-auth-hydration-20260929/VALIDATION.md`，不把静态发布或仓库验证当作生产授权。
- 范围与所有权：仅更新 `config/lifecycle-governance.json`、本路线图及六张 AS-IS 地图的最新状态段；T00 唯一写者，T05/T06 原实现与测试文件保持主线 blob 不变。GOV-025/TEST-023 的先前阻塞只对旧候选有效，新同树组合已验证并集成；OPS-051 任务关闭但能力仅“已实现”，因本次只修页面竞态，未补共享 auth 的既有 file 预览异常、现场运行验收或生产准入，因此继续列模块 gap。本次元数据收口自身仍待独审、冻结及适用窄门禁，绝不复用 PR #325 绿灯声明新 SHA 已通过旧全量测试。
- 保留边界与回滚：`92c3939e` 第17项 E2E 59pass/1fail 的截图、trace 与日志继续作为原始失败记录，不倒填通过；GS-03 仅 T05 本地 HTTP 子场景，T08 外部回调与现场联调未完成，整体仍“未建设”；生产六域继续 NO-GO。撤销本次八文件元数据增量即可回滚，不改业务事实、历史证据、权限、schema、依赖或部署。收口完成条件为独审及 `governance:lifecycle`、`repository:governance:verify`、`process:verify` 等适用门禁通过；不推送、合并或部署。

## OPS-051 physical examination auth hydration repair 2026-09-29

- 冻结候选 `92c3939e` 的本地串行门禁 1–16 通过，第 17 项 `test:e2e` 失败：平台套件 59 通过、1 失败，体检页面在已确认 commission 身份后未生成联合核验控件；居民和 PWA 套件未执行。原截图、context、trace 与失败摘要保留于 `.codex-platform-evidence/gs03-acceptance-20260929/`。该候选未重试、推送或合并，不能称为完整通过；独立严格 preflight 仍按预期 NO-GO。
- GOV-025、TEST-023 因旧组合验收失败改为“已阻塞”，能力各保持“已实现”，窄测通过和原失败证据均保留；GOV-024 继续负责总账与协调，不伪关闭。独立 T06 中风险 OPS-051 已获用户批准并登记，WIP 4/5，基线仍为 `92c3939e`。
- T06 单写 `physical-examination.js` 与 `test/e2e/physical-examination-trusted-rendering.spec.js`，复用 `.codex-platform-worktrees/process-v2/t06-physical-signoff-controls-20260910` 工作树的新分支 `process/t06-physical-exam-auth-hydration-20260929`。仅修复页面等待既有身份授权初始化的时序，未就绪时失败关闭；新增延迟身份正负 E2E 并保留既有可信渲染和角色合同。不改共享 auth、权限模型、API、schema、worker 或部署。
- T06 已完成限定实现；延迟身份定向 E2E `1/1`（9.9s）与既有体检可信渲染文件全量 `1/1`（32.3s）本地通过，RED、修正和 GREEN 日志均保留在 `.codex-platform-evidence/physical-auth-hydration-20260929/`，旧页步骤计数不减。OPS-051 现为“验证中／已实现”；这只是窄测，不代表独审、冻结组合、完整门禁或远端 CI 成功。后续仍需从新候选精确 SHA 重新运行适用门禁；GS-03 只是 T05 局部子场景，十条黄金场景与生产六域均不晋升。回滚为撤销 OPS-051 两文件增量，保留旧失败与业务事实。
- GOV-024 负责在 T06 修复后对“原 GOV-025/TEST-023 限定实现 + OPS-051”做新候选的组合独审与完整门禁；只验证届时精确候选 SHA，不将新候选通过倒填为旧 `92c3939e` 通过。GOV-025/TEST-023 自身写入与验收继续暂停，直到组合事实重新核对且 WIP/写范围获主控确认；沿用 GOV-012 的失败保留原则，不因暂时腾位而虚构完成。

## GS03 acceptance slice 2026-09-29

- 基线 main@4ab4e439：PR324保护合并、与冻结1a9efcb4共享tree 11cd4602；18项本地串行门禁、PR/main九项CI、真实PG各44项零跳过及静态Pages通过。SEC-017/OPS-050/SEC-018仅关闭限定交付，现场和相邻遗留风险仍保留。
- 用户继续开发；独立准入复核认可以下三项中风险既有合同测试/治理修复，由T00批准，不需新ADR。先登记、再实施；两开发者与只读独审协作，WIP保持5/5。
- GOV-024由协调者独占任务账本、ROADMAP和六图，回写PR324证据并登记本轮。GOV-025由开发B独占scripts/lifecycle-governance.js和test/lifecycle-governance.test.js：拒绝黄金场景悬空测试/证据引用、证据测试不相关和六域NO-GO下准生产晋升；复用既有字段与门禁，不引入新状态/工具/schema。
- TEST-023由开发A在独立T05工作树独占test/gs03-referral-collaboration-api.test.js；复用真实HTTP夹具，以合成会诊覆盖跨机构报告命令拒绝、授权撤销后暂停/拒绝、重新授权恢复、报告归档和幂等重放。既有授权与状态机不改。GS-03是T05/T08跨机构业务协同，本切片只是T05本地命令子场景，不覆盖T08外部回调或现场联调，整体保持未建设，不提前晋升。
- 无业务运行时、角色、共享权限、数据库、worker、依赖、CI拓扑或生产激活变更。若测试发现需改这些边界，先停在失败证据并单独准入。不编辑真实数据，仅自有隔离夹具。
- 窄测、所有权校验、独立审查后冻结；串行执行适用必需门禁与完整CI。回滚为撤销本轮测试/治理增量，保留历史证据和业务数据。生产六域NO-GO不变。
- 实施结果：GOV-025新增三组回归先红后绿，治理21项通过；TEST-023真实HTTP专项1项通过、零跳过，源机构/接诊机构/居民/外机构四种真实账号与最终关联状态受测。T05提交fb17222b经T00 cherry-pick为8813fb43；仅局部证据挂接GS-03，状态仍未建设。待本轮组合独审、冻结和CI，不复用PR324绿灯代替本轮验证。

## Release gap hardening 2026-09-29

- 用户要求按上线标准检查并多线程完成缺口开发。首发闭集为8应用/32 API/38数据引用/7 worker；范围内API及owner复核无仓库缺口，21数据引用仍禁生产写。黄金场景跨域证据、真实迁移/容量/灾备、供应商及签署仍需后续完成，生产六域NO-GO。
- 基线 main@a27f0832（PR323已保护合并，冻结树一致；PR与main CI各九项及真实PG各44项零跳过，静态Pages成功）。TEST-022关闭限定测试交付；本轮三项登记后WIP5/5。
- SEC-017：协调者T00独占发布证据校验脚本/专项测试和本轮治理文件，拒绝空/非字符串/重复签署及无效数值，不改外部签名信任或审批角色。
- OPS-050：开发B独占storage-admin脚本/测试。合成WAL库已复现源1行而备份0行且验签成功；保留同步API，使用SQLite一致快照，备份校验真实SQLite，恢复遇旧旁文件拒绝并保留原数据。测试仅本轮自有临时目录，禁止实际生产恢复；JSON兼容不建立跨文件同一时点承诺。
- SEC-018：开发A在独立T05工作树单写care-coordination路由和referral-release-data-scope专项。复用当前canAccess范围及公共投影，先复现联调样本跨机构读取和ack私有回执泄漏，再补正常/拒绝/空态回归；相邻读取一并检查。不得新增角色或重定义数据Owner；跨域组合交T00。
- 独立审查者只读复核三项及组合。方案均为修正现有合同，不新增服务、依赖、DDL或迁移；如发现需要变更权限模型/恢复协议则集中评审。rollback为回退独立代码提交，保留所有源事实与既有备份，不自动删除旁文件。先窄测与所有权检查，独审通过后冻结，重型门禁串行，再保护PR/CI集成；现场证据不由仓库结果替代。
- 实施回归先红后绿：证据专项9项、会诊真实handler隔离专项2项；会诊矩阵使用模拟授权/helper，完整装配由既有API与全量门禁另行验证，不冒充真实居民/医生授权现场验收。OPS-050扩展仅release-registry真实SQLite夹具；坏库恢复在替换前保全原始隔离物，validBackup:false，隔离失败原数据不变。正常路径安全副本保持旧语义，不等于通过发布验证的有效备份。独审提出的损坏库/损坏JSON恢复回归纳入本轮兼容修复。

## TEST-022 checkpoint commit recovery regression（2026-09-29）

- 目标：补齐 ADR-OPS-049 已批准故障合同的真实 PostgreSQL 组合证据：checkpoint COMMIT 已完成后抛错时报告提交未知，重建连接后精确读取进度并推进下一批。现有合成测试覆盖此窗口，实库专项尚缺；本轮只补回归测试，不修改运行时合同。
- 基线 origin/main@ef8abae5，工作区干净，无开放 PR，最新主线 CI 成功。用户继续开发授权及原 ADR 范围内由 T00 批准中风险 TEST-022，独立准入复核认可；WIP 3/5。
- 单写范围：开发 A 独占 test/postgres-primary-checkpoint-live.test.js；开发 B 只读核对隔离夹具、故障注入及恢复断言；协调者独占 ROADMAP.md 与 config/lifecycle-governance.json；独立审查者只读。复用当前空闲 T00 工作树，新分支 process/t00-relay-commit-regression-20260929。
- 方案：复用现有真实 PG fixture 与专用 runner，限定 checkpoint 连接在执行 COMMIT 后抛错，并在 finally 恢复测试注入。断言未知报告、实存第一批游标、全新连接推进第二批、最终 idle、目标第一批未改写及源事实不变。避免新增运行时注入端口或新依赖。
- 风险与回滚：测试全局 prototype 注入必须限定连接和有效窗口、无并行重型任务；仅合成隔离库，沿用 fixture 自有随机库清理。撤销测试与登记增量即可回滚，无 schema、HTTP、worker、生产监控、多实例或部署变更。
- 验证：用例已实现，合成窄测11通过；本地live文件加载5跳过，无实库证据。治理及入口/文档窄测通过，下一步独审、冻结后串行必需门禁；真实 PG 专项须显式零跳过才形成实库证据。生产六域 NO-GO，OPS-049 能力层级不晋升。

## 隔离 relay 观测 PLAN（2026-09-27，已批准）

- 2026-09-28 集成收口：限定切片由 [PR #321](https://github.com/xujiann/chronic-care-platform/pull/321) 保护 squash 合并为 `7d5b2c517dc7ad66e4861667b9e0c7167a7a27a4`，与独立审查冻结 `1ff0ddef0c26ec67dfd47e2eea96ada0137f42e1` 共享 tree `9d2712fedd3a28b84a5121ac275c485f2cfe9b79`。独审无P0–P2，本地18项冻结串行门禁通过：全量3748pass/44环境skip/0fail，server及10组边界覆盖通过；PR CI36364784446/main CI36370896197各9项成功，真实PG专项各43pass/0skip；Pages36370896211成功且仅静态发布。GOV-023关闭并已集成，OPS-049关闭限定代码交付但能力仅已实现，WIP 2/5；监控投递、告警、SLO、多实例、TLS、容量灾备和现场证据仍缺，生产六域NO-GO。本收口自身仍需独审、冻结与门禁，不复用PR #321证据代替自身验证。

- 2026-09-27 实施阶段记录：加法 `runObservedOnce()` 与既有共同合同 profile 已实现，固定故障阶段和目标/checkpoint提交未知语义；旧调用不附加观测。当时组合窄测22pass/0fail/4skip，4项为未启用本机真实PG，不作现场或CI证据；后续集成结果见上，运行能力未晋升。

- PR #320 已保护 squash 合并为 `0875adaef53563146b1f5c0ac1bb6440b3cdd70f`，与冻结 `bee439d5` 共享 tree `8a8c165eadf183cef4d6fc4e12f623c7363eb200`；PR CI35847628139、main CI36301868053及静态Pages36301868020成功。PG专用入口强制零跳过，但本轮未独立取得详细计数。GOV-022关闭限定交付，OPS-048保留运行和现场能力缺口。
- 用户批准GOV-023/OPS-049；新process工作树基于上述主线，T00单写，WIP4/5。复用共同观测合同，新增显式观测方法，保留runOnce兼容；阶段与目标提交未知窗口、稳定错误码和脱敏边界见Accepted ADR-OPS-049。
- 精确范围：relay模块、profile清单、既有合成/live/共同观测测试、ADR/索引、总账、六图、Markdown清单和存储合同。无HTTP、worker、生产接线、DDL、真实数据或新依赖。先窄测、独审、冻结，再串行重型门禁；未完成的新切片不复用PR #320证据，生产NO-GO。

## 隔离单批次 relay PLAN（2026-09-23，实施中）

- 用户批准限定切片；基线 `origin/main@27a0f5d1`，无开放 PR，main CI/Pages 成功。T00 单写 `GOV-022 / OPS-048`，WIP 4/5；决策见 [ADR-OPS-048](docs/adr/2026-09-23-primary-single-batch-relay.md)。
- 仅新增显式 rehearsal 端口：读取已初始化的独立 checkpoint、加载下一份品牌化 SQLite 提交凭证、调用受绑定 PostgreSQL 主存储合同，并在目标精确成功/重复后推进进度。目标提交后进度未写须可重放。合成测试及隔离真实 PG 专项覆盖；本机真实 PG 跳过不作证据。
- 非目标：业务请求、常驻/自动 worker、生产接线、真实数据、DDL、公共 API、多实例及现场放行。运行日志、指标、告警、TLS、容量和灾备仍未闭合，六域生产 NO-GO。
- 顺序：窄测与治理 → 独立审查 → 冻结提交 → 重型测试串行 → 必要 PR CI 真实 PG 零跳过。失败返回修复重审；不以旧 PR #318 证据替代本轮验证。回滚停止显式调用并保留源、目标和 checkpoint 事实，不自动删除已提交数据。

## 真实 PostgreSQL checkpoint 验证 PLAN（2026-09-23）

- 集成收口：限定测试切片由 [PR #318](https://github.com/xujiann/chronic-care-platform/pull/318) 保护 squash 合并为 `d63d308a1cfdb6db3707a2f939d7b264fbe5af36`；冻结 `cf16168c7e4323b89ceeeaf53027435bc0bac28c` 与合并共享 tree `f7ca39ce0144dea8e72c9f48c3343e5dc1ae5ddd`。独立审查无剩余 P0–P2，冻结本地 build/lint/typecheck、unit 485 文件、integration 66 文件、smoke 6、test:all 14 批及中央门禁串行通过；PR CI35829246941 与 main CI35830448870 各九项成功，真实 PG 专项各 41pass/0fail/0skip/0cancel；Pages35830448915 成功且仅为静态演示。GOV-021／OPS-047 关闭限定测试交付，WIP 回到 2/5；OPS-046 运行能力仍为已实现，生产六域继续 NO-GO。本事实收口自身仍需独审、冻结与门禁，不复用 PR #318 结果替代自身验证。

- 基线 `origin/main@7be0041e`；PR #317 已将上一合成 checkpoint 切片的事实收口合并，主线 CI/Pages 仍以实际结果为准。本轮用户批准独立 ADR 准入，T00 单写，GOV-021 / OPS-047，WIP 从 2/5 登记至 4/5。
- 目标：在现有隔离真实 PostgreSQL 测试库、正式驱动与已绑定 SQLite 源上验证 checkpoint 的目标凭证核对、提交后崩溃窗口、重启/精确重放和错误身份失败关闭。采用复用既有 fixture/专用 runner 的方案；详见 Accepted [ADR-OPS-047](docs/adr/2026-09-23-primary-checkpoint-live-verification.md)。
- 写范围仅为新专项测试、现有 runner/guard、ADR/索引、总账、路线图、六图、数据库合同和 Markdown 清单；不改运行时代码、生产 DDL、API、worker、relay 或生产配置。真实 PG 结果只来自 CI 显式零跳过执行，本地环境 skip 不作证据。
- 先窄测与治理校验，再独立审查、冻结提交，串行执行完整门禁；如有失败退回修复重审。回滚撤销测试与治理增量，隔离 fixture 只清理本轮成功创建且身份核实的随机库；不触碰生产事实。完成条件为 PR 真实 PG 专项零失败零跳过及受保护合并后的精确事实对账，生产继续 NO-GO。

## 独立持久 checkpoint PLAN（2026-09-23）

- 限定代码切片已由 [PR #316](https://github.com/xujiann/chronic-care-platform/pull/316) 保护 squash 合并为 `cf88124fc3cbad21322ca9fd5de007165fd5ecb2`；冻结 `de23cf513179a2cb1c97302fee8a1e1c1b8cd266`、PR 合成提交与 main 共享 tree `f80571eb845c98622300c09e1266e88fc111a61a`。独立审查无 P0–P2，本地 build/lint/typecheck、单元 484、integration 66 文件、smoke 6、原始 test:all 14 批及中央门禁均通过；PR CI35815776009 九项成功，main CI35816498287 九项及 Pages35816498305 成功。GOV-020/OPS-046 关闭限定代码交付，WIP 2/5；OPS-046 能力仍为已实现，真实 PG checkpoint 新路径、观测、多实例和现场证据未闭合。此收尾不改变运行时或生产，仍需自身审查与门禁，生产 NO-GO。

- 用户已批准限定切片；`GOV-020 / OPS-046` 已登记，基线 `origin/main@717550d9`，WIP 4/5。
- T00 单写合成环境独立 checkpoint、测试及治理；决策见 Accepted [ADR-OPS-046](docs/adr/2026-09-23-primary-durable-checkpoint.md)。
- 非目标：自动 relay/worker、业务请求、生产接线、历史补证、多实例和现场放行。先窄测，再独立审查、冻结与完整串行门禁；生产 NO-GO。

## 源目标身份绑定 PLAN（2026-09-22）

- 同轮收尾：PR #314 已保护 squash 合并为 `6b10def4b0f3a39cb7eefd21b063acb92c3a5467`，与独立审查冻结 `f2fa372999a1b5dea345ce451de45608a1466e58` 和 PR 合成提交共享 tree `53e31652c91765109c1f89ec6f98e5f5897f2f18`。PR CI35712865240 九项成功，真实 primary 39/39、零跳过；完整本地串行门禁通过（全量 3726pass/40 环境 skip）。main CI35713934328 九项及 Pages35713934423 均成功（Pages 仅静态演示）；主线真实 primary 同样 39/39、零跳过。GOV-019 / OPS-045 关闭限定代码交付，WIP 2/5；OPS-045 运行能力仍为已实现，观测/跨进程/克隆/TLS/容量灾备和现场缺口保留。本收尾仅事实同步，仍需自身独审、冻结与门禁，生产 NO-GO。

- 用户批准 GOV-019 / OPS-045，WIP 4/5；基线 origin/main@828893ac，前轮 PR #313 与 main 精确 CI 已通过。
- 范围、合同、风险、迁移/恢复及四角色单写见 Accepted [ADR-OPS-045](docs/adr/2026-09-22-primary-source-target-identity.md)。A 开发 SQLite，B 开发 PG，审查者只读，T00 协调集成。
- 仅持久身份/绑定、新增版本迁移及隔离合成测试；不补历史，不接 relay/checkpoint/请求/生产。独立审查、冻结后串行门禁，精确 CI 后按已有授权保护集成。当前未完成实现/验证，生产 NO-GO。

- 开发完成待完整验证：独立审查所提 schema 结构漂移 P2 已修复、复审无 P0–P2；组合窄测 167pass/39skip/0fail（39 项为未启用真实 PG），SQLite 补强后 76pass，治理/head 兼容 72pass。现在冻结候选后进入完整串行门禁；不以开发结果或 skip 代替真实 CI。旧 23 项 live 保留，新增身份专项 16 项。

- 首次冻结 `97ad2272` 在单元测试通过、集成测试运行中，由协调者发现目录 `name[]` 在当前 pg 驱动下返回字符串；主动中断。两处显式转换为 `text[]` 并加入实际 pg 类型解析回归，独立复审通过，组合窄测更新为 168pass/39skip/0fail。重新冻结后从头执行完整门禁，不沿用中断候选的结果。

- 第二候选 `9255eb6c` 本地完整门禁通过，但 PR #314 / CI35708941237 真实 primary 结果为 38pass/1fail/0skip：抽取共享测试助手时漏保留旧回滚用例仍使用的锁常量导入。恢复导入并增加模块加载期断言，使本地未启用 PG 也能发现此缺失；重新独审、冻结并执行完整门禁，不合并失败候选、不删除原测试。新增 16 项身份 live 在该轮已真实通过，但完整通过证据仍待新候选。

## 真实 PostgreSQL 主存储验证 PLAN（2026-09-22）

- 同轮收尾：PR #312 经独立审查、冻结本地串行门禁和 PR CI35689960332 九项成功，已保护 squash 合并为 `fbaab2a09ac170a3dfbee9114eafec86591a0d97`。冻结 `9cab86df9bf7b6123bb1012483259c89290f7ea8`、PR 合成提交及合并提交共享 tree `d497d2097abe5121ff563d6e7ad8c352460b7049`。真实 primary 专项 23pass/0fail/0skip/0cancel，清理钩子未报错（未单独做残留库盘点）。main CI35690591338 九项及 Pages35690591198 成功（Pages 仅静态演示）；main primary 同样 23/23 通过且零跳过。GOV-018/OPS-044 关闭限定测试交付、WIP 2/5；不晋升运行时或生产。本收尾仅总账、六图、路线图和合同事实同步，沿原单写范围独立复核、冻结并串行门禁，保护集成；不以 PR #312 的 CI 替代收尾提交证据。

- 批准与基线：用户批准隔离合成 PostgreSQL primary 验证；origin/main@3474f43c，PR #311 已合并，精确 main CI35572286391 九项与 Pages35572286399 成功，无开放 PR。GOV-018/OPS-044 独立准入，WIP 4/5。
- 范围：只增加真实驱动验证、测试夹具、环境拒绝负测、package 显式入口及既有 postgres-production-contract CI 作业内的串行步骤；复用现有 pg 依赖和未修改的正式 PG DDL，不变运行时/生产 schema/API/relay/checkpoint/生产激活。
- 四角色：A 单写 test/helpers/postgres-primary-live-fixture.js 与 test/postgres-primary-live-contract.test.js；B 单写 test/postgres-primary-live-concurrency.test.js；协调者独占其余精确任务写范围和 CI；审查者只读。先登记再写，审查后冻结、重型门禁串行。
- 隔离：POSTGRES_PRIMARY_LIVE_TEST=1 与专用 POSTGRES_PRIMARY_LIVE_TEST_ADMIN_URL 双条件；连接前限制 loopback、contract_runner、health_platform_contract，拒绝生产 NODE_ENV、URL query/hash/别名及未知开关值，禁止回退通用 DATABASE_URL/POSTGRES_URL。仅创建并清理本轮成功创建的随机独立数据库，不删除既有 schema/库或终止无关连接。
- 验收：真实 SQLite wrapper/loader 产生凭证后经正式 driver 写入 PG；七字段精确重放/冲突、三路纪元/微秒/bigint、集合/账本/延迟约束故障原子回滚；独立 pool/PID 与实际锁等待证明并发，同批唯一应用，有界显式重试仅允许真实序列化冲突。异载荷竞争只证明正式 driver 的底层 CAS，不伪造两条合法源链。
- CI 与证据：保留原 auth/shadow 作业及 required checks，只追加必须执行的 primary 入口；显式启用时缺配置/连接失败/全部跳过必须失败。本地 Docker daemon 不可连接，不修改其配置或安装环境；通用本地发现可明确 skip，真实结果必须来自新精确 CI。
- 交付与回滚：独立审查、冻结后按原必需门禁串行验证，精确 PR CI 后依原授权保护集成并收尾。测试或 runtime 缺陷不得以弱化断言解决；如需改变运行时合同或 schema，集中请求新增准入。撤销测试入口不影响业务，清理仅本轮自有随机库。生产 TLS、多进程服务、容量/灾备、源目标绑定和现场准入仍外置，生产 NO-GO。

## 重放合同加固 PLAN（2026-09-21）

- 同轮交付收尾：PR #310 已保护 squash 合并为 `85bfde7a50a3f2997a941ee03903c39e724284a6`，与冻结 `b3b6d8a813c73f92a42ad195fdf798d723b17c16` 共享 tree `330475f13774b45ad9bc5a4859d3360db77929db`。PR CI `35568133300`、main CI `35568982001` 各九项及静态 Pages `35568981927` 成功。GOV-017/OPS-043 关闭已验收的限定代码切片，WIP 释放为 2/5；OPS-043 保持“已实现”及未闭合能力映射，不晋升生产。本收尾只改总账、路线图和六图，无运行时变化；沿原单写范围独立复核、冻结并运行必需门禁后保护集成，不用 PR #310 的 CI 替代收尾提交验证。

- 准入：用户批准限定范围；基线 origin/main@6e5ba723，工作树 process/t00-outbox-replay-contract-20260921。PR309 冻结 e4a8d6b3 与合并 tree 一致，PR CI35559351287/main CI35560034738 各九项及 Pages35560034708 成功；GOV-016/OPS-042 关闭已交付切片，不关闭生产缺口。
- 目标与方案：按 ADR-OPS-043 加固六字段凭证、七字段精确重放与正式驱动无损时间校验；只对不存在集合兼容普通首版本 0/1，保留 expectedVersion=-1、已有 CAS 和 baseline 规则。不接 relay/checkpoint、不改 DDL/SQLite head/HTTP/worker/生产。
- 单写者：开发 A 负责主合同、主合同测试及新增 SQLite receipt→内存主合同测试；开发 B 负责正式 driver 和其测试。协调者负责 GOV-017 治理与 OPS-043 接口/schema 文档；独立审查只读。精确路径见任务总账，先收口旧任务，WIP 4/5。
- 验收：未知字段、getter、数字字符串、UUID/时间/摘要变体拒绝；七字段漂移均零写，规范 duplicate 不重复写集合或账本；真实 SQLite 生成首版本 1 证明，无手工事务 ID 冒充；首版本 0 与 baseline 兼容、后继 CAS、墓碑、SQL rollback 和亚毫秒漂移负测。
- 测试与交付：专项→独立审查→冻结→串行 build/lint/typecheck/unit/integration/smoke/test:all、中央 process/routes/architecture/iterations/文档治理→保护 PR 与精确 CI→条件 squash 合并。旧真实 PG 门禁仅证明 auth/shadow，不能声称 primary 实测。
- 冻结前验证：主合同/正式驱动/真实 SQLite 到内存目标专项 61/61；receipt/migration/样本/生产数据库 readiness/release-report 兼容组 81/81。兼容组首次 release-report 汇总失败，单独只读诊断未发现 error 检查，停写后完整重跑通过，仍以冻结后的完整门禁为准。独立审查指出 SQL 时间投影丢失 BC/AD 纪元，已增加三路纪元保留、严格 AD/四位非零年校验及负测；复审无剩余 P0–P2，允许代码冻结。治理与六图已同步，新交叉测试登记 TEST-OPS-043-RECEIPT；不把受控 SQL 替身测试算作真实 PG primary 证据。
- 回滚与风险：无数据迁移或 schema 变更，停止新增调用方并保留源/目标账本；不自动修复历史凭证，不用宽松比较绕过冲突。真实 PG primary、多实例、源目标绑定、checkpoint/relay、容量/灾备与现场准入继续外置，生产 NO-GO。

## 提交凭证第一切片 PLAN（2026-09-21）

- 准入：用户回复“按照建议执行”。先前只读样本已由 PR #308 合并为 `70521f29`，与冻结 `17df11d7` 文件树一致；独立复审、本地必需门禁和 PR CI `35555853638` 九项成功。合并后 main CI `35556532283` 九项成功，自动 Pages `35556532287` 成功。GOV-015/OPS-041 仅关闭已交付的只读切片，不关闭真实迁移或生产门禁。
- 目标：按 Accepted ADR `2026-09-21-sqlite-outbox-commit-receipt.md` 第 1 切片建立原子 receipt、受控单批次事务包装器及全部投递状态的只读装载器；从最新 `origin/main@70521f29` 独立工作树开始，现已实现、待冻结后的完整门禁及保护集成。ADR 后续 relay/checkpoint/目标绑定及主存储重放切片仍未准入。
- 决策：复用既有 outbox 的完整批次和原摘要链，不从 batch ID 推导事务标识、不补造历史凭证。实施前重验 head=17 且无 v18 预留后已追加 v18，历史 migration/checksum 不变。普通旧请求路径不自动生成 receipt。
- 四角色与单写范围：协调者独占 GOV-016 的中央总账、ROADMAP、ADR/索引、文档治理配置及六图。OPS-042 为明确编号的 T00 技术存储任务，不承载领域业务：开发 A 独占新 `src/platform/storage/sqlite-outbox-commit-receipt.js`；开发 B 独占新 receipt 测试与 `test/sqlite-migration-governance.test.js`；协调者独占 migration 注册表、`DATABASE_SCHEMA.md`、三处 object-storage head 兼容检查及对应测试、`test/storage.test.js` 全局 head 断言。独立审查者只读。完整文件闭集见总账 writeScopes，WIP 4/5；新增 receipt 测试已登记为 TEST-OPS-042-RECEIPT。
- 必要兼容：对象存储 worker/架构治理不能继续强制当前 head 等于 17；必须验证原 v17 已应用且指纹正确，并保留完整迁移校验，不能仅改成 `head >= 17`。实施复核另发现 `src/platform/operations/object-storage-command-worker.js` 的同类 readiness 检查，已加入 OPS-042 精确范围并由协调者单写；仓库 readiness 验注册表，实际 openRepository 验已应用 ledger，两者不得混同。保留 `reservedSqliteMigrationVersion=17`、原 worker 权限、原生产禁止状态。未来非法版本测试探针改用 head+1。
- 验收：真实正式迁移文件库验证空库、v17升级、重跑、指纹、部分失败；两个连接证明业务/outbox/receipt/storage event 同时提交可见；各写步骤 SQL 故障注入全部回滚。拒绝嵌套、既有批次补证及调用者事务 ID；loader 独立只读一致快照、outbox LEFT JOIN receipt、读取 pending/retry/delivered/failed；历史缺证停止，严格 UUID/安全整数/摘要/UTC毫秒时间/未知字段、完整 envelope/changes 和链后继验证，允许有链证明的序号空隙。
- 测试顺序：专项开发负测 → 独立审查 → 冻结 SHA → 串行 build、lint、typecheck、unit、integration、smoke、legacy test:all 及 process/routes/architecture/iterations/文档治理；既有远端真实 PG/E2E 门禁保留。按已授权保护流程推送、PR、精确 CI 后合并，不启用自动合并或绕过保护。
- 开发验证：receipt/migration/既有同步/只读样本专项 82/82 通过，object-storage 兼容/storage/文档专项 38/38 通过。独立审查提出的集合版本起点问题已修复并补测：首个版本只能为 1，触达已有状态但缺认证历史或历史存在而状态丢失均拒绝；不改变 PostgreSQL 目标版本合同，当前结果不构成可直接重放证明。
- 首次冻结 `59ee6ef6` 的全量 unit 因旧迁移数量常量断言失败并停止。必要兼容测试修正由协调者单写，已登记 `test/chronic-followup-dispatch-outbox.test.js`、`test/object-storage-durable.test.js`、`test/production-db-readiness.test.js`、`test/release-report.test.js`；仅把当前 head/升级数量与正式注册表精确对齐，历史 v17、领域行为及生产阻断断言保持，复审后重新冻结并重跑全部门禁。
- 非目标与回滚：不改 server.js、T09路由、旧 worker投递目标/状态、主存储replay/checkpoint、依赖或生产配置；不迁移真实数据、不启用worker/主库。停止新增调用方并保留 receipt/outbox和业务事实，不自动DROP；已升级库不得直接交旧runtime，恢复通过受控前滚修复或备份恢复。真实PG、多实例、容量、灾备、现场签署和六域NO-GO不因库级测试关闭。

## T02 数据质量问题集合 PostgreSQL 迁移样本 PLAN（2026-09-19，已准入只读首切片）

> 2026-09-20 准入与实现边界：用户批准按 T02/T09/T00 单写者范围实施。复核发现 `loadPendingPostgresSyncBatches` 未返回 outbox 序号或可验证事务 ID，而现有 PostgreSQL 主存储合同要求两者；不得由 batch ID 或测试值伪造提交凭证。本轮先由 OPS-041/T02 交付纯只读、合成数据的源/批次/目标精确核验与失败关闭负测，T00 登记任务并组合测试；T09 路由不变。真实 relay、SQLite schema/migration、worker 和本地执行授权等待独立 Accepted ADR 与专项任务，六域生产 NO-GO 不变。

- 基线与事实：`origin/main@b54c9a6c` 已集成 PR #307；GOV-013/GOV-014 的本地事实收口已作为独立提交组合进本候选，不作为迁移执行证据。首发组合把 `dataQualityIssues` 归于 T02 `platform-governance`、`internal`、`wave-first-release-platform`，目前仅 `repository-plan-ready`。`localExecutionAuthorized=false`、`productionCutoverAuthorized=false`、`productionWriteAllowed=false` 与六域 `NO-GO` 不变。
- 目标：以一个真实有写入口的集合证明“已提交 SQLite 事实 → 独立 worker/outbox → PostgreSQL 影子集合状态 → 精确核对 → 独立回滚演练”的可重复样本；只将仓库合同和受控本地演练能力推进，不把样本结果推广为 20 个集合或生产切换证据。正常、重复、版本冲突、失联/中断、部分批次失败、核对不符和恢复路径均须可测。
- 现状与单写者：真实 POST `/api/data-quality/issues/:id/actions` 位于 T09 所有的 `src/http/routes/shared.js:815`，调用 `readDatabase`/`writeDatabase` 并把覆盖项限制在 300 条；它读取 `buildDataQualityIssues` 派生视图，不能把 300 条覆盖项误当全部源数据。T02 拥有集合语义与迁移映射，T09 只拥有兼容路由，T00 独占迁移组合、生命周期登记和集成。第一实施切片不改路由或 `server.js`，不变更请求路径写入语义；若发现现有 SQLite 事务 outbox 不承载本集合完整版本/提交凭证，先停在合同与负测，另立 T09/T00 handoff，不补请求路径双写。
- 方案：优先复用现有 `health_platform.primary_collection_state`、PostgreSQL 主存储 CAS/批次幂等合同和 `outbox-shadow-then-cutover` 波次，不建第二事实源、新业务表或新依赖。T02 先提供仅接受合成数据的确定性集合提取、版本/摘要与失败关闭测试；T00 对接现有 worker、checkpoint、精确计数/摘要和切回评估。任何真实数据导入、worker 激活或环境切换均不属于此授权。
- 决策与风险：Accepted 的首发组合 ADR 只批准 metadata-only 计划，未批准执行；本样本若需改变数据权威源、事务 outbox、schema 或本地执行授权，必须先形成专门 Accepted ADR 和任务总账审批。敏感数据不进仓库；执行证据须用受控引用及 SHA-256，不能以测试伪造现场签名。不得用覆盖项的 300 条上限掩盖丢失、重复或摘要不一致。
- 拟议写范围：T00 独占 `config/lifecycle-governance.json`、`ROADMAP.md`、迁移组合/门禁配置及六图；T02 独占其领域迁移适配模块和专项测试；T09 仅在后续明确批准兼容入口改造时独占 `src/http/routes/shared.js`。每个切片先登记 requirement、依赖、风险、验收、writeScopes、回滚及测试，保持 WIP≤5；不同 owner 不共写同一文件。
- 测试与验收：先执行集合合同、现有迁移执行/PG 驱动及负向专项，核实空库、升级、重跑、失败、CAS、schema 指纹、核对与回滚；集成前依序运行 `process:verify`、routes/architecture/process/iterations、build、lint、typecheck、unit、integration、smoke、legacy `test:all` 和真实环境允许的 PG 门禁。独立审查通过后冻结 SHA，再 PR/CI；真实 PG、容量、多实例、灾备和现场签署缺一项就保持生产 `NO-GO`。
- 回滚：仓库切片可按独立提交回退适配与合同；演练环境只能停 worker、保存 checkpoint/批次账本、核对源与影子状态并依受控回滚手册切回，禁止删除源事实、outbox 或审计。未完成可验证恢复前，不晋级 `local-candidate`。
- 非目标：不推送/合并此 PLAN，不迁移真实数据，不启用生产 worker、PostgreSQL 主读/主写、请求路径双写或自动上线；对其余 19 个持久化引用不作已完成声明。
## GOV-013 / GOV-014 远端集成事实收口 PLAN（2026-09-19）

- 准入来源：用户在上一轮批准完成后推送、合并；PR #307 已于 2026-09-19 按保护规则 squash 合并。本轮“继续开发”按已提出的执行顺序先完成 T00 事实收口，唯一主线 `origin/main@b54c9a6c`，独立 `process/t00-access-ack-closeout-20260919` 工作树，工作区干净、无开放 PR。
- 目标与选择：只将已发生的独立审查、冻结本地 18 项门禁、PR CI 九项和 main CI/Pages 结果如实写回机器台账及六张当前地图。选用 GOV-013 既有中央单写范围，关闭纯治理任务 GOV-013/GOV-014；OPS-040/SEC-016 仅补集成引用并保留“验证中/已实现”与运行观测缺口。其余方案（借本次合并把运行能力标为生产已验证，或重写历史阶段记录）均与现有证据不符。
- 范围：`config/lifecycle-governance.json`、`ROADMAP.md` 及六张当前 AS-IS 地图。不得改业务源码、验证器、API 合同、schema、依赖、CI、生产状态或历史快照；本轮不推送、合并或上线，后续远端动作另按授权与门禁执行。
- 证据：冻结 `a35faf4f9e8e29f5f376dc33bf338edf60768cc5`，PR #307 的 CI `35433532188` 九项成功，合并提交 `b54c9a6cdca44381968f9e763e0317f119a5309d` 与冻结 tree `f832c3236cebc487a01a4a0433acd72544193892` 一致；main CI `35434027307`、自动 Pages `35434027259` 成功。完整本地全量 3569 通过/1 项真实 PG 环境跳过，E2E 76/76。自动 Pages 仅是静态演示发布。
- 验收：生命周期引用与 WIP/地图 gap 对账、文档当前事实一致、仓库文档治理和所有权检查通过；独立 diff 审查无 P0–P2，冻结后按元数据变更风险运行中央门禁。不得把已合并运行时旧提交的重型测试归属伪装为本次元数据提交重新执行。回滚仅撤销元数据收口，不删除居民声明或审计历史。
- 保留：生产六域 NO-GO；高风险 API 目录条目、长期留存、2000 条容量、真实 PostgreSQL、多实例、现场签署及完整运行观测仍需后续范围。`GOV-013/GOV-014` 纯治理完成不关闭 `OPS-040/SEC-016` 运行能力。

## GOV-014 访问知晓声明证据登记 PLAN（2026-09-16）

- 用户批准本轮证据登记、测试及完成后的推送/PR/条件合并（USER-APPROVED-ACK-EVIDENCE-INTEGRATION-2026-09-16）；不授权上线、生产激活或保护规则例外。主线新鲜核验为 origin/main@cb8f37e0，无开放 PR；既有功能冻结候选为 078840ba，11 个本地提交尚未集成。
- 目标：仅为 POST /api/access-reviews/:accessLogId/acknowledge 增加完整 endpoint 幂等行为合同。复用 Accepted API-IDEM-001 与 ADR-OPS-040；不改变运行时、安全模型、验证器、schema、依赖、生产策略或高风险 API 清单。方案为逐 endpoint 实证登记，拒绝仅靠源码 marker 晋级。
- GOV-013 协调者继续独占 lifecycle 与已有文档范围；新增 GOV-014 为中风险 T00 治理任务，开发 A 独占 config/api-idempotency-evidence.json，开发 B 独占 test/api-idempotency-evidence.test.js 和 test/production-api-catalog.test.js；独立审查者只读。沿用现有 T00 集成树，078840ba 保留为不可变证据点；不新增领域代码任务，在制 4/5。
- 合同精确绑定本人/当前会话重验、完整 header/body 键与载荷、原事件审计核验、精确回放/冲突、SQLite CAS 和单事务、JSON 单进程原子替换、容量拒绝及历史保留。命令拒绝不新增声明/命令审计，但既有认证层可记录拒绝审计，不写“一律零审计”。不声明专门 Cookie/CSRF、重启后 HTTP 回放、PG 或跨实例证据。
- 验收：新登记负测、实际 93 项命令/HTTP/适配专项、目录/文档/生命周期校验；独立审查后冻结，串行执行全部 18 项既有门禁。计数从机器结果核实，不提前记通过；productionReady=false、externalEvidenceRequired=true、distributedExactlyOnceClaimed=false 和全部 NO-GO 不变。
- 推送与合并：仅推送本联合切片；PR 绑定最终冻结 head，全部 required checks 成功、无未解决高风险审查、主线无未处理漂移时按保护规则合并，不用管理员绕过。合并后核对树与主线 CI；现有自动 Pages 工作流按仓库配置运行，不执行生产部署。
- 回滚：撤销本次证据登记使接口恢复 proof-required，不删除声明或审计。既有功能回滚必须保留声明历史与通用写保护。后续生产、多实例、2000 条保留迁移及接口 highRisk 元数据遗漏继续作为风险，不借本轮自动关闭。
- 历史证据：078840ba 的 18 项本地门禁已通过，含全量 3566 通过/1 个真实 PG 环境跳过和 E2E 76/76；该事实不替代本轮新提交测试或远端 CI。OPS-040/SEC-016 的生产观测缺口保留，仓库合并不等于完整运行能力验收。

## 全生命周期治理控制塔（2026-09-07）

- 2026-09-14集成结果：用户追加PR/条件合并授权后，[PR #305](https://github.com/xujiann/chronic-care-platform/pull/305)以head `d27eb1cb`、CI `34824818585`九项成功合并为`bb464563`，整树与冻结候选零差异。SEC015/TEST021及OPS037/038/039限定切片和GOV012组合登记完成仓库交付，本批在制由3/5收口为0/5；不启动新开发。四运行能力仍已实现且保留观测缺口，测试能力TEST021及治理GOV012已集成；历史失败和六域NO-GO保留。当前三文件事实收尾须独立review和自身PR/CI，不能预支自身结果，见[集成收尾PLAN](docs/lifecycle-governance.md#gov-012-pr305-集成收尾-plan-与事实)。下方仅本地/在制/阻塞表述为历史阶段记录，由本条及机器总账给出当前状态。

- 2026-09-14批准失败修复：SEC015精确日志身份比较优先，TEST021居民单用例虚拟时钟其次，均中风险精确PLAN。原三OPS因组合验收失败暂停为已阻塞/已实现；在制3/5、另有组合阻塞3项，原源码不动。GOV012仅中央writer迁移；不改安全模型或业务runtime超时，不推送/PR/合并/上线，见[修复PLAN](docs/lifecycle-governance.md#sec-015与test-021-失败修复-plan)。

- 2026-09-14 证据复查：3da30ea9仅追加中央证据，但iterations出现97通过/1失败（监控日志路径替换未拒绝）。原6e92bf5d通过不覆盖此失败；优先独立安全诊断，其次居民超时恢复测试确定性，均须新精确准入。组合与收口门禁未全通过，WIP4/5和生产NO-GO保持。

- 2026-09-14 续授：GOV-012 在独立本地候选组合 OPS-037/038/039 并收口台账，原冻结树不动，WIP4/5。候选6e92bf5d标准与legacy通过，但完整E2E退出1（根60通过、居民12通过1失败，PWA另行3通过），组合验收未通过；四任务保持验证中/已实现。失败证据及后续居民测试独立准入边界见 [组合 PLAN](docs/lifecycle-governance.md#gov-012-本地组合验证与台账收口-plan)。不推送、PR、main 合并或上线。

- 2026-09-14：用户临时授权当前协调者履行本轮T00准入登记与调度，GOV012三文件内登记OPS039/T01数字医院认证就绪启动接线，中风险、三文件分配两个互斥writer，WIP4/5；不改共享认证/权限契约，独立审查后冻结并串行验证。本地登记与OPS037/038尚未集成，禁止以本轮开发授权推送、合并或上线。

- 2026-09-13：GOV011由#303合并为 `62e56918`。GOV012登记OPS037文书与OPS038共享工作台读取代次修复，当前WIP3/5；各限定两文件、两个独立writer，旧阶段WIP为历史快照。observer A/B及高风险接口不在本批准入内。

- 最新交付：TEST-012 已由 #304 / CI 34573014899 合并为 `2582698b`，九根资源 LF 检出与原始预算/产物一致性回归完成；当前 WIP 1/5（GOV-011 中央证据收口），下方 2/5 为本批准入快照。身份运行观测与生产 NO-GO 不变。

- 2026-09-11：中央 GOV-010 已由 #301 / CI 34567441437 合并为 `a9603e45`。当前 GOV-011 登记 TEST-012 / T09 九预算资源 LF 检出治理，WIP 2/5；仅属性与两个测试文件，原始预算计量、阈值及运行时代码不变。下方 GOV-010 WIP 为上一阶段记录；身份观测、居民接口与系统黄金场景缺口不随本批晋级。

- 2026-09-11：GOV-009 已由 #296 / CI 34505513741 合并为 `f1ce053d`。GOV-010 登记人工确认的授权策略及 SEC-014 / T02 通用身份写边界前置，SEC-014 三文件已由 #302 合并为 a6181a8c，限定实施任务关闭、能力仅已实现且观测缺口保留，当前 WIP 1/5（GOV-010）；领域已停止写入，SEC-012 授权版本、中央接线及 SEC-013 居民旅程仍候选。GS 与生产状态不晋级。

- T00 已从领域实施语义收敛为任务组合、依赖、WIP、风险、证据和准入控制塔；机器事实源与操作规范见 `config/lifecycle-governance.json` 和 `docs/lifecycle-governance.md`。
- 首批建立六图状态层、完整追踪链、四级门禁、十条黄金场景及六域生产准入矩阵。GOV-002/GOV-005/GOV-006 与上一批 OPS-020～OPS-024、TEST-010/TEST-011 均已依据各自已合并 PR 和成功 CI 关闭。GOV-006 对应 PR #280、head `13327891`、CI 34324353339、main 合并提交 `7fe6882b`。
- GOV-007/GOV-008 与 OPS-025～OPS-032 均已完成仓库集成；中央 #293 最终 head `3d856f8f` / CI 34486531706 九项成功 / merge `3918a79d`。GOV-009 四领域 OPS-033～OPS-036 已经 #299/#300/#297/#298 串行集成至 main `9e651ef6`，各最终 CI 九项成功及独立评审完成；该批中央 #296 已随后合并为 f1ce053d，GOV-009 已关闭；当前在制任务见上方 GOV-010 登记。三条居民后端 POST 仍归 OPS-017，需独立 ADR/人工审查；GS-01～GS-10 尚未完成系统证据映射、保持未建设，上位运行与现场缺口不随局部修复关闭。
- 六个生产准入域全部保持 `NO-GO`；仓库检查不能制造迁移、测评、容量、灾备、供应商联调或现场签署证据。

## AI/CDSS 主线整合（2026-09-06）

原整合以 `main@7de328e0` 为基线选择迁入 #248 缺失保护；本次按用户重新批准，将 `main@f48684d9` 加法合入并保留 #249/#250 中心与 #252 审计中心。当前整合范围、验收及后续队列见 [执行计划](docs/ai-cdss-reconciliation-plan.md)；影像、体检和外部现场事项未因本增量标记完成。

> 更新：2026-09-06。队列不是实施授权；只有 Accepted ADR/明确 owner 审批的范围可进入实现。

## T01 平台审计治理首增量（2026-09-06）

- 已复用 `securityEvents`、`dataAccessLogs`、严格 `audit-chain-v2` 与 `append-only-audit-source-v2`，新增 commission-only `GET /api/security/audit-governance/center` 和左侧导航工作台；没有创建第二审计事实源、migration、Worker 或写命令。
- 中心只返回固定结果/事件/角色分类、数量、日期桶、配置布尔值和哈希摘要，禁止输出 actor、患者/居民、机构、访问目标、用途或事件正文；来源结构、链完整性或读取审计失败时接口失败关闭。
- `L-GOV-AUDIT` 已形成仓库页面/API/测试追踪。真实 SIEM/WORM、可信回执、外部单调锚、留存与销毁策略、告警恢复、灾备演练及多方现场签字仍外置；链修复、原始导出、Worker 激活和生产放行均禁用，生产继续 `NO-GO`。

## T01 平台人工智能治理首增量（2026-09-06）

- 已建立 commission-only `GET /api/runtime/ai-governance/center` 和分级左侧导航工作台，统一展示临床决策、科研模型、公共卫生研判和基层辅助四类场景的风险、责任、来源接线、控制与生产阻断。
- T01 只读取中央合同已允许平台治理访问的临床与科研治理元数据；慢病治理、公共卫生和基层辅助未完成 Owner 接线的来源只登记待办且禁止读取记录，没有创建第二模型或跨域业务事实源。
- `L-GOV-AI` 已形成仓库页面/API/测试追踪。独立验证、效果基线、漂移/偏差/公平性、不良事件、电子签名、暂停回滚和现场签字仍外置；自动决策和生产激活均禁用，生产继续 `NO-GO`。

## T06 临床决策支持安全治理首增量（2026-09-05）

- 已复用既有临床辅助规则、提醒、回执和插件合同，新增 `GET /api/quality-safety/ai-cdss/center` 及左侧导航治理工作台；没有创建第二患者、模型、建议或回执事实源。
- 主管部门只获得跨机构治理元数据，机构账号按可信机构/医生范围获得最小临床建议；规则/模型卡统一声明适用边界、人工复核、证据、治理缺口和禁止自动执行事项。
- `J-CLIN-CDSS` 已形成仓库页面/API/测试追踪。真实临床验证、规则审批、工作站联调、电子签名、效果漂移、不良事件和现场验收仍外置；后续 T01 中心只聚合最小治理元数据，生产继续 `NO-GO`。

## T08 区域医疗文书闭环增量（2026-09-04）

- 已复用既有 `integrationGatewayEvents` 与 `secureAttachments`，新增按账号角色和可信机构代码裁剪的 `GET /api/integration/clinical-documents/center` 以及左侧导航工作台；没有创建第二文书、居民或附件事实源。
- 主管部门查看跨机构采集、校验、报送、异常和日志，但不获得临床摘要或 PDF 标识；医疗机构只查看本机构最小临床摘要、医生工作站提醒和完整性已验证附件，并通过既有补传与短时下载入口执行操作。
- `D-INT-DOC` 已形成仓库页面/API/测试追踪。真实机构接口、目录映射、生产签名、上级平台正式回执、对象存储和医生工作站嵌入仍需外部证据，生产保持 `NO-GO`；T06 临床决策支持安全治理首增量已于后续切片完成。

## T07 医疗付费一件事闭环增量（2026-09-04）

- 已复用既有金融网关、在线退款和日终对账账本，新增按账号角色与机构范围裁剪的 `GET /api/medical-payments/center` 以及左侧导航工作台；没有创建第二订单或支付事实源。
- 医疗机构可发起支付、申请退费和执行独立业务/财务复核，主管部门可查看跨机构运行并登记对账，医保账号只查看医保通道并执行本职责范围对账；所有写操作继续由既有接口、幂等、回调和审计合同约束。
- `E-CIT-ORDER`、`E-CIT-PAY`、`E-CIT-REFUND` 已形成仓库页面/API/测试追踪。真实支付与医保 provider、凭据网络、账单、回调、商户/机构/医保验收和生产多实例证据仍外置，生产保持 `NO-GO`。

## T03 卫生监督首个闭环增量（2026-09-01）

- 已按 R009 源文档复核范围实现“主体最小目录引用—检查任务—接单/开始—不可变检查记录—问题—机构整改—监管复核—关闭”闭环，并提供独立管理页面。
- 四类领域集合由 `public-health` 拥有；所有写命令强制显式幂等键、聚合版本、资源范围重验、单次持久化和链式安全审计。主体只引用身份组织目录代码，不复制机构名称、地址、联系人、证照、居民或患者数据。
- 本增量不包含案件、GIS、视频、社会办医、ESB、附件上传或地方规则定版；通用清单保持 `draft-reference`，运行时和页面固定 `productionReady=false`，生产继续 `NO-GO`。

## 地区需求产品化接入增量（2026-09-01）

- T00 已把松江二期 19 项原始建设需求归一化为独立的 `regional-requirement-catalog-v1` 只读机器合同，并通过既有 commission-only 产品化中心 GET 与管理页面提供白名单摘要；运行期统一待办、地区部署验收和能力包交付状态没有被混用。
- 19 项当前均为 `normalized`，不是 Owner 批准或能力实现。R009 已按原始 PDF 第 73–79 页完成视觉复核并标记 `source-verified`，其余采购文件页码待复核；平台继续 `productionReady=false`、生产 `NO-GO`。
- 后续按 Owner 独立切片推进：T03 智慧卫监协管、T07 医疗付费一件事、T08 区域医疗文书、T06 临床决策支持安全治理以及 T01 平台人工智能与审计治理首批仓库闭环已完成；其余待办仍需独立 PLAN、领域测试、接口/数据 Owner 评审和 T00 集成。

## 已建立基线

- T00–T09 主线与所有权制度。
- “T00 集成治理 + T01–T09 九个一级开发域 + T06 五个临床子域”的机器可校验开发组织。
- 六张 `main@b1e4898` AS-IS 地图和全仓体检。
- A/B/C/D 模块分级、标准接口和重构安全网。
- Schema 台账、数据库标准、核心数据定义。
- ADR 模板、台账和每日 PLAN 审批循环。

## 决策与实施队列

| 优先级 | 事项 | 状态 | 进入实现条件 |
|---:|---|---|---|
| 0 | T00 治理基线迁移 | 已合入 `main@58e05e5` | 按每日循环持续维护 |
| 0A | 9+5 开发组织 | 已接受并形成组合合同、当前说明和治理门禁；不改变运行时 / P1 | 各域按 Owner 独立计划、工作树和测试；跨域接线归 T00，独立部署仍走服务提取 ADR |
| 0B | T07 医保支付独立开发产品线 | 已接受并进入组合合同：独立 Roadmap、Backlog、工作树和领域测试；发布仍经 T00/main，运行时/部署保持共享 / P1 | 按 T07 Owner 推进产品迭代；任何独立仓库、数据库、服务或部署须另行通过服务提取评分和 ADR |
| 1 | 静态内容 allowlist 与快照隔离 | 已合入 `main@6c18221`；PR/main CI 与 Pages 验证通过 | 持续执行清单审查、负向测试与缓存版本治理 |
| 2 | 审计链失败语义 | Accepted ADR；#131 候选已实施，待最新 PR/main CI / P0 | 持续运行严格验证、全量写入拒绝和外部历史链 preflight；真实历史链迁移继续 NO-GO |
| 3 | Schema migration 与指纹 | v1–v14 冻结，v15 append-only audit source、v16 慢病随访 durable outbox 已追加并覆盖空库/v11 升级/重跑/回滚门禁 / P1 | 后续 v17+ 按冻结规则追加，生产迁移仍需备份、核对和现场证据 |
| 4 | 标准 build/lint/typecheck/unit/integration/smoke 入口 | 已合入 `main@fc42833`（PR #130）；TEST-006 已关闭 API test 的 `no-unreachable` 文件级例外，把类型边界由实际 9 个唯一文件扩大到 13 个，隔离/观测本机约 294–371 秒 API 热点，在 shadow-map/调用行为保护下消除两个前端文件的 16 个重复键和全部 lint 文件例外，完成 3 个 care skip 的 T05 owner/route 重验与恢复执行，并依次完成临时 seed/env/server、单个 HIS hospital mock、单个 SIEM alert mock、单个 financial gateway mock 与单个 object-storage gateway mock 五个共享生命周期夹具切片；TEST-002 将内部边界从 4 组扩展为 10 组，新增 worker、区域共享、转诊、科研导出及两个浏览器安全端口，并提高 API governance 基线 / P1 | 保持 test:all 与原 server.js 85/85/55 语义；API 的 43 个子测试数量/顺序摘要、单进程共享状态、断言和超时继续失败关闭；其余共享状态后续仍一次只拆一个生命周期；覆盖阈值只升不降、源码不跨组重复、负向测试必须由所属组直接执行，报告只留临时目录；浏览器端口覆盖不替代 E2E/现场验证，外部 care/HIS/SIEM/financial/storage 投递与现场验收仍 NO-GO，若改变测试拓扑再另立 ADR |
| 5 | 移除组合根循环依赖 | 已合入 `main@21d8f3c`（PR #132）；PR/main CI 与 Pages 验证通过 / P1 | ARC-002 已关闭；后续组合根瘦身归 ARC-001，不扩大本切片 |
| 6 | 生产身份/SMS、PostgreSQL shadow、连续审计投递 | 身份/SMS 与 PG shadow 已存在；PG 已增加 metadata-only 七门评估 CLI、migration/read/adapter/storage-admin 命令闭包及 sync/reconcile systemd/env 合同；连续审计已完成 v15 同事务 append-only source、最小投影、cursor/source binding 和 checkpoint v3 / P1 | 可信签名 receipt、外部单调锚、真实 provider/PG/SIEM/WORM/KMS、容量/故障切换/恢复演练和现场证据继续 NO-GO；CLI 不接 strict preflight，不启动 worker，不做 PG 主切换 |
| 6A | OTP/锁定共享状态 | 已纳入生产身份 ADR；#131 候选已完成 P1 代码增量，待最新 PR/main CI | 保持 SQLite 单主机、PostgreSQL 多实例及原子消费/限流/锁定契约；真实 PG 由 CI 和现场重跑 |
| 7 | 运行时上下文瘦身 | 候选 / P1 | 按领域子端口，逐块迁移，不重写 server |
| 7A | 临床五个可治理子域 | 治理切片完成，急救/血液/影像/体检首个查询用例已迁移；影像 share/QC 与体检专项分流 action 三个写用例已接入目标命令端口并有单元、顺序/失败保护；operations dashboard 与 command 已由 T00 移交 T02，command 32/32 路径已完成 TEST-007 行为保护 / P1 | Accepted ADR；保持协议兼容，继续按五子域逐用例迁移并禁止已迁用例及 operations 回流 T06；专项分流幂等/CAS/事务、QC 幂等/CAS/机构范围及外调—本地写入核对需独立行为变更审批，当前保持 NO-GO；operations 后续拆分或 ARC-008 治理必须保持矩阵通过并另行审批 |
| 7B | 健康驾驶舱版本化指标 | 首个 `population-service-visits.v1` 合同已建立 / P1 | 由 T03 确认来源版本与签名证据、由 T00 注入服务端 region scope；其余指标按 owner 逐项接入 |
| 7C | 生产 API 机器目录 | v3 当前 637 项与 13 项认证合同。现有 42 份幂等行为合同：40 个完整 endpoint、2 个转诊 action-slice；体检专项分流三动作已由真实 HTTP、命令与路由证据登记为一个完整 endpoint，`reviewedProofRequired` 为 0。364 个写接口中 324 个仍缺 endpoint 级证明，通用 action remainder 使总复核为 326，全部 NO-GO / P1 | 继续按高风险与数据写入优先逐 owner 补证；现有合同只证明当前单实例/SQLite 兼容路径，不关闭真实 data owner、PG 多实例、长期留存/归档与现场证据，禁止把进程锁、SQLite CAS 或测试解释为 exactly-once/生产 GO |
| 7D | 区域共享只读边界 | 两个 GET builder 已从组合根归位 `regional-sharing-read-model.v1`，shared runtime 以单一 capability 注入；行为/架构/API 特征测试锁定鉴权、范围、投影、排序、审计顺序与响应兼容 / P1 | 继续小步迁移 legacy normalize/seed/handoff evidence，最终源码 owner 移交需独立流程/ADR；`shared-05`、PostgreSQL atomic repository、数据回填、真实机构地区映射和现场验收仍未关闭 |
| 8 | JSON/SQLite state collection 治理 | DATA-003 状态完整；首发 19 个 legacy 集合已按实际调用点关闭 owner review，当前 61 existing writable、19 owner-reviewed legacy、3 system、168 review-required、1 quarantined / P1 | 继续按 DATA-008 分 owner 确认、归档或 migration 晋升；19 个已审查集合固定生产不可写，process owner 证据不得自动变成 data owner |
| 9 | 前端可信渲染与 CSP | Accepted ADR；生产 Go/No-Go 与生产安全工作台累计关闭 9 个 P0 HTML sink，管理端选择器再关闭 3 个 P0 HTML sink，平台说明页再关闭 4 个清空型 P0 HTML sink，并以恶意输入/行为回归锁定文本、审批、处置、事件委托与空态边界。Inventory v2 锁定 831 项（789 P0/42 P1）：783 个 DOM HTML、6 个动态 URL、42 个动态样式风险且禁止增加/替换 / P1 | 按高风险资产继续治理 783 个 HTML 与 42 个动态样式 sink；真实 OHIF exact-Origin 到位后迁移剩余 2 个导航；完成全角色恶意输入、真实托管头与独立安全评估后才移除兼容 `unsafe-inline` 并强制严格 CSP |
| 10 | CI/worker/部署依赖治理 | CI 风险域拆分和 Action 完整 SHA 固定已建立；required `test` 聚合现失败关闭地区矩阵、真实 PostgreSQL 合同、治理/API、浏览器 E2E 和发布就绪五个上游；12 个 worker profile 的 v1 脱敏兼容观测、9 个部署入口漂移门禁与部署包闭包已完成；在线根 60 + 居民 13 项继续隔离 Worker；OPS-019 已由 PR #275 与 CI run 34228860692 完成 v63 安装/更新/离线/缓存边界及 v62 与更早缓存清理，PWA 3 项在内的标准 E2E 共 76 项；新增入口用例验证 Pages 构建产物的 8 个入口、仓库子路径、静态登录、404 边界及 7 个管理页面的左侧导航；Go/No-Go 四方角色与治理页面恶意响应均有回归 / P2 | 不降低 required checks；持续按官方 tag 升级并核验 commit SHA；新增 worker 必须登记并复用 v1；真实 HTTPS、设备/浏览器策略、外部 Origin、现场缓存升级、采集器/告警和上线验收继续外置 |
| 11 | 居民小程序制品凭证扫描消除哈希误报 | 已完成 / P2 | JSON 仅扫描语义字符串值并精确跳过两个字段中的合法 SHA-256；非 JSON 保留文本扫描；真实演示凭证与伪造摘要负向测试已建立 |
| 12 | 对象存储结构化元数据与耐久命令轨道 | Accepted OBJ-ADR-002；T08 data owner、T00 technical owner、v1/v2 兼容策略、SQLite v17、回填冻结、异步 API、fenced worker、keyset 分页和持久 reconcile 的仓库实现均已完成，production promotion=false / P1 | 真实 provider status/abort capability、KMS/WORM/扫描、容量、备份、监控和现场验收继续 NO-GO；不得把仓库实现完成解释为 worker 已现场激活或生产晋级 |
| 13 | 严格生产预检证据信任装配 | Accepted ADR；T00 pinned-anchor/Ed25519 双角色 provider、CLI 自动装配、deployment package/env/CI 和负向矩阵已形成 / P0 | 真实 anchor/envelope、独立 signer、权限/轮换、外部 evidence 与现场执行继续由生产环境提供；provider 成功不替代完整 preflight 或最终人类授权 |
| 14 | 生产切换行动证据与受保护晋级 | Accepted ADR；definitions-only v2、14/14 共享 Ed25519 验证、strict preflight 门禁、main/manual/production/self-hosted workflow 与 digest-only receipt 已形成 / P0 | GitHub production environment reviewers、专用 runner、真实 14 份 envelope、受控路径、外部审批和实际部署/现场签收继续 NO-GO；receipt 只证明预检资格 |
| 15 | 当前工作流、Markdown 与跟踪 PDF 闭集治理 | GOV-001、DOC-001、REPO-001 仓库内缺口已关闭：开发默认 `origin/main`，固定 tag 仅作证据；308 份 Markdown 唯一分类；3 个 PDF 绑定来源与 digest / P2 | snapshot/superseded 保持只读；新增文档同步清单。两个历史 PDF 与一个现行校验 PDF 均无跟踪生成器，替换前必须先补可复现生成源，不得手工编辑 |
| 16 | 首批生产范围机器冻结 | Accepted ADR；`priority-eight-applications-v1` 冻结 8 应用、9 页面、32 API、38 数据引用、7 worker、14 外部依赖、16 应用证据与 14 切换动作；API/Owner 复核归零。新增迁移闭集把 21 个受阻引用分为 20 个唯一持久化计划与 1 个派生读模型，`collectionRepositoryPlanMissing=0` / P0 | 仓库计划完整不代表迁移完成；21 个引用仍无生产写资格，全部 API/数据晋级、真实外部证据、worker 激活、PG 主切换和现场验收继续 NO-GO |
| 17 | 招标需求治理 v2 | Accepted ADR；2 份中性样本文档、5 条候选、27 个能力 ID、受控 PDF 指纹导入、人工复核覆盖层、差距分析与产品化工作台已形成 / P0 | 原始文件、全文、浏览器上传、OCR/模型、自动改代码和生产授权均不在首批范围；复核写入口保持行为证据待补与生产 NO-GO |

## 每日任务模板

- 目标与依据；
- 范围和非目标；
- process owner / 保护路径；
- 相关地图、ADR、调用方和数据；
- 方案、代价、风险、迁移和回滚；
- 测试计划与完成条件。

输出 PLAN 后停止编码，等待方向审批。

## 2026-08-22 慢病随访 durable dispatch

- 已形成候选：SQLite v16 事务 enqueue、租约 fencing、有界退避、死信、digest-only replay、worker CLI、
  preflight/readiness、部署包与 systemd 合同。
- 下一现场阶段：绑定真实 endpoint/secret provider/activation trust files 与外部签名 decision，核验供应方幂等与签名回执，启用服务
  和告警并完成故障/恢复/死信 replay/回滚演练。
- PostgreSQL 多节点主存储需另立 ADR/migration；在外部证据完成前保持 production NO-GO。

## 2026-08-23 对象存储 ADR 前置治理

- 基于 `origin/main@0796886` 建立 Proposed ADR；不改变 schema head v16、API、runtime 或数据。
- 机器台账明确建议 T08 data owner、T00 technical owner，并把 owner/兼容策略标为两项未决人类决策。
- governance-api 执行 fail-closed 检查：ADR/台账漂移、v17 被占用、owner 被推断、行动提前或任何
  migration/runtime/API/promotion 标志误启用均失败。
- 下一步不是直接编码；先完成人类决策和 ADR Acceptance，再按每个可回滚阶段独立审批。

## 2026-08-23 生产切换行动证据 v2

- 已把 14 项配置降为 definitions-only，禁止提交 `status` 作为完成事实。
- 已建立外部 verifier 驱动的 release/artifact/time/transition/role/digest 评估与负向测试。
- 下一步把可部署 trust provider 与 v2 action evaluation 接入 strict preflight、发布 provenance 和受保护的
  手动 promotion workflow；真实 envelope、信任锚、审批和现场执行继续外置。

## 2026-08-24 PostgreSQL 受控切换评估与部署闭包

- Accepted ADR 已建立独立 `postgres:transition-readiness`；输入只接受绝对路径、普通非 symlink、最多
  1 MiB 且由必填小写 SHA-256 固定的闭集 metadata-only JSON，并复用现有七门评估。
- 部署包登记 migration package/verify、primary-read rehearsal、adapter verify、storage-admin、shadow
  sync/reconciliation service/timer/env；缺文件、变量或伪造 ready 状态均失败关闭。
- 当前完成的是进入受控演练前的仓库侧闭包；真实 PostgreSQL、容量、故障切换、原生恢复、回退、审批和
  现场签字仍未完成，所有生产标志保持 false。

## 2026-08-25 预生产现场只读控制闭包

- environment/joint-test/monitoring/rehearsal/candidate 五入口已建立命令参数闭集、descriptor 有界读取、
  anchor 漂移校验、普通 CLI 固定 NO-GO、五账号/五 key/五公钥 Ed25519 报告信封、48 小时时效、
  可达的 0/2/1 退出语义、
  完整 CLI 负向矩阵与 deployment process contract。
- 候选最多 `GO-CANDIDATE`，execution/primary/production 三类授权固定 false；不会启动 worker、切换存储、
  执行 rollback 或写数据库。
- 通用输入没有新增可信摘要；真实 96 双签回执、120、对象存储、监控/灾备、四方签字和现场执行继续
  `NO-GO`，由外部系统与现场推进。
