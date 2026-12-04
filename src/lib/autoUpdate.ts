declare const __APP_BUILD_ID__: string;

const RELOAD_STORAGE_KEY = 'csc155-reloaded-for';
const MIN_CHECK_INTERVAL_MS = 30_000;

export function initAutoUpdateCheck(): void {
  try {
    const url = new URL(window.location.href);
    if (url.searchParams.has('_v')) {
      url.searchParams.delete('_v');
      window.history.replaceState(null, '', url.pathname + url.search + url.hash);
    }
  } catch {
    // ignore URL parse issues
  }

  if (!import.meta.env.PROD) {
    return;
  }

  const currentBuildId =
    typeof __APP_BUILD_ID__ === 'string' ? __APP_BUILD_ID__ : '';
  if (!currentBuildId) {
    return;
  }

  let lastCheckedAt = 0;

  const checkForNewBuild = async (force = false) => {
    const now = Date.now();
    if (!force && now - lastCheckedAt < MIN_CHECK_INTERVAL_MS) {
      return;
    }
    lastCheckedAt = now;

    try {
      const bootedFromDocs = Boolean(
        (window as unknown as { __CSC_BOOTED__?: boolean }).__CSC_BOOTED__
      );
      const versionPath = bootedFromDocs ? './docs/version.json' : './version.json';
      const res = await fetch(`${versionPath}?t=${now}`, {
        cache: 'no-store',
        headers: {
          'Cache-Control': 'no-cache',
        },
      });
      if (!res.ok) return;

      const data = (await res.json()) as { buildId?: string };
      const remoteBuildId = data?.buildId;
      if (!remoteBuildId || remoteBuildId === currentBuildId) {
        return;
      }

      if (sessionStorage.getItem(RELOAD_STORAGE_KEY) === remoteBuildId) {
        return;
      }
      sessionStorage.setItem(RELOAD_STORAGE_KEY, remoteBuildId);

      if ('serviceWorker' in navigator) {
        const regs = await navigator.serviceWorker.getRegistrations().catch(() => []);
        await Promise.all(regs.map((r) => r.unregister()));
      }

      const nextUrl = new URL(window.location.href);
      nextUrl.searchParams.set('_v', remoteBuildId);
      window.location.replace(nextUrl.toString());
    } catch {
      // ignore offline or transient network errors
    }
  };

  void checkForNewBuild(true);

  window.addEventListener('pageshow', (event) => {
    if (event.persisted) {
      void checkForNewBuild(true);
    }
  });

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      void checkForNewBuild(false);
    }
  });
}
