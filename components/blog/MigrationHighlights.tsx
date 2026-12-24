import React from 'react';

const NUMBERS = [
  { value: '2×', unit: ' QPS', isUnitBlue: false, text: '14 → 30 searches a second on the same machine' },
  { value: '~80', unit: 'ms', isUnitBlue: true, text: 'live median across about 3,600 real searches' },
  { value: '1.7', unit: 'M', isUnitBlue: true, text: 'rows moved, two vendor moves, updates kept arriving' },
];

const INSIDE = [
  { title: 'Letters ≠ bytes', text: '“क्लच” is 4 in Python, 12 in Go' },
  { title: 'One log, two answers', text: 'A last-bit mismatch, fixed and proven on 3M inputs' },
  { title: 'Two vendors, 3 days', text: 'The old server forwards; one write path' },
  { title: '1.7M rows, live', text: 'COPY first, 34 indexes later, count both sides' },
];

/** Numbered cards; className sets the columns. */
export const NumberedCards: React.FC<{ items: { title: string; text: string }[]; className: string }> = ({ items, className }) => (
  <ol className={`not-prose mt-4 grid gap-4 ${className}`}>
    {items.map(({ title, text }, i) => (
      <li key={title} className="rounded-2xl bg-slate-50 p-4">
        <span className="font-mono text-xs text-brand-blue">0{i + 1}</span>
        <p className="mt-1 text-sm font-semibold text-slate-900">{title}</p>
        <p className="mt-1 text-sm leading-relaxed text-slate-500">{text}</p>
      </li>
    ))}
  </ol>
);

/** The numbers of the Python-to-Go post, shown above its text. */
export const MigrationHighlights: React.FC = () => (
  <section aria-label="The migration in numbers" className="not-prose mb-12">
    <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4 rounded-2xl bg-brand-dark px-6 py-7 text-white sm:px-8">
      <p className="flex items-center gap-4 sm:gap-6">
        <span className="text-2xl font-light text-slate-500 sm:text-3xl">
          <span className="sr-only">From </span>
          <s>245 ms</s>
        </span>
        <span aria-hidden="true" className="text-3xl text-brand-blue">→</span>
        <span className="whitespace-nowrap">
          <span className="sr-only">to </span>
          <span className="text-6xl font-semibold tracking-tighter sm:text-7xl">104</span>
          <span className="ml-1 text-2xl font-light text-slate-300">ms</span>
        </span>
      </p>
      <p className="text-sm text-slate-300 sm:text-right">
        <span className="block text-lg font-semibold text-white">2.4× faster</span>
        typical search, same server
      </p>
    </div>

    <ul className="mt-4 grid gap-4 sm:grid-cols-3">
      {NUMBERS.map(({ value, unit, isUnitBlue, text }) => (
        <li key={text} className="rounded-2xl border border-slate-200 bg-white p-5">
          <p className="text-3xl font-semibold tracking-tight text-slate-900">
            <span className={isUnitBlue ? '' : 'text-brand-blue'}>{value}</span>
            <span className={isUnitBlue ? 'text-brand-blue' : ''}>{unit}</span>
          </p>
          <p className="mt-2 text-sm leading-relaxed text-slate-500">{text}</p>
        </li>
      ))}
    </ul>

    <p className="mt-8 border-l-4 border-brand-blue pl-5 leading-relaxed text-slate-600">
      <strong className="font-semibold text-slate-900">One rule: the same, never better.</strong> 1.1M Unicode code points,
      1.9M recorded lines and 9,769 full queries compared, with zero differences. Claude helped port and test; the automated
      comparison was the judge.
    </p>

    <h2 className="mt-10 font-mono text-xs uppercase tracking-[0.2em] text-slate-400">What’s inside</h2>
    <NumberedCards items={INSIDE} className="grid-cols-1 xs:grid-cols-2 md:grid-cols-4" />
  </section>
);
