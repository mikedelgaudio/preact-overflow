import type { OverflowGroupState } from "@fluentui/priority-overflow";
import { useOverflowContext } from "./overflowContext";

/**
 * @param groupId - identifier for the group used by the overflow manager
 * @returns group visibility state
 */
export function useIsOverflowGroupVisible(
  groupId: string
): OverflowGroupState | undefined {
  return useOverflowContext((ctx) => ctx.groupVisibility[groupId]);
}
