// lib/launch-token.mjs：dsh web 启动 token 的两代取法（issue #77 + DSH 0.3.0）
import { test } from 'node:test';
import assert from 'node:assert/strict';

import { cacheLaunchToken, resolveLaunchToken } from '../lib/launch-token.mjs';

const BASE = 'http://127.0.0.1:3080/';

test('resolveLaunchToken：旧宿主走 connection.authenticatedUrl', () => {
  const seen = [];
  const token = resolveLaunchToken({
    authenticatedUrl: (baseUrl) => {
      seen.push(baseUrl);
      return 'http://127.0.0.1:3080/?token=legacy-token';
    },
  }, BASE);
  assert.equal(token, 'legacy-token');
  assert.deepEqual(seen, [BASE]);
});

test('resolveLaunchToken：DSH 0.3.0 起从 webserver/entry-url 贡献的入口里取 token', () => {
  const seen = [];
  const token = resolveLaunchToken({
    entryUrls: (baseUrl) => {
      seen.push(baseUrl);
      return [
        { label: 'other', url: 'http://127.0.0.1:3080/' },
        { label: 'dsh web', url: 'http://127.0.0.1:3080/?token=entry-token', open: true },
      ];
    },
  }, BASE);
  assert.equal(token, 'entry-token');
  assert.deepEqual(seen, [BASE]);
});

test('resolveLaunchToken：旧入口拿不到 token 时继续问事件，两个入口可叠加', () => {
  const token = resolveLaunchToken({
    authenticatedUrl: () => 'http://127.0.0.1:3080/',
    entryUrls: () => [{ url: 'http://127.0.0.1:3080/?token=from-event' }],
  }, BASE);
  assert.equal(token, 'from-event');
});

test('resolveLaunchToken：宿主都不提供时返回空串', () => {
  assert.equal(resolveLaunchToken(undefined, BASE), '');
  assert.equal(resolveLaunchToken({}, BASE), '');
});

test('resolveLaunchToken：入口非法或没有 token 时返回空串，不抛错', () => {
  assert.equal(resolveLaunchToken({ entryUrls: () => null }, BASE), '');
  assert.equal(resolveLaunchToken({ entryUrls: () => [] }, BASE), '');
  assert.equal(resolveLaunchToken({ entryUrls: () => [{}] }, BASE), '');
  assert.equal(resolveLaunchToken({ entryUrls: () => [{ url: 'not a url' }] }, BASE), '');
  assert.equal(resolveLaunchToken({ entryUrls: () => [{ url: 42 }] }, BASE), '');
});

test('resolveLaunchToken：任一入口抛错都被吞掉，不让代理启动失败', () => {
  assert.equal(resolveLaunchToken({
    authenticatedUrl: () => { throw new Error('boom'); },
  }, BASE), '');
  assert.equal(resolveLaunchToken({
    entryUrls: () => { throw new Error('boom'); },
  }, BASE), '');
  assert.equal(resolveLaunchToken({
    authenticatedUrl: () => { throw new Error('boom'); },
    entryUrls: () => [{ url: 'http://127.0.0.1:3080/?token=after-throw' }],
  }, BASE), 'after-throw');
});

test('cacheLaunchToken：取到后只解析一次（每次请求都会调用）', () => {
  let calls = 0;
  const read = cacheLaunchToken(() => {
    calls += 1;
    return 'cached-token';
  });
  assert.equal(read(), 'cached-token');
  assert.equal(read(), 'cached-token');
  assert.equal(read(), 'cached-token');
  assert.equal(calls, 1);
});

test('cacheLaunchToken：空结果不缓存，宿主补齐后能恢复', () => {
  let calls = 0;
  const read = cacheLaunchToken(() => {
    calls += 1;
    return calls === 1 ? '' : 'late-token';
  });
  assert.equal(read(), '');
  assert.equal(read(), 'late-token');
  assert.equal(read(), 'late-token');
  assert.equal(calls, 2);
});
