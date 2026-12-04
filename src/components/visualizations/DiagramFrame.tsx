import React, { useId } from 'react';

interface DiagramFrameProps {
  title: string;
  caption?: string;
  children: (markerIds: {
    arrow: string;
    arrowSky: string;
    arrowEmerald: string;
    arrowAmber: string;
    arrowRed: string;
  }) => React.ReactNode;
}

export const DiagramFrame: React.FC<DiagramFrameProps> = ({
  title,
  caption,
  children,
}) => {
  const rawId = useId().replace(/:/g, '');
  const markerIds = {
    arrow: `arr-${rawId}`,
    arrowSky: `arr-sky-${rawId}`,
    arrowEmerald: `arr-em-${rawId}`,
    arrowAmber: `arr-am-${rawId}`,
    arrowRed: `arr-red-${rawId}`,
  };

  return (
    <figure className="mt-4 overflow-hidden rounded-lg border border-slate-200 bg-slate-50/60 dark:border-slate-800 dark:bg-slate-950/60">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-white/80 px-3.5 py-2 dark:border-slate-800 dark:bg-slate-900/80">
        <span className="text-xs font-bold text-slate-800 dark:text-slate-100">
          {title}
        </span>
        <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
          Visual Diagram
        </span>
      </div>

      <div className="p-3 sm:p-4">
        <svg className="sr-only" aria-hidden="true" width="0" height="0">
          {/* Marker defs are placed inside each diagram's root SVG via MarkerDefs */}
        </svg>
        {children(markerIds)}
      </div>

      {caption && (
        <figcaption className="border-t border-slate-200 bg-white/60 px-3.5 py-2 text-xs leading-relaxed text-slate-600 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-300">
          {caption}
        </figcaption>
      )}
    </figure>
  );
};

export const SvgMarkerDefs: React.FC<{
  markerIds: {
    arrow: string;
    arrowSky: string;
    arrowEmerald: string;
    arrowAmber: string;
    arrowRed: string;
  };
}> = ({ markerIds }) => (
  <defs>
    <marker
      id={markerIds.arrow}
      viewBox="0 0 10 10"
      refX="8.5"
      refY="5"
      markerWidth="6.5"
      markerHeight="6.5"
      orient="auto-start-reverse"
    >
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" className="fill-slate-500 dark:fill-slate-400" />
    </marker>
    <marker
      id={markerIds.arrowSky}
      viewBox="0 0 10 10"
      refX="8.5"
      refY="5"
      markerWidth="6.5"
      markerHeight="6.5"
      orient="auto-start-reverse"
    >
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" className="fill-sky-600 dark:fill-sky-400" />
    </marker>
    <marker
      id={markerIds.arrowEmerald}
      viewBox="0 0 10 10"
      refX="8.5"
      refY="5"
      markerWidth="6.5"
      markerHeight="6.5"
      orient="auto-start-reverse"
    >
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" className="fill-emerald-600 dark:fill-emerald-400" />
    </marker>
    <marker
      id={markerIds.arrowAmber}
      viewBox="0 0 10 10"
      refX="8.5"
      refY="5"
      markerWidth="6.5"
      markerHeight="6.5"
      orient="auto-start-reverse"
    >
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" className="fill-amber-600 dark:fill-amber-400" />
    </marker>
    <marker
      id={markerIds.arrowRed}
      viewBox="0 0 10 10"
      refX="8.5"
      refY="5"
      markerWidth="6.5"
      markerHeight="6.5"
      orient="auto-start-reverse"
    >
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" className="fill-red-600 dark:fill-red-400" />
    </marker>
  </defs>
);
