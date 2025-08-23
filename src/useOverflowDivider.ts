import { useRef } from "preact/hooks";
import { useOverflowContext } from "./overflowContext";
import { useIsomorphicLayoutEffect } from "./utilities";

/**
 * @internal
 * @param groupId - assigns the item to a group
 * @returns ref to assign to an intrinsic HTML element
 */
export function useOverflowDivider<TElement extends HTMLElement>(
  groupId: string
) {
  const ref = useRef<TElement>(null);
  const registerDivider = useOverflowContext((v) => v.registerDivider);

  useIsomorphicLayoutEffect(() => {
    if (ref.current) {
      return registerDivider({
        element: ref.current,
        groupId,
      });
    }
  }, [groupId, registerDivider]);

  return ref;
}
