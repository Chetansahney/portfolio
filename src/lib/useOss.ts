import { useEffect, useState } from 'react';
import { alsoMerged, contributions, mergedProjects, type OrgContributions } from './data';

type Oss = {
  projects: number;
  orgs: OrgContributions[];
  other: { name: string; repo: string }[];
};

type LiveOss = {
  projects: number;
  orgs: { name: string; count: number; repos: string[]; latest: OrgContributions['highlights'] }[];
  other: string[];
};

const saved: Oss = { projects: mergedProjects, orgs: contributions, other: alsoMerged };

/* Live counts, with the hand-picked fixes and names from data.ts where there
   are any, topped up with the newest fixes to two per card. */
function combine(live: LiveOss): Oss {
  return {
    projects: live.projects,
    orgs: live.orgs.map(({ latest, ...org }) => {
      const picked = contributions.find((c) => c.name === org.name)?.highlights ?? [];
      const newest = latest.filter((pr) => !picked.some((p) => p.href === pr.href));
      return { ...org, highlights: [...picked, ...newest].slice(0, 2) };
    }),
    other: live.other.map((repo) => ({
      repo,
      name: alsoMerged.find((m) => m.repo === repo)?.name ?? repo.split('/')[1],
    })),
  };
}

let request: Promise<Oss> | undefined;

function load() {
  request ??= fetch('/api/oss')
    .then((res) => (res.ok ? (res.json() as Promise<LiveOss>) : Promise.reject(new Error(String(res.status)))))
    .then((live) => (live.orgs.length ? combine(live) : saved))
    .catch(() => saved);
  return request;
}

/* The saved figures first, then the live ones once they arrive */
export function useOss() {
  const [oss, setOss] = useState(saved);
  useEffect(() => {
    let active = true;
    load().then((next) => active && setOss(next));
    return () => {
      active = false;
    };
  }, []);
  return oss;
}
