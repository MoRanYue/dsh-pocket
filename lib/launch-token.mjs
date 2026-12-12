// dsh web 浏览器会话启动 token 的解析（issue #77 + DSH 0.3.0 兼容）
//
// DSH >= 0.1.2-alpha.1 要求根路径带一次 `?token=` 换 cookie，否则 /api 与 WebSocket 全 401。
// 取 token 的入口换过两次：
//   - 0.2.2 及更早：connection 服务的 `authenticatedUrl(baseUrl)` 直接返回带 token 的地址。
//   - 0.3.0 起：该方法被移除，Token 改由 webserver 的 `webserver/entry-url` 事件贡献——
//     authentication-token 把 `{ label: 'dsh web', url: 带 token 的地址, open: true }`
//     push 进事件携带的 entries 数组（官方 remote-connection 也用同一入口读登录链接）。
// 两个入口都试：先问 connection，拿不到再触发一次事件收集 entries。
// 事件只在 Host 启动时自然发生一次，所以按需重放；重放只让各贡献者重新 push，没有副作用。

/**
 * 从地址里取 `token` 查询参数。
 * @param {unknown} url 完整地址或任意值；非字符串、空串、解析失败都返回空串。
 * @returns {string} token；没有时为空串。
 */
function tokenOf(url) {
  if (typeof url !== 'string' || url === '') return '';
  try {
    return new URL(url).searchParams.get('token') ?? '';
  } catch {
    return '';
  }
}

/**
 * 解析本进程的 dsh web 启动 token。
 * @param {{ authenticatedUrl?: (baseUrl: string) => string, entryUrls?: (baseUrl: string) => unknown }} host
 *   宿主能力：旧版 connection 的 `authenticatedUrl`，以及按需触发 `webserver/entry-url`
 *   并回传 entries 的 `entryUrls`。
 * @param {string} baseUrl 本机上游根地址，形如 `http://127.0.0.1:3080/`。
 * @returns {string} 启动 token；宿主不提供或不匹配时为空串。
 */
export function resolveLaunchToken(host, baseUrl) {
  const legacy = host?.authenticatedUrl;
  if (typeof legacy === 'function') {
    let legacyUrl;
    try {
      legacyUrl = legacy(baseUrl);
    } catch {
      legacyUrl = undefined;
    }
    const token = tokenOf(legacyUrl);
    if (token) return token;
  }
  let entries;
  try {
    entries = host?.entryUrls?.(baseUrl);
  } catch {
    return '';
  }
  if (!Array.isArray(entries)) return '';
  for (const entry of entries) {
    const token = tokenOf(entry?.url);
    if (token) return token;
  }
  return '';
}

/**
 * 缓存首次成功解析到的 token。token 每次 Host 启动才变，失败（空串）不缓存，
 * 让宿主热点补好了能自动恢复。
 * @param {() => string} read 解析器。
 * @returns {() => string} 带缓存的读取函数。
 */
export function cacheLaunchToken(read) {
  let cached = '';
  return () => {
    if (cached) return cached;
    const token = read();
    if (token) cached = token;
    return token;
  };
}
