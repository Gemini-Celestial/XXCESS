import type { MouseEvent } from "react";

/**
 * Props for a real link (so search engines and "open in new tab" work) that still switches pages
 * inside the app on an ordinary click.
 */
export function linkProps(href: string, onActivate: () => void) {
  return {
    href,
    onClick: (event: MouseEvent) => {
      event.stopPropagation(); // a card around the link must not also handle this click
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      onActivate();
    },
  };
}
