# [3.2.0](https://github.com/MoRanYue/dsh-pocket/compare/v3.1.5...v3.2.0) (2027-01-02)


### Bug Fixes

* [#271](https://github.com/MoRanYue/dsh-pocket/issues/271) 快速隧道 429 长冷却自动恢复 + [#273](https://github.com/MoRanYue/dsh-pocket/issues/273) iOS Safari 底部安全区补偿 ([729b817](https://github.com/MoRanYue/dsh-pocket/commit/729b817ac06efafe836a2d76c1a9047543373752))
* **client:** 侧边栏手机访问面板内容水平居中 ([0a00bf1](https://github.com/MoRanYue/dsh-pocket/commit/0a00bf139da42b0dc3162bfc4f1efd9fe8dcb4a2))
* **client:** 去掉赞助区空态文案并改用上分隔线 ([787db7d](https://github.com/MoRanYue/dsh-pocket/commit/787db7dfe8625538e01f80191f223613b96fb081))
* **client:** 赞助展示区改为手机访问头部下的紧凑信息带 ([d69a331](https://github.com/MoRanYue/dsh-pocket/commit/d69a331a157b61b6ac7c49c36f1814f1b5a9235f))
* **client:** 赞助展示区改放在手机访问卡片下方而非右侧 ([8cb3fae](https://github.com/MoRanYue/dsh-pocket/commit/8cb3fae085d022451a8a7159eb8cf461ebfa2bff))
* **proxy:** 补齐 DSH 0.3 连接层在旧版 WebView 缺失的 polyfill ([#274](https://github.com/MoRanYue/dsh-pocket/issues/274)) ([d2124ad](https://github.com/MoRanYue/dsh-pocket/commit/d2124ad0717fbbfc5542bae4b5a1cad2f3e2fd7e))
* 修复并发启动代理泄漏、CLI 短 PIN 登录被拦、隧道配置部分写入等问题 ([44060e3](https://github.com/MoRanYue/dsh-pocket/commit/44060e3c8871b207b4668dbb89fe96896ca0f573))


### Features

* **client:** 侧边栏手机访问面板新增纯展示赞助区（仅留邮箱） ([9f1f5b8](https://github.com/MoRanYue/dsh-pocket/commit/9f1f5b84d9727eabc8f71865676a7469e6deea7f))
* **client:** 侧边栏新增「手机访问」独立入口，与设置页入口并存 ([1279d41](https://github.com/MoRanYue/dsh-pocket/commit/1279d41562d53ac309e88309fae1fa72ac52df2b))
* 地址模式新增「不使用隧道」，支持自建反向代理且不拉 cloudflared ([#268](https://github.com/MoRanYue/dsh-pocket/issues/268), [#270](https://github.com/MoRanYue/dsh-pocket/issues/270)) ([d794882](https://github.com/MoRanYue/dsh-pocket/commit/d79488256f4612cfa225dee17793670a9a35e258)), closes [#261](https://github.com/MoRanYue/dsh-pocket/issues/261)

## [3.1.5](https://github.com/MoRanYue/dsh-pocket/compare/v3.1.4...v3.1.5) (2026-12-29)


### Bug Fixes

* [#242](https://github.com/MoRanYue/dsh-pocket/issues/242) 安全收口 + [#240](https://github.com/MoRanYue/dsh-pocket/issues/240)/[#243](https://github.com/MoRanYue/dsh-pocket/issues/243)/[#251](https://github.com/MoRanYue/dsh-pocket/issues/251)/[#254](https://github.com/MoRanYue/dsh-pocket/issues/254)/[#255](https://github.com/MoRanYue/dsh-pocket/issues/255) 修复 ([b4fe529](https://github.com/MoRanYue/dsh-pocket/commit/b4fe529186b28cd0e0042a50435e8420847f67c2)), closes [#242-1](https://github.com/MoRanYue/dsh-pocket/issues/242-1) [#242-3](https://github.com/MoRanYue/dsh-pocket/issues/242-3) [#242-4](https://github.com/MoRanYue/dsh-pocket/issues/242-4) [#242-5](https://github.com/MoRanYue/dsh-pocket/issues/242-5) [#242-2](https://github.com/MoRanYue/dsh-pocket/issues/242-2)
* [#261](https://github.com/MoRanYue/dsh-pocket/issues/261) HTTPS 入口 cookie 加 Secure + [#265](https://github.com/MoRanYue/dsh-pocket/issues/265) 上游地址可配置 ([6f96af3](https://github.com/MoRanYue/dsh-pocket/commit/6f96af3bde9f293ffd411baf09764467d8a6d495))
* **launch-token:** 按需向宿主请求 entry-url 取启动 token，按 authority 精确算会话 cookie 名 ([#241](https://github.com/MoRanYue/dsh-pocket/issues/241)) ([173b55b](https://github.com/MoRanYue/dsh-pocket/commit/173b55bd4db62c287b4be6c8b35ddeb34329af44)), closes [#185](https://github.com/MoRanYue/dsh-pocket/issues/185)
* **mobile:** 软键盘 Enter 只换行改用上游 composer 实现 ([#244](https://github.com/MoRanYue/dsh-pocket/issues/244)) ([da8b75f](https://github.com/MoRanYue/dsh-pocket/commit/da8b75fbe58234954397e201545f72718dfe5dad))
* **proxy:** WS 心跳改纯被动，不再向透传字节流注入 Ping 帧 ([#249](https://github.com/MoRanYue/dsh-pocket/issues/249)) ([efefe13](https://github.com/MoRanYue/dsh-pocket/commit/efefe135a85a3bb2afe26d4a985c1a29a9055fbf))
* **proxy:** 上游已压缩的 HTML 先解压再注入（与 DSH 自带 gzip 共存） ([3bb13ea](https://github.com/MoRanYue/dsh-pocket/commit/3bb13eaa5e68c0b1bec04f0a745825b5a63c371a))
* **proxy:** 失效的旧 token cookie 不再阻止 ?token= 补种新 cookie ([#263](https://github.com/MoRanYue/dsh-pocket/issues/263)) ([f537b40](https://github.com/MoRanYue/dsh-pocket/commit/f537b4069effb193137ec1decde0cdf5d25ea34f))
* **proxy:** 改用 webserver/entry-url 取启动 token（DSH 0.3.0 兼容） ([b608d66](https://github.com/MoRanYue/dsh-pocket/commit/b608d666b8f094ac8ce041e235aad7cf490f562b)), closes [#77](https://github.com/MoRanYue/dsh-pocket/issues/77)
* 全面评审收尾——hop-by-hop 崩溃、隧道卸载竞态、fail-closed 补全 ([1781c97](https://github.com/MoRanYue/dsh-pocket/commit/1781c973bd20f69491cabba62073fec737c9e0cf)), closes [#254](https://github.com/MoRanYue/dsh-pocket/issues/254) [#241](https://github.com/MoRanYue/dsh-pocket/issues/241) [105/#255](https://github.com/MoRanYue/dsh-pocket/issues/255)

## [3.1.4](https://github.com/MoRanYue/dsh-pocket/compare/v3.1.3...v3.1.4) (2026-11-30)


### Bug Fixes

* **client:** 隧道未启动时仍可编辑固定域名与 Tunnel Token（上游 [#226](https://github.com/MoRanYue/dsh-pocket/issues/226)） ([dcfe836](https://github.com/MoRanYue/dsh-pocket/commit/dcfe8367bb58bf2bdc5726f97797856e57a00733))
* **mobile:** 删除抽屉底部的「导出会话日志」按钮 ([81c4e89](https://github.com/MoRanYue/dsh-pocket/commit/81c4e8994bbcd549999645a2c26b637131f6adba))

## [3.1.3](https://github.com/MoRanYue/dsh-pocket/compare/v3.1.2...v3.1.3) (2026-11-30)


### Bug Fixes

* **client:** 存过的 mobile 布局偏好不再压过窗口宽度（issue [#228](https://github.com/MoRanYue/dsh-pocket/issues/228)） ([1d5cff0](https://github.com/MoRanYue/dsh-pocket/commit/1d5cff0a6ee328d19ef83b9ab9651c717279034e)), closes [#74](https://github.com/MoRanYue/dsh-pocket/issues/74)
* **mobile:** 侧栏本体不算弹窗，点空白/Escape 仍能收回抽屉 (issue [#235](https://github.com/MoRanYue/dsh-pocket/issues/235)) ([d16139c](https://github.com/MoRanYue/dsh-pocket/commit/d16139c22aa1b0b0031384073d9b701ceed95e00))

## [3.1.2](https://github.com/MoRanYue/dsh-pocket/compare/v3.1.1...v3.1.2) (2026-11-18)


### Bug Fixes

* **proxy:** 原生 iOS 登录端点不存在时回 404，让 App 回退到访问密码 ([d88e49e](https://github.com/MoRanYue/dsh-pocket/commit/d88e49e875e540c3f953030b08cea4c116169980))

## [3.1.1](https://github.com/MoRanYue/dsh-pocket/compare/v3.1.0...v3.1.1) (2026-11-18)


### Bug Fixes

* **tunnel:** --metrics 必须放在 tunnel run 之前，命名隧道不再启动失败 ([ecf1e31](https://github.com/MoRanYue/dsh-pocket/commit/ecf1e31cdd562b43b8f00c8034bac9ffafbfadd6))

# [3.1.0](https://github.com/MoRanYue/dsh-pocket/compare/v3.0.1...v3.1.0) (2026-11-15)


### Bug Fixes

* **client:** 「添加工作区」只在明确是桌面宿主时隐藏（issue [#205](https://github.com/MoRanYue/dsh-pocket/issues/205)） ([7dfc7c7](https://github.com/MoRanYue/dsh-pocket/commit/7dfc7c7e32d2b03d853667f318dbba1a5d35e3a3))
* **client:** composer 控件行换行后不再被 28px 高度裁掉（issue [#181](https://github.com/MoRanYue/dsh-pocket/issues/181)） ([192ad6f](https://github.com/MoRanYue/dsh-pocket/commit/192ad6f64a9503835a558a8386d03c266776eb53)), closes [#170](https://github.com/MoRanYue/dsh-pocket/issues/170)
* **client:** 二维码生成失败时给出可操作提示（issue [#203](https://github.com/MoRanYue/dsh-pocket/issues/203)） ([a629671](https://github.com/MoRanYue/dsh-pocket/commit/a629671250bf9a3c4f76f73ae270b5e35180525f))
* **client:** 公网访问开启失败只在一处展示（issue [#194](https://github.com/MoRanYue/dsh-pocket/issues/194)） ([22c8d08](https://github.com/MoRanYue/dsh-pocket/commit/22c8d0818a8f1be473f086ec33f89f1fcf3d417a))
* **client:** 矮屏抽屉里的工作区不再被挤成 0 高（issue [#196](https://github.com/MoRanYue/dsh-pocket/issues/196)） ([0e1e662](https://github.com/MoRanYue/dsh-pocket/commit/0e1e66212350331b3af3cbb375b7d6846b818ae3))
* **proxy:** 握手上限随窗口过期，且只在 200 时清零（issue [#217](https://github.com/MoRanYue/dsh-pocket/issues/217)） ([3a0ff89](https://github.com/MoRanYue/dsh-pocket/commit/3a0ff899bde0bb819492e6d8ae70f0371ebe5c84))
* **proxy:** 放宽 WS 心跳容忍度，先 Ping 再计数（issue [#221](https://github.com/MoRanYue/dsh-pocket/issues/221)） ([4aea8ed](https://github.com/MoRanYue/dsh-pocket/commit/4aea8ed4e730a4462f36a4a4fe6fbf98a7944e4e))
* **proxy:** 精确识别当前会话 cookie 名（issue [#185](https://github.com/MoRanYue/dsh-pocket/issues/185)） ([2156714](https://github.com/MoRanYue/dsh-pocket/commit/215671465e512d98c89987899d4025b01e9e8d92))
* **service:** 二维码生成失败时记录错误码（issue [#211](https://github.com/MoRanYue/dsh-pocket/issues/211)） ([97af435](https://github.com/MoRanYue/dsh-pocket/commit/97af4354180b523c2017a10becb6919ccd191bfa)), closes [#203](https://github.com/MoRanYue/dsh-pocket/issues/203)


### Features

* **client:** 访问密码默认遮罩，点按切换明文（issue [#179](https://github.com/MoRanYue/dsh-pocket/issues/179)） ([a3576a4](https://github.com/MoRanYue/dsh-pocket/commit/a3576a4265d1c4d26d25ffbed0b012b9bb148031))
* **i18n:** 新增日语（ja）语言包（issue [#192](https://github.com/MoRanYue/dsh-pocket/issues/192)） ([0833cc9](https://github.com/MoRanYue/dsh-pocket/commit/0833cc94c175b1299b0c0026d5909c8fde343e3a))
* **tunnel:** 就绪度探活与自动重建（issue [#215](https://github.com/MoRanYue/dsh-pocket/issues/215)） ([69408d7](https://github.com/MoRanYue/dsh-pocket/commit/69408d701adf48fd068257cdf48819ca18fa0b38))
* 支持 settings.json blacklist 字段，按网卡名或 IP 排除自动选择的网卡 ([#182](https://github.com/MoRanYue/dsh-pocket/issues/182)) ([fd7348d](https://github.com/MoRanYue/dsh-pocket/commit/fd7348dc4c05c084211e88d3b3652378615898d7))

## [3.0.1](https://github.com/MoRanYue/dsh-pocket/compare/v3.0.0...v3.0.1) (2026-11-11)


### Bug Fixes

* **update:** 移除自更新检测、一键更新与自重启，安装/更新/重启交还插件管理器 ([ccbb1a2](https://github.com/MoRanYue/dsh-pocket/commit/ccbb1a2))

  插件不再轮询 npm registry 检查新版本，设置页也不再提供「一键更新」「重启 dsh web」按钮；同时删除内部 RPC `pocket.version` / `pocket.update` / `pocket.restart`（仅插件自身前端使用，无外部调用方）、重启标记文件与 `lib/restart.js`。

# [3.0.0](https://github.com/MoRanYue/dsh-pocket/compare/v2.12.0...v3.0.0) (2026-11-11)


### Features

* **mobile:** 手机软键盘回车改为换行，发送交给发送键 ([37aaf71](https://github.com/MoRanYue/dsh-pocket/commit/37aaf71))


### Bug Fixes

* **lan:** 陈旧会话 cookie 不再把上游 401 原样甩给用户 ([942b78e](https://github.com/MoRanYue/dsh-pocket/commit/942b78e))


### BREAKING CHANGES

* 包名改为 `dsh-pocket-fork`，安装/更新命令随之变化（`dsh plugin --profile web add dsh-pocket-fork -w`）；数据目录仍是 `$DSH_HOME/dsh-pocket`，密码与隧道 Token 不受影响。
* 移动端交还官方行为：不再重画官方抽屉/图标栏/设置页手机布局，移动端断点与官方一致（<768px）；右边栏开关移除；手机软键盘回车 = 换行。

# [2.12.0](https://github.com/shaobeichen/dsh-pocket/compare/v2.11.0...v2.12.0) (2026-10-17)


### Bug Fixes

* allow clearing custom public and lan access pins ([c6e2ce1](https://github.com/shaobeichen/dsh-pocket/commit/c6e2ce19d304f87d1b4d67ca4aeee0ce9b8b87ee)), closes [#166](https://github.com/shaobeichen/dsh-pocket/issues/166)
* **client:** release the stats band for real when pocketStats is opte… ([8e60d4e](https://github.com/shaobeichen/dsh-pocket/commit/8e60d4ef40b4c7ada8904809f01450e278c40bbe)), closes [#172](https://github.com/shaobeichen/dsh-pocket/issues/172) [#172](https://github.com/shaobeichen/dsh-pocket/issues/172) [#165](https://github.com/shaobeichen/dsh-pocket/issues/165) [#172](https://github.com/shaobeichen/dsh-pocket/issues/172) [#175](https://github.com/shaobeichen/dsh-pocket/issues/175)
* **client:** 设置页开关圆钮硬编码 #fff，深色主题下白钮贴白轨看不出状态 ([f24c6de](https://github.com/shaobeichen/dsh-pocket/commit/f24c6de9ac3c6f88b8f50284819b95ad65a55405)), closes [#4f6ef7](https://github.com/shaobeichen/dsh-pocket/issues/4f6ef7) [#d1d5db](https://github.com/shaobeichen/dsh-pocket/issues/d1d5db) [21/#20](https://github.com/shaobeichen/dsh-pocket/issues/20) [#e6e8eb](https://github.com/shaobeichen/dsh-pocket/issues/e6e8eb) [#3a3f46](https://github.com/shaobeichen/dsh-pocket/issues/3a3f46) [#0f1115](https://github.com/shaobeichen/dsh-pocket/issues/0f1115) [#8b9198](https://github.com/shaobeichen/dsh-pocket/issues/8b9198) [#fff](https://github.com/shaobeichen/dsh-pocket/issues/fff) [#fff](https://github.com/shaobeichen/dsh-pocket/issues/fff) [#178](https://github.com/shaobeichen/dsh-pocket/issues/178)
* **desktop:** 用 Electron 运行时特征判定 isDesktop ([#177](https://github.com/shaobeichen/dsh-pocket/issues/177)) ([41245a9](https://github.com/shaobeichen/dsh-pocket/commit/41245a9fc6e4dd89d37ea974e2a99841d78d0826))
* **lan:** 排除 Windows 移动热点/ICS 虚拟网卡 (selectLanIPv4 [#176](https://github.com/shaobeichen/dsh-pocket/issues/176)) ([a80c5d3](https://github.com/shaobeichen/dsh-pocket/commit/a80c5d3cf45f195bea3d5b36ab7998bc2bc042ca))
* **mobile:** 360px composer 底栏允许换行 ([#170](https://github.com/shaobeichen/dsh-pocket/issues/170)) ([db1ddaf](https://github.com/shaobeichen/dsh-pocket/commit/db1ddafb7f17a78082eb6e1a1d119ff31fcefc01))
* **mobile:** 手机工作区图标崩溃——新增 icon-compat 兼容层 ([#161](https://github.com/shaobeichen/dsh-pocket/issues/161)/[#171](https://github.com/shaobeichen/dsh-pocket/issues/171)) ([dc9d5dc](https://github.com/shaobeichen/dsh-pocket/commit/dc9d5dc9cda6af1c41f0055c0217a788350078f3)), closes [#140](https://github.com/shaobeichen/dsh-pocket/issues/140)
* **proxy:** 公网隧道继承本机代理环境变量导致 1033 通道错误 ([9f91e54](https://github.com/shaobeichen/dsh-pocket/commit/9f91e54d1e1e8679f45a7ca0e54d429f41593fa1))
* **proxy:** 远程访问也能用「设置 → 模型」（issue [#58](https://github.com/shaobeichen/dsh-pocket/issues/58)） ([48297a7](https://github.com/shaobeichen/dsh-pocket/commit/48297a75187e8114b7bc314536678a712a4944be)), closes [#100](https://github.com/shaobeichen/dsh-pocket/issues/100) [#130](https://github.com/shaobeichen/dsh-pocket/issues/130) [#150](https://github.com/shaobeichen/dsh-pocket/issues/150) [#151](https://github.com/shaobeichen/dsh-pocket/issues/151) [#169](https://github.com/shaobeichen/dsh-pocket/issues/169)


### Features

* **auth:** improve PIN autofill and password visibility ([8b9c27a](https://github.com/shaobeichen/dsh-pocket/commit/8b9c27a56395e8693dc8c3a723841ca052a09283)), closes [#168](https://github.com/shaobeichen/dsh-pocket/issues/168)

# [2.11.0](https://github.com/shaobeichen/dsh-pocket/compare/v2.10.6...v2.11.0) (2026-10-12)


### Bug Fixes

* **docs:** 在 README 中添加 Trendshift badge ([ffe894e](https://github.com/shaobeichen/dsh-pocket/commit/ffe894e842867d4ef297e80d47011c6377d583e7))
* **mobile:** avoid locale namespace clash with dsh-web-mobile and scope stats strip ([#162](https://github.com/shaobeichen/dsh-pocket/issues/162), [#165](https://github.com/shaobeichen/dsh-pocket/issues/165)) ([d917a77](https://github.com/shaobeichen/dsh-pocket/commit/d917a7760093693555d590b81fca54e29971dfb3))
* **mobile:** restore right sidebar entry ([d2e0b46](https://github.com/shaobeichen/dsh-pocket/commit/d2e0b4680b7c1e3d6ef5ef84fcae5980d935a03f)), closes [#122](https://github.com/shaobeichen/dsh-pocket/issues/122)
* **tunnel:** use the DSH home for plugin auto-restore state ([cab1e24](https://github.com/shaobeichen/dsh-pocket/commit/cab1e24cee3b7930a0158488633e0a6d2070f842)), closes [#121](https://github.com/shaobeichen/dsh-pocket/issues/121)


### Features

* **auth:** allow longer custom access PINs ([230039f](https://github.com/shaobeichen/dsh-pocket/commit/230039fdba07feee2ba28754fabd8b74b5986ad8))

## [2.10.6](https://github.com/shaobeichen/dsh-pocket/compare/v2.10.5...v2.10.6) (2026-09-10)


### Bug Fixes

* **mobile:** 替换手机端模型设置加载失败提示为引导信息，增加本地真机冒烟测试 ([5ab2ad4](https://github.com/shaobeichen/dsh-pocket/commit/5ab2ad444ba276c5df2bf87fa104c4b16b2081f9))

## [2.10.5](https://github.com/shaobeichen/dsh-pocket/compare/v2.10.4...v2.10.5) (2026-09-10)


### Bug Fixes

* **rpc:** 以方法形式调用 requestRejection 保留 this 绑定，修复 /dsh-pocket/* 全部 403（issue [#117](https://github.com/shaobeichen/dsh-pocket/issues/117)） ([282f71c](https://github.com/shaobeichen/dsh-pocket/commit/282f71c1d844b0e6123b9c976ad0401c3c4a84e7))

## [2.10.4](https://github.com/shaobeichen/dsh-pocket/compare/v2.10.3...v2.10.4) (2026-09-10)


### Bug Fixes

* **client:** prevent iOS Safari input auto-zoom on mobile ([8d5b3fa](https://github.com/shaobeichen/dsh-pocket/commit/8d5b3fa1a14385816e61f92bd83fb239f7d8e74f)), closes [#114](https://github.com/shaobeichen/dsh-pocket/issues/114)
* **mobile:** 侧边栏先开后弹出 aria-modal 弹窗时自动收起，修复卡死 ([#99](https://github.com/shaobeichen/dsh-pocket/issues/99)) ([f2e60b0](https://github.com/shaobeichen/dsh-pocket/commit/f2e60b0eb03ac1b065788e231590a56316a7cfcf))
* **proxy:** shim transport.createApiClient for dsh 0.1.1-rc.2 (issue [#96](https://github.com/shaobeichen/dsh-pocket/issues/96)) ([61cadf8](https://github.com/shaobeichen/dsh-pocket/commit/61cadf871ec817f51135277b7fb3085d9492959e))
* **proxy:** 移除与 DSH Desktop 2.0.4+ 不兼容的 LOOPBACK_ENV_PATCH，修复远程/手机访问白屏 ([#105](https://github.com/shaobeichen/dsh-pocket/issues/105)) ([a1b813d](https://github.com/shaobeichen/dsh-pocket/commit/a1b813d854da5900b55c5893f3190a272cd4a0fc)), closes [#100](https://github.com/shaobeichen/dsh-pocket/issues/100) [#58](https://github.com/shaobeichen/dsh-pocket/issues/58)
* **rpc:** 适配 dsh v0.1.5-alpha.1 的 webServer inject 收缩，堵住启动崩溃 ([#112](https://github.com/shaobeichen/dsh-pocket/issues/112)) ([2ac8efd](https://github.com/shaobeichen/dsh-pocket/commit/2ac8efdb46de19959c1fc59eeddf2f12b42cb909)), closes [#109](https://github.com/shaobeichen/dsh-pocket/issues/109) [#113](https://github.com/shaobeichen/dsh-pocket/issues/113) [#111](https://github.com/shaobeichen/dsh-pocket/issues/111)
* **security:** 收紧限速身份键与登录比较，修隧道失败态残留，移除已删功能的 README 残留 ([517eb00](https://github.com/shaobeichen/dsh-pocket/commit/517eb004ce869f5e140159dfa118ab833a37fd6c)), closes [#69](https://github.com/shaobeichen/dsh-pocket/issues/69)
* **tunnel:** 进程退出不再清除自动恢复标记，修复重启后公网隧道不自动恢复 ([#107](https://github.com/shaobeichen/dsh-pocket/issues/107)) ([db1e5c4](https://github.com/shaobeichen/dsh-pocket/commit/db1e5c418cae91ae1e56f4d6c5c05413ddea02c2)), closes [#11](https://github.com/shaobeichen/dsh-pocket/issues/11) [#106](https://github.com/shaobeichen/dsh-pocket/issues/106)

## [2.10.3](https://github.com/shaobeichen/dsh-pocket/compare/v2.10.2...v2.10.3) (2026-09-03)


### Bug Fixes

* **security:** CLI 模式默认开启访问密码，堵住 0.0.0.0 上的无认证访问（issue [#90](https://github.com/shaobeichen/dsh-pocket/issues/90) [#8](https://github.com/shaobeichen/dsh-pocket/issues/8)） ([5d3a6d0](https://github.com/shaobeichen/dsh-pocket/commit/5d3a6d03e4e1c4fe84626fd3dfd7a4fec28641cc))

## [2.10.2](https://github.com/shaobeichen/dsh-pocket/compare/v2.10.1...v2.10.2) (2026-09-03)


### Bug Fixes

* **mobile:** restore compact usable composer ([#89](https://github.com/shaobeichen/dsh-pocket/issues/89)) ([#93](https://github.com/shaobeichen/dsh-pocket/issues/93)) ([5c56d24](https://github.com/shaobeichen/dsh-pocket/commit/5c56d24c2953022c4300973627dae4d3aebcfbb2))
* **mobile:** snap composer popups to viewport sheet; scroll containers clipped them half-visible on phones ([#88](https://github.com/shaobeichen/dsh-pocket/issues/88)) ([7209de8](https://github.com/shaobeichen/dsh-pocket/commit/7209de8540cf324dd578b18f10bec6b1ff8ea3c4))
* **mobile:** 触摸切换会话等宿主完成导航后再关抽屉 ([#85](https://github.com/shaobeichen/dsh-pocket/issues/85)) ([80b9d16](https://github.com/shaobeichen/dsh-pocket/commit/80b9d16369e3e33457afe8d9c1a48dfa42dc4397)), closes [#84](https://github.com/shaobeichen/dsh-pocket/issues/84)
* **proxy:** loopback trust patch so remote browsers can load settings (issue [#58](https://github.com/shaobeichen/dsh-pocket/issues/58)) ([#87](https://github.com/shaobeichen/dsh-pocket/issues/87)) ([1d67152](https://github.com/shaobeichen/dsh-pocket/commit/1d67152a8a1808d36743162ff24abe3a061cedcd))
* **security:** 堵住 ?token=/WS 的限速旁路，PIN 改 CSPRNG，Host 头伪造按源地址收紧（issue [#90](https://github.com/shaobeichen/dsh-pocket/issues/90)） ([0bfe15a](https://github.com/shaobeichen/dsh-pocket/commit/0bfe15a56c2063e14f1eea5de2ef0cd4e1e54b0d))

## [2.10.1](https://github.com/shaobeichen/dsh-pocket/compare/v2.10.0...v2.10.1) (2026-09-03)


### Bug Fixes

* **proxy:** 打断 Safari 局域网入口的 303 无限重定向（issue [#91](https://github.com/shaobeichen/dsh-pocket/issues/91)） ([4dd4c01](https://github.com/shaobeichen/dsh-pocket/commit/4dd4c017d5ad4b11ac003058dbda1d8d6507f079))

# [2.10.0](https://github.com/shaobeichen/dsh-pocket/compare/v2.9.1...v2.10.0) (2026-08-30)


### Features

* **security:** 移除会话指纹防钓鱼机制（issue [#82](https://github.com/shaobeichen/dsh-pocket/issues/82)/[#83](https://github.com/shaobeichen/dsh-pocket/issues/83) 后续） ([8f91960](https://github.com/shaobeichen/dsh-pocket/commit/8f91960a8379ac7ec16a7c3577ff0134cb2f6204))

## [2.9.1](https://github.com/shaobeichen/dsh-pocket/compare/v2.9.0...v2.9.1) (2026-08-30)


### Bug Fixes

* **security:** 防钓鱼校验只在公网启用，局域网不再误报（issue [#83](https://github.com/shaobeichen/dsh-pocket/issues/83)） ([059163e](https://github.com/shaobeichen/dsh-pocket/commit/059163e26457a15a9f9ce1b21aea539db9ecb803))

# [2.9.0](https://github.com/shaobeichen/dsh-pocket/compare/v2.8.0...v2.9.0) (2026-08-30)


### Bug Fixes

* **auth:** Tailscale/CGNAT(100.64/10) 与手动局域网地址覆盖走局域网密码（issue [#79](https://github.com/shaobeichen/dsh-pocket/issues/79)） ([e3c2e7b](https://github.com/shaobeichen/dsh-pocket/commit/e3c2e7b97700b375bdc17a68ed3523588796ba21)), closes [#66](https://github.com/shaobeichen/dsh-pocket/issues/66)
* **tunnel:** 把 --no-autoupdate 移到全局位置，兼容 cloudflared 2026.x（issue [#78](https://github.com/shaobeichen/dsh-pocket/issues/78)） ([4abc6b9](https://github.com/shaobeichen/dsh-pocket/commit/4abc6b9f9400443bc691d52e7e13c2f7b93aee58))


### Features

* **proxy:** 上游桌面门禁 403 forbidden 对导航请求返回可操作提示页（issue [#81](https://github.com/shaobeichen/dsh-pocket/issues/81)） ([ff003b6](https://github.com/shaobeichen/dsh-pocket/commit/ff003b66a63f55eebc10b4b96f06b2b1984fdc8c))
* **security:** 公网会话指纹 + 链接 ephemeral 提示，防快速隧道子域复用跳陌生站点（issue [#82](https://github.com/shaobeichen/dsh-pocket/issues/82)） ([5bfc039](https://github.com/shaobeichen/dsh-pocket/commit/5bfc0399a1c4d6765fdc815043b6861b08ad5267))

# [2.8.0](https://github.com/shaobeichen/dsh-pocket/compare/v2.7.1...v2.8.0) (2026-08-29)


### Bug Fixes

* **mobile:** 去掉 isInsidePocket 误杀，让对话文件链接在手机上弹提示并注入复制按钮（issue [#17](https://github.com/shaobeichen/dsh-pocket/issues/17)） ([5fca020](https://github.com/shaobeichen/dsh-pocket/commit/5fca0202623df513e11b4654868210f287ea6ffd))


### Features

* **mobile:** 文件链接旁「复制」按钮经主机 RPC 读取正文（issue [#17](https://github.com/shaobeichen/dsh-pocket/issues/17) 内容复制） ([06f69fd](https://github.com/shaobeichen/dsh-pocket/commit/06f69fdef5fd1706846d433ece8bc10944549563))

## [2.7.1](https://github.com/shaobeichen/dsh-pocket/compare/v2.7.0...v2.7.1) (2026-08-29)


### Bug Fixes

* **mobile:** 移动端拦截文件链接点击改提示、隐藏添加工作区，移除冗余复制按钮（issue [#17](https://github.com/shaobeichen/dsh-pocket/issues/17)） ([96ed896](https://github.com/shaobeichen/dsh-pocket/commit/96ed896201045b009068b198e6f5f444a43cfb23))

# [2.7.0](https://github.com/shaobeichen/dsh-pocket/compare/v2.6.3...v2.7.0) (2026-08-29)


### Features

* **mobile:** 文件块支持「复制内容」按钮（issue [#17](https://github.com/shaobeichen/dsh-pocket/issues/17)），移除放大输入 ([c7351ac](https://github.com/shaobeichen/dsh-pocket/commit/c7351acefb8f78b2c26218d812d59a648cd22c7d))

## [2.6.3](https://github.com/shaobeichen/dsh-pocket/compare/v2.6.2...v2.6.3) (2026-08-29)


### Bug Fixes

* 移除临时访问 PIN 功能并修复撤销时的崩溃 ([238864c](https://github.com/shaobeichen/dsh-pocket/commit/238864c92999f73b2a42c103163180053fd10c49)), closes [#69](https://github.com/shaobeichen/dsh-pocket/issues/69)

## [2.6.2](https://github.com/shaobeichen/dsh-pocket/compare/v2.6.1...v2.6.2) (2026-08-29)


### Bug Fixes

* **client:** 补上 MobileComposerFullscreen 缺的 import（P0） ([a71319d](https://github.com/shaobeichen/dsh-pocket/commit/a71319dd66f6b3e70a8f904ce3dca236e6615dbd))

## [2.6.1](https://github.com/shaobeichen/dsh-pocket/compare/v2.6.0...v2.6.1) (2026-08-29)


### Bug Fixes

* **tunnel:** linux 改用裸二进制，不再下载上游已下架的 .tgz (issue [#45](https://github.com/shaobeichen/dsh-pocket/issues/45)) ([26bdb69](https://github.com/shaobeichen/dsh-pocket/commit/26bdb69a9dc8480c67d99bc4dba76fcdc79052e0))

# [2.6.0](https://github.com/shaobeichen/dsh-pocket/compare/v2.5.1...v2.6.0) (2026-08-29)


### Features

* **mobile:** 'expand composer' button on phone (issue [#23](https://github.com/shaobeichen/dsh-pocket/issues/23)) ([ec6f115](https://github.com/shaobeichen/dsh-pocket/commit/ec6f115655964fca882df1e99171cbb5fc59efab))

## [2.5.1](https://github.com/shaobeichen/dsh-pocket/compare/v2.5.0...v2.5.1) (2026-08-29)


### Bug Fixes

* **proxy:** support `?token=<raw pin>` and seed the auth cookie (issue [#35](https://github.com/shaobeichen/dsh-pocket/issues/35)) ([734afbd](https://github.com/shaobeichen/dsh-pocket/commit/734afbdb800ed4b2a1d4dff085cdf2ef074917db))

# [2.5.0](https://github.com/shaobeichen/dsh-pocket/compare/v2.4.0...v2.5.0) (2026-08-29)


### Bug Fixes

* **proxy:** 转发前清掉历史遗留的 dsh-desktop-* 参数 (issue [#75](https://github.com/shaobeichen/dsh-pocket/issues/75)) ([8979594](https://github.com/shaobeichen/dsh-pocket/commit/89795940e2aeb28675b79a1541862331fe3aef5f))


### Features

* **tunnel:** honor a custom cloudflared path (issue [#45](https://github.com/shaobeichen/dsh-pocket/issues/45)) ([b9c0c9f](https://github.com/shaobeichen/dsh-pocket/commit/b9c0c9f0ea37aecdcf004fccfb9e0f5bfc1fd381)), closes [#proxy](https://github.com/shaobeichen/dsh-pocket/issues/proxy)

# [2.4.0](https://github.com/shaobeichen/dsh-pocket/compare/v2.3.0...v2.4.0) (2026-08-29)


### Features

* **auth:** temporary access PINs with auto-expiry (issue [#69](https://github.com/shaobeichen/dsh-pocket/issues/69)) ([965195e](https://github.com/shaobeichen/dsh-pocket/commit/965195e21841e3cfba719e6d6bf6424036e149ad))

# [2.3.0](https://github.com/shaobeichen/dsh-pocket/compare/v2.2.0...v2.3.0) (2026-08-29)


### Features

* **proxy:** make the proxy port configurable from settings.json (issue [#70](https://github.com/shaobeichen/dsh-pocket/issues/70)) ([20bb1b5](https://github.com/shaobeichen/dsh-pocket/commit/20bb1b50eaa06a0d7070e97f516cc44d3cdc475b))

# [2.2.0](https://github.com/shaobeichen/dsh-pocket/compare/v2.1.4...v2.2.0) (2026-08-29)


### Features

* **mobile:** add layout mode switch for wide-screen phones (issue [#74](https://github.com/shaobeichen/dsh-pocket/issues/74)) ([018aef0](https://github.com/shaobeichen/dsh-pocket/commit/018aef0db644093a13d6cb1db427655138c86799))

## [2.1.4](https://github.com/shaobeichen/dsh-pocket/compare/v2.1.3...v2.1.4) (2026-08-29)


### Bug Fixes

* **mobile:** 抽屉层级压过 dsh-web-ui-all 的全屏遮罩 (issue [#67](https://github.com/shaobeichen/dsh-pocket/issues/67)) ([88605d9](https://github.com/shaobeichen/dsh-pocket/commit/88605d93a145af61e345f91b96db2850bb8f1e56))

## [2.1.3](https://github.com/shaobeichen/dsh-pocket/compare/v2.1.2...v2.1.3) (2026-08-29)


### Bug Fixes

* **mobile:** 抽屉里的工作区菜单点不动，并给 iOS 触摸加自愈 (issue [#72](https://github.com/shaobeichen/dsh-pocket/issues/72)) ([9f7c427](https://github.com/shaobeichen/dsh-pocket/commit/9f7c4279049c499f2f33b6ded45f2bd92625b476))

## [2.1.2](https://github.com/shaobeichen/dsh-pocket/compare/v2.1.1...v2.1.2) (2026-08-29)


### Bug Fixes

* **desktop:** stop injecting dsh-desktop-* markers into proxied pages ([17c2d97](https://github.com/shaobeichen/dsh-pocket/commit/17c2d97e6c2da5951a11e171efdd1e436184b04c)), closes [3/#4](https://github.com/shaobeichen/dsh-pocket/issues/4)

## [2.1.1](https://github.com/shaobeichen/dsh-pocket/compare/v2.1.0...v2.1.1) (2026-08-29)


### Bug Fixes

* **proxy:** complete the dsh web browser-session handshake (issue [#77](https://github.com/shaobeichen/dsh-pocket/issues/77)) ([ffc12dd](https://github.com/shaobeichen/dsh-pocket/commit/ffc12ddfcd2113ee4ba80424b2346efee85c0c0f))

# [2.1.0](https://github.com/shaobeichen/dsh-pocket/compare/v2.0.0...v2.1.0) (2026-08-29)


### Bug Fixes

* **ui:** center the toast and narrow it to 280px ([2bcaff0](https://github.com/shaobeichen/dsh-pocket/commit/2bcaff0a3db7847f4cc9941293026ab78b1398c4))
* **ui:** show only the current language half of backend error messages ([bd79283](https://github.com/shaobeichen/dsh-pocket/commit/bd79283d5bad1888933a9fceda886204f59d450c))


### Features

* **pocket:** factory reset entry at the bottom of the settings page ([672b31b](https://github.com/shaobeichen/dsh-pocket/commit/672b31ba04083e4223c15ef1f326fab9a6e5faf7))
* **ui:** toast feedback after factory reset ([074744d](https://github.com/shaobeichen/dsh-pocket/commit/074744d2524584e48de19fdc1b301e85cbd7623e))

# [2.0.0](https://github.com/shaobeichen/dsh-pocket/compare/v1.16.1...v2.0.0) (2026-08-29)


* feat!: redesign settings page layout into structured cards ([1b7d494](https://github.com/shaobeichen/dsh-pocket/commit/1b7d494554ed80eadd701c1e2574760ff130580c))


### BREAKING CHANGES

* the settings page DOM structure and locale keys changed
(lanAddressHint removed; wanAccess/pinLabel/modeLabel/advAddress/
wanOffHint added). Custom styles or scripts targeting the old settings
DOM/keys need updating.

## [1.16.1](https://github.com/shaobeichen/dsh-pocket/compare/v1.16.0...v1.16.1) (2026-08-29)


### Bug Fixes

* **ui:** mode selector only after public access enabled; selected-state highlight; drop lan address hint ([cf6abc0](https://github.com/shaobeichen/dsh-pocket/commit/cf6abc091ac398158e9e8213d9bddcf554b8f87a)), closes [#66](https://github.com/shaobeichen/dsh-pocket/issues/66)

# [1.16.0](https://github.com/shaobeichen/dsh-pocket/compare/v1.15.0...v1.16.0) (2026-08-29)


### Features

* **tunnel:** named tunnel mode (fixed public hostname) + fail-closed host trust boundary ([a7bf98e](https://github.com/shaobeichen/dsh-pocket/commit/a7bf98e54b25e59d03c6dc03c08bc2b4a74d84f5))

# [1.15.0](https://github.com/shaobeichen/dsh-pocket/compare/v1.14.5...v1.15.0) (2026-08-29)


### Bug Fixes

* **ci:** drop setup-node registry-url to avoid .npmrc conflict with semantic-release ([bb41482](https://github.com/shaobeichen/dsh-pocket/commit/bb41482cf499533741cd22a28b5004be253d4f4f))


### Features

* **pin:** allow 8-char alphanumeric custom PINs (letters + digits) ([527abba](https://github.com/shaobeichen/dsh-pocket/commit/527abbac7097a4b7748180ec093f6d5f48a8ce39)), closes [#33](https://github.com/shaobeichen/dsh-pocket/issues/33)
