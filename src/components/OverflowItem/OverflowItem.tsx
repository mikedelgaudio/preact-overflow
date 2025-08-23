import { forwardRef } from "preact/compat";
import { useOverflowItem } from "../../useOverflowItem";
import {
  applyTriggerPropsToChildren,
  getPreactElementRef,
  getTriggerChild,
  useMergedRefs,
} from "../../utilities";
import { OverflowItemProps } from "./OverflowItem.types";

/**
 * Attaches overflow item behavior to its child registered with the OverflowContext.
 * It does not render an element of its own.
 *
 * Behaves similarly to other `*Trigger` components in Fluent UI React.
 */
export const OverflowItem = forwardRef<HTMLElement, OverflowItemProps>(
  (props, ref) => {
    const { id, groupId, priority, children } = props;

    const containerRef = useOverflowItem(id, priority, groupId);
    const child = getTriggerChild(children);

    return applyTriggerPropsToChildren(children, {
      ref: useMergedRefs(containerRef, ref, getPreactElementRef(child)),
    });
  }
);
