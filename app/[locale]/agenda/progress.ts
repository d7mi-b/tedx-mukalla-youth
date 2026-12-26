type LineBounds = { top: number; height: number };

/** Viewport-relative geometry; the timeline follows scrolling, not event time. */
export function getTimelineProgress(
  activationY: number,
  lines: LineBounds[],
  entryTops: number[],
  atBottom: boolean,
) {
  let current = -1;
  entryTops.forEach((top, index) => {
    if (top <= activationY) current = index;
  });
  if (atBottom) current = entryTops.length - 1;

  return {
    current,
    progress: lines.map(({ top, height }) =>
      atBottom ? 1 : Math.max(0, Math.min(1, (activationY - top) / (height || 1))),
    ),
  };
}
