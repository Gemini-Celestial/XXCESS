import type { KeyboardEvent } from "react";

/**
 * Props that make a non-button element (like a card) behave like a button:
 * focusable, announced as a button, and activated by click, Enter or Space.
 */
export function clickable(onActivate: () => void) {
  return {
    role: "button" as const,
    tabIndex: 0,
    onClick: onActivate,
    onKeyDown: (event: KeyboardEvent) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        onActivate();
      }
    },
  };
}
