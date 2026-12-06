import { ArrowUpRight, GitMerge } from 'lucide-react';
import FadeIn from './FadeIn';
import { GhostButton } from './Buttons';
import { contributionsLink, inReview, merged, projectInfo, type Contribution } from '../lib/data';

const SHOWN = 2;

/* One card per upstream project, busiest first, so a single project with many
   small fixes doesn't crowd out the rest. */
function groupByRepo(prs: Contribution[]) {
  const groups = new Map<string, Contribution[]>();
  for (const pr of prs) groups.set(pr.repo, [...(groups.get(pr.repo) ?? []), pr]);
  return [...groups.entries()].sort((a, b) => b[1].length - a[1].length);
}

const mergedPrsUrl = (repo: string) =>
  `https://github.com/${repo}/pulls?q=is%3Apr+author%3AChetansahney+is%3Amerged`;

export default function OpenSourceSection() {
  const groups = groupByRepo(merged);

  return (
    <section
      id="open-source"
      className="grid-lines relative bg-[#0C0C0C] px-5 py-20 sm:px-8 sm:py-24 md:px-10 md:py-28"
      style={{ overflowX: 'clip' }}
    >
      <FadeIn delay={0} y={40}>
        <h2
          className="hero-heading text-center font-black uppercase leading-none tracking-tight"
          style={{ fontSize: 'clamp(2.4rem, 9vw, 120px)' }}
        >
          Open Source
        </h2>
      </FadeIn>

      <FadeIn delay={0.05} y={20}>
        <p
          className="mx-auto mt-6 max-w-2xl text-center font-light leading-relaxed text-[#D7E2EA]/55"
          style={{ fontSize: 'clamp(0.85rem, 1.3vw, 1.05rem)' }}
        >
          {merged.length} pull requests merged upstream across {groups.length} projects. Bug fixes
          with regression tests, found by reading library internals and checking them against the
          docs.
        </p>
      </FadeIn>

      <div className="mx-auto mt-12 grid max-w-6xl gap-3 sm:mt-16 sm:grid-cols-2 sm:gap-4 xl:grid-cols-4">
        {groups.map(([repo, prs], i) => {
          const info = projectInfo[repo] ?? { name: repo.split('/')[1], href: `https://github.com/${repo}` };
          const extra = prs.length - SHOWN;
          return (
            <FadeIn key={repo} delay={i * 0.06} y={24} className="h-full">
              <div className="flex h-full flex-col rounded-3xl border border-[#D7E2EA]/12 bg-[#D7E2EA]/[0.03] p-5 transition-colors duration-200 hover:border-[#D7E2EA]/25 sm:p-6">
                <div className="flex items-start justify-between gap-3">
                  <a href={info.href} target="_blank" rel="noreferrer" className="min-w-0 group">
                    <h3
                      className="truncate font-medium uppercase leading-tight text-[#D7E2EA] group-hover:text-white"
                      style={{ fontSize: 'clamp(1rem, 1.6vw, 1.25rem)' }}
                    >
                      {info.name}
                    </h3>
                  </a>
                  <span className="flex shrink-0 items-center gap-1.5 rounded-full border border-[#B600A8]/50 px-2.5 py-1 text-[0.62rem] font-medium uppercase tracking-[0.12em] text-[#E7A6E0]">
                    <GitMerge className="h-3 w-3" strokeWidth={2.5} />
                    {prs.length}
                  </span>
                </div>

                <ul className="mt-5 flex flex-1 flex-col gap-3 border-t border-[#D7E2EA]/10 pt-4">
                  {prs.slice(0, SHOWN).map((pr) => (
                    <li key={pr.href}>
                      <a
                        href={pr.href}
                        target="_blank"
                        rel="noreferrer"
                        className="group flex items-start gap-2 font-light leading-snug text-[#D7E2EA]/75 transition-colors hover:text-[#D7E2EA]"
                        style={{ fontSize: 'clamp(0.8rem, 1.1vw, 0.92rem)' }}
                      >
                        <span className="flex-1">{pr.title}</span>
                        <ArrowUpRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#646973] group-hover:text-[#D7E2EA]" strokeWidth={2} />
                      </a>
                    </li>
                  ))}
                </ul>

                {extra > 0 && (
                  <a
                    href={mergedPrsUrl(repo)}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 text-[0.65rem] font-medium uppercase tracking-[0.18em] text-[#BBCCD7] hover:text-white sm:text-[0.7rem]"
                  >
                    +{extra} more merged
                  </a>
                )}
              </div>
            </FadeIn>
          );
        })}
      </div>

      <FadeIn delay={0.1} y={20} className="mx-auto mt-14 max-w-6xl sm:mt-16">
        <p className="text-center text-[0.68rem] font-light uppercase tracking-[0.3em] text-[#646973] sm:text-xs">
          Currently in review
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {inReview.map((name) => (
            <span
              key={name}
              className="rounded-full border border-[#D7E2EA]/20 px-3 py-1 text-[0.62rem] font-light uppercase tracking-[0.14em] text-[#BBCCD7] sm:text-[0.7rem]"
            >
              {name}
            </span>
          ))}
        </div>
        <div className="mt-10 flex justify-center">
          <GhostButton href={contributionsLink}>
            All pull requests
            <ArrowUpRight className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={2.5} />
          </GhostButton>
        </div>
      </FadeIn>
    </section>
  );
}
