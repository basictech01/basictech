import React from 'react';
import { ContentEntry } from '../../lib/content';

export const Prose: React.FC<{ entry: ContentEntry }> = ({ entry }) => {
  const { Component } = entry;
  return (
    <div className="prose prose-slate max-w-none prose-headings:tracking-tight prose-a:text-brand-blue prose-pre:rounded-2xl prose-pre:bg-brand-dark prose-pre:p-5 prose-code:before:content-none prose-code:after:content-none prose-li:marker:text-brand-blue prose-img:rounded-2xl prose-img:border prose-img:border-slate-200 prose-img:p-3 [&_img[src$='.svg']]:max-h-72 [&_img[src$='.svg']]:w-full [&_img[src$='.svg']]:object-contain">
      <Component />
    </div>
  );
};
