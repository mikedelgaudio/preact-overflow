import { forwardRef } from "preact/compat";
import { useOverflowDivider } from "../../useOverflowDivider";
import { applyTriggerPropsToChildren, useMergedRefs } from "../../utilities";
import { OverflowDividerProps } from "./OverflowDivider.types";

/**
 * Attaches overflow item behavior to its child registered with the OverflowContext.
 * It does not render an element of its own.
 */
export const OverflowDivider = forwardRef<HTMLElement, OverflowDividerProps>(
  (props, ref) => {
    const { groupId, children } = props;

    const containerRef = useOverflowDivider(groupId);
    return applyTriggerPropsToChildren(children, {
      ref: useMergedRefs(containerRef, ref),
    });
  }
);
