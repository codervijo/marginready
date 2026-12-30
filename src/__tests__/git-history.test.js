// Runs the lastmod helper against real throwaway repositories: a shallow clone
// is what Cloudflare builds from, and it once silently dropped every date.
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { createLastmod } from '../../scripts/git-history.mjs';

const OLD = '2026-01-02T03:04:05+00:00';
const NEW = '2026-02-03T04:05:06+00:00';
let root, source, url;
let n = 0;

// Drop the caller's CI markers and GIT_* variables so each case sets its own.
const cleanEnv = Object.fromEntries(
  Object.entries(process.env).filter(
    ([k]) => !['CI', 'CF_PAGES', 'WORKERS_CI'].includes(k) && !k.startsWith('GIT_'),
  ),
);
const git = (cwd, args, env = {}) =>
  execFileSync('git', args, {
    cwd,
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'pipe'],
    env: { ...cleanEnv, ...env },
  }).trim();
const commit = (file, date) => {
  writeFileSync(join(source, file), date);
  git(source, ['add', file]);
  git(
    source,
    ['-c', 'user.name=t', '-c', 'user.email=t@example.com', '-c', 'commit.gpgsign=false', 'commit', '-qm', file],
    { GIT_AUTHOR_DATE: date, GIT_COMMITTER_DATE: date },
  );
};
const shallowClone = () => {
  const dir = join(root, `clone-${n++}`);
  git(root, ['clone', '-q', '--depth', '1', url, dir]);
  return dir;
};
const isShallow = (dir) => git(dir, ['rev-parse', '--is-shallow-repository']);
const time = (iso) => new Date(iso).getTime();
const make = (cwd, env, remotes = ['origin']) =>
  createLastmod({ cwd, env: { ...cleanEnv, ...env }, remotes, log: () => {} });

beforeAll(() => {
  root = mkdtempSync(join(tmpdir(), 'lastmod-'));
  source = join(root, 'source');
  git(root, ['init', '-q', source]);
  commit('old.astro', OLD);
  commit('new.astro', NEW);
  url = pathToFileURL(source).href;
});
afterAll(() => rmSync(root, { recursive: true, force: true }));

describe('createLastmod', () => {
  it.each(['CI', 'CF_PAGES', 'WORKERS_CI'])('fetches full history in a hosted build (%s)', (name) => {
    const dir = shallowClone();
    const lastmod = make(dir, { [name]: '1' });
    expect(isShallow(dir)).toBe('false');
    expect(time(lastmod('old.astro'))).toBe(time(OLD));
    expect(time(lastmod('new.astro'))).toBe(time(NEW));
  });

  it('falls back to the next remote when origin is unusable', () => {
    const lastmod = make(shallowClone(), { CI: '1' }, ['no-such-remote', url]);
    expect(time(lastmod('old.astro'))).toBe(time(OLD));
  });

  it('omits dates when history cannot be fetched', () => {
    const lastmod = make(shallowClone(), { CI: '1' }, ['no-such-remote']);
    expect(lastmod('old.astro')).toBeUndefined();
    expect(lastmod('new.astro')).toBeUndefined();
  });

  it('leaves a local shallow clone alone and omits dates', () => {
    const dir = shallowClone();
    expect(make(dir, {})('old.astro')).toBeUndefined();
    expect(isShallow(dir)).toBe('true');
  });

  it('omits the date for a file that does not exist', () => {
    expect(make(source, {})('missing.astro')).toBeUndefined();
  });
});
