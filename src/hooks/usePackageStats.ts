import { useEffect, useState } from 'react'

export interface PackageStats {
  version: string;
  stars: number | null;
  error: string | null;
}

export function usePackageStats(
  npmPackage = '@alpha.consultings/eloquent-orm.js',
  githubRepo = 'MetalDz/Eloquent-ORM.js',
  fallbackVersion = '1.3.0'
): PackageStats {
  const [stats, setStats] = useState<PackageStats>({
    version: fallbackVersion,
    stars: null,
    error: null,
  });

  useEffect(() => {
    const controller = new AbortController();
    const encodedPkg = encodeURIComponent(npmPackage);

    async function load() {
      try {
        const [npmRes, ghRes] = await Promise.allSettled([
          fetch(`https://registry.npmjs.org/${encodedPkg}/latest`, {
            signal: controller.signal,
          }),
          fetch(`https://api.github.com/repos/${githubRepo}`, {
            signal: controller.signal,
          }),
        ]);

        let version = fallbackVersion;
        let stars: number | null = null;
        let hasFailure = false;

        if (npmRes.status === 'fulfilled' && npmRes.value.ok) {
          const data: unknown = await npmRes.value.json();
          if (
            typeof data === 'object' &&
            data !== null &&
            'version' in data &&
            typeof data.version === 'string'
          ) {
            version = data.version;
          } else {
            hasFailure = true;
          }
        } else {
          hasFailure = true;
        }

        if (ghRes.status === 'fulfilled' && ghRes.value.ok) {
          const data: unknown = await ghRes.value.json();
          if (
            typeof data === 'object' &&
            data !== null &&
            'stargazers_count' in data &&
            typeof data.stargazers_count === 'number'
          ) {
            stars = data.stargazers_count;
          } else {
            hasFailure = true;
          }
        } else {
          hasFailure = true;
        }

        if (!controller.signal.aborted) {
          setStats({
            version,
            stars,
            error: hasFailure ? 'Some live package statistics could not be loaded.' : null,
          });
        }
      } catch (error: unknown) {
        if (controller.signal.aborted) return;
        setStats({
          version: fallbackVersion,
          stars: null,
          error: error instanceof Error ? error.message : 'Live package statistics could not be loaded.',
        });
      }
    }

    load();
    return () => controller.abort();
  }, [npmPackage, githubRepo, fallbackVersion]);

  return stats;
}
