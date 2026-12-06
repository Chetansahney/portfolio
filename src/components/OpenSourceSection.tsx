import { ArrowUpRight, GitMerge } from 'lucide-react';
import FadeIn from './FadeIn';
import { GhostButton } from './Buttons';
import { contributionsLink, inReview, merged } from '../lib/data';

export default function OpenSourceSection() {
  const repos = new Set(merged.map((c) => c.repo)).size;

  return (
    <section
      id="open-source"
      className="grid-lines relative z-20 bg-[#0C0C0C] px-5 py-20 sm:px-8 sm:py-24 md:px-10 md:py-28"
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
          {merged.length} pull requests merged upstream across {repos} projects. Bug fixes with
          regression tests, found by reading library internals and checking them against the docs.
        </p>
      </FadeIn>

      <div className="mx-auto mt-12 grid max-w-6xl gap-3 sm:mt-16 sm:gap-4 md:grid-cols-2">
        {merged.map((pr, i) => (
          <FadeIn key={pr.href} delay={Math.min(i, 8) * 0.04} y={20} className="h-full">
              <a
                href={pr.href}
                target="_blank"
                rel="noreferrer"
                className="flex h-full items-start gap-4 rounded-3xl border border-[#D7E2EA]/12 bg-[#D7E2EA]/[0.03] p-5 transition-colors duration-200 hover:border-[#D7E2EA]/30 hover:bg-[#D7E2EA]/[0.06] sm:p-6"
              >
                <GitMerge className="mt-0.5 h-5 w-5 shrink-0 text-[#B600A8]" strokeWidth={2} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="truncate text-[0.66rem] font-light uppercase tracking-[0.2em] text-[#646973] sm:text-xs">
                      {pr.repo}
                    </span>
                    <span className="shrink-0 text-[0.62rem] font-light uppercase tracking-[0.16em] text-[#646973] sm:text-[0.7rem]">
                      {pr.date}
                    </span>
                  </div>
                  <p
                    className="mt-2 font-light leading-snug text-[#D7E2EA]"
                    style={{ fontSize: 'clamp(0.85rem, 1.3vw, 1.02rem)' }}
                  >
                    {pr.title}
                  </p>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#646973]" strokeWidth={2} />
              </a>
          </FadeIn>
        ))}
      </div>

      <FadeIn delay={0.1} y={20} className="mx-auto mt-14 max-w-6xl sm:mt-20">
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
