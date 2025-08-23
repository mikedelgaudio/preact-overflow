import { useOverflowContext } from "./overflowContext";

/**
 * @returns the number of overflowing items
 */
export function useOverflowCount(): number {
  return useOverflowContext((ctx) => {
    return Object.values(ctx.itemVisibility).filter((visible) => !visible)
      .length;
  });
}
