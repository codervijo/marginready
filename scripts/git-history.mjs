// Per-page last-commit dates for the sitemap's <lastmod>.
//
// Hosted builds clone shallowly, and in a shallow clone every file's "last
// commit" is the clone's tip, which would stamp every page with the deploy
// date. So a hosted build fetches the missing history first. If that fails,
// lastmod is omitted: a missing date is fine, an invented one isn't.
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { join } from 'node:path';

// Public repo, so this works without credentials when `origin` doesn't.
const PUBLIC_REMOTE = 'https://github.com/codervijo/marginready.git';

const isHostedBuild = (env) => Boolean(env.CI || env.CF_PAGES || env.WORKERS_CI);

export function createLastmod({
  cwd = process.cwd(),
  env = process.env,
  remotes = ['origin', PUBLIC_REMOTE],
  log = console.log,
} = {}) {
  const git = (args, timeout = 10_000) =>
    execFileSync('git', args, {
      cwd,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
      timeout,
      env: { ...env, GIT_TERMINAL_PROMPT: '0' }, // fail, never wait for a login
    }).trim();

  // 'true' | 'false', or undefined without git or a repository.
  const shallow = () => {
    try {
      return git(['rev-parse', '--is-shallow-repository']);
    } catch {
      return undefined;
    }
  };

  // Only hosted builds fetch; a local build never touches the developer's clone.
  if (isHostedBuild(env) && shallow() === 'true') {
    for (const remote of remotes) {
      try {
        git(['fetch', '--unshallow', '--quiet', '--no-tags', remote], 60_000);
      } catch {
        // try the next remote
      }
      if (shallow() === 'false') break;
    }
  }

  const usable = shallow() === 'false';
  log(
    usable
      ? '✓ sitemap lastmod: full git history available'
      : '↷ sitemap lastmod: omitted, full git history not available',
  );

  return (file) => {
    if (!usable || !existsSync(join(cwd, file))) return undefined;
    try {
      return git(['log', '-1', '--format=%cI', '--', file]) || undefined;
    } catch {
      return undefined;
    }
  };
}
