/** Stand-in for the canvas theme helper. Mono is the holy-terminal face. */
export function useGrokTheme() {
  return {
    font: {
      mono: "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",
    },
  };
}
