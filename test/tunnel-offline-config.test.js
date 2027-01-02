// 上游 #226：隧道没开起来时也要能编辑固定域名 / Tunnel Token。
//
// 改动前整块「地址模式行 + 固定域名表单 + 访问密码」都挂在 `tunnelUrl ?` 之下：
// 隧道一关、或命名隧道因 Token 无效而启动失败，tunnelUrl 恒为 null，
// 用户就再也点不到固定域名配置——正是最需要改配置的时候。
//
// 现在外层只要求 status 已加载；二维码、防钓鱼提示两块仍然要求 tunnelUrl。
// 访问密码行在「隧道开启」或「不使用隧道（off）」模式下显示（上游 #268）。
//
// 源码与打包产物两处都要查（只改源码不重建，运行的是旧 bundle）。esbuild 把 `h(...)`
// 编译成 `createElement("div", ...)`，元素工厂的写法在两边不同，所以断言按文件分别给。
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (rel) => readFileSync(new URL(rel, import.meta.url), 'utf8');
const SOURCE = read('../client/index.jsx');
const BUNDLE = read('../client/client.js');

/** 包一层，让「工厂名 + div/null」的差异只出现在一个地方。 */
const divOpeners = [
  // 源码：h('div', null,
  { file: 'client/index.jsx', text: SOURCE, make: (guard) => new RegExp(guard + "\\s*\\n?\\s*\\?\\s*h\\('div', null,") },
  // 打包产物：status ? (0, import_react2.createElement)("div", null,
  { file: 'client/client.js', text: BUNDLE, make: (guard) => new RegExp(guard + "\\s*\\?\\s*\\(0, import_react2\\.createElement\\).?\\s*\\n?\\s*\"div\",\\s*\\n?\\s*null,") },
];

for (const { file, text, make } of divOpeners) {
  test(file + '：地址模式区块只依赖 status，不再被 tunnelUrl 挡住', () => {
    assert.match(text, make('status'), '外层要按 status 渲染，隧道关闭时也能编辑');
    assert.doesNotMatch(text, make('tunnelUrl'), '外层不能再退回 tunnelUrl 条件');
  });
}

test('二维码 / 防钓鱼提示只在隧道开启后显示，访问密码在隧道或 off 模式下显示（源码）', () => {
  assert.match(SOURCE, /tunnelUrl \? qrArea\(status\.tunnelQr, tunnelUrl,/, '二维码要等隧道地址出现');
  assert.match(SOURCE, /tunnelUrl \? h\('div', \{ style: \{ marginTop: 8, fontSize: 12, lineHeight: 1\.5/, '防钓鱼提示同样要等隧道地址');
  assert.match(SOURCE, /\(tunnelUrl \|\| offMode\) && status\.accessToken/, '访问密码行在隧道开启或 off 模式下且密码存在时显示');
});

test('二维码 / 防钓鱼提示只在隧道开启后显示，访问密码在隧道或 off 模式下显示（打包产物）', () => {
  assert.match(BUNDLE, /tunnelUrl \? qrArea\(status\.tunnelQr, tunnelUrl,/, '二维码要等隧道地址出现');
  assert.match(BUNDLE, /tunnelUrl \? \(0, import_react2\.createElement\)\("div", \{ style: \{ marginTop: 8, fontSize: 12, lineHeight: 1\.5/, '防钓鱼提示同样要等隧道地址');
  assert.match(BUNDLE, /\(tunnelUrl \|\| offMode\) && status\.accessToken/, '访问密码行在隧道开启或 off 模式下且密码存在时显示');
});

test('固定域名入口在隧道关闭时仍可达（源码）', () => {
  assert.ok(SOURCE.includes("row(t('modeLabel')"), '地址模式行仍在');
  assert.match(SOURCE, /onClick: \(namedMode \|\| offMode\) \? switchToQuick/, '隧道模式按钮仍能切到快速模式');
  assert.match(SOURCE, /POCKET_ENDPOINTS\.tunnelSetConfig/, '保存入口仍走 tunnel.setConfig');
});
