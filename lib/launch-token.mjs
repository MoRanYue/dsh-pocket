// dsh web 启动 token 的解析（issue #77 / #239 / #241）
//
// dsh 要求根路径带一次 `?token=` 换 cookie，否则 /api 与 WebSocket 全 401。
// dsh 0.2.3-alpha.2 移除了 connection.authenticatedUrl，token 改由 webserver/entry-url
// 事件下发。只看事件有两个失效场景：插件晚加载错过那一次广播，或者订阅没带 global
// 收不到以 WebServer 为 subject 的事件。因此缓存为空时主动发起一次事件取 token
// （与官方 dsh-client-remote-connection 的 tokenLoginUrl 做法一致），并保留最近
// entries 引用以吸收宿主晚一步补写的条目。

/**
 * 创建启动 token 解析器。
 *
 * @param {object} [options]
 * @param {() => string} [options.resolveLegacyToken] 老版本 dsh 的 connection.authenticatedUrl 回退，可为空。
 * @param {(entries: object[]) => void} [options.requestEntryUrls] 按需向宿主发起 webserver/entry-url 事件，可为空。
 * @returns {{ onEntryUrl: (baseUrl: string, entries?: object[]) => void, getToken: () => string }}
 */
export function createLaunchTokenResolver({ resolveLegacyToken, requestEntryUrls } = {}) {
  let cached = '';
  let requesting = false;
  let nextAttemptAt = 0;
  // 最近一次事件的 entries 引用：宿主分发事件时各监听器往同一个数组里 push，
  // 个别监听器会晚一步补写，保留引用便于下次取 token 时把补写的条目一并吸收。
  let lastEntries = null;

  const absorb = (entries) => {
    for (const entry of entries ?? []) {
      try {
        const token = new URL(entry?.url).searchParams.get('token');
        if (token) cached = token;
      } catch {
        // 单条 entry.url 不是合法 URL 时跳过，不影响其余条目与宿主事件分发。
      }
    }
  };

  return {
    /** 缓存 entry-url 事件里的 token；多次事件以最后一次为准。 */
    onEntryUrl(_baseUrl, entries) {
      lastEntries = entries ?? null;
      absorb(lastEntries);
    },
    /** 优先返回缓存 token；缓存为空时按需向宿主请求一次，最后回退老版本 API。 */
    getToken() {
      if (lastEntries) absorb(lastEntries);
      if (!cached && !requesting && typeof requestEntryUrls === 'function' && Date.now() >= nextAttemptAt) {
        requesting = true;
        try {
          const entries = [];
          requestEntryUrls(entries);
          lastEntries = entries;
          absorb(entries);
        } catch {
          // 宿主不支持主动发起 entry-url 事件时保持缓存为空，走下面的回退路径。
        } finally {
          requesting = false;
        }
        // 取不到时 5 秒内不再重复发起，避免代理每个请求都触发一次事件。
        if (!cached) nextAttemptAt = Date.now() + 5000;
      }
      if (cached) return cached;
      try {
        const token = resolveLegacyToken?.();
        return typeof token === 'string' ? token : '';
      } catch {
        return '';
      }
    },
  };
}
