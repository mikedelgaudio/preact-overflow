import type {
  ObserveOptions,
  OnUpdateOverflow,
  OverflowGroupState,
} from "@fluentui/priority-overflow";
import { VNode } from "preact";
import { forwardRef, useState } from "preact/compat";
import {
  applyTriggerPropsToChildren,
  getPreactElementRef,
  getTriggerChild,
  useMergedRefs,
} from "../utilities";

import { OverflowContext } from "../overflowContext";
import {
  updateVisibilityAttribute,
  useOverflowContainer,
} from "../useOverflowContainer";

interface OverflowState {
  hasOverflow: boolean;
  itemVisibility: Record<string, boolean>;
  groupVisibility: Record<string, OverflowGroupState>;
}

export interface OnOverflowChangeData extends OverflowState {}

/**
 * Overflow Props
 */
export type OverflowProps = Partial<
  Pick<
    ObserveOptions,
    "overflowAxis" | "overflowDirection" | "padding" | "minimumVisible"
  >
> & {
  children: VNode;

  // overflow is not caused by DOM event
  onOverflowChange?: (ev: null, data: OverflowState) => void;
};

/**
 * Provides an OverflowContext for OverflowItem descendants.
 */
export const Overflow = forwardRef<HTMLElement, OverflowProps>((props, ref) => {
  const {
    children,
    minimumVisible,
    overflowAxis = "horizontal",
    overflowDirection,
    padding,
    onOverflowChange,
  } = props;

  const [overflowState, setOverflowState] = useState<OverflowState>({
    hasOverflow: false,
    itemVisibility: {},
    groupVisibility: {},
  });

  // useOverflowContainer wraps this method in a useEventCallback.
  const update: OnUpdateOverflow = (data) => {
    const { visibleItems, invisibleItems, groupVisibility } = data;

    const itemVisibility: Record<string, boolean> = {};
    visibleItems.forEach((item) => {
      itemVisibility[item.id] = true;
    });
    invisibleItems.forEach((x) => (itemVisibility[x.id] = false));
    const newState = {
      hasOverflow: data.invisibleItems.length > 0,
      itemVisibility,
      groupVisibility,
    };
    onOverflowChange?.(null, { ...newState });

    setOverflowState(newState);
  };

  const {
    containerRef,
    registerItem,
    updateOverflow,
    registerOverflowMenu,
    registerDivider,
  } = useOverflowContainer(update, {
    overflowDirection,
    overflowAxis,
    padding,
    minimumVisible,
    onUpdateItemVisibility: updateVisibilityAttribute,
  });

  const child = getTriggerChild(children);
  const clonedChild = applyTriggerPropsToChildren(children, {
    ref: useMergedRefs(containerRef, ref, getPreactElementRef(child)),
  });

  return (
    <OverflowContext.Provider
      value={{
        itemVisibility: overflowState.itemVisibility,
        groupVisibility: overflowState.groupVisibility,
        hasOverflow: overflowState.hasOverflow,
        registerItem,
        updateOverflow,
        registerOverflowMenu,
        registerDivider,
      }}
    >
      {clonedChild}
    </OverflowContext.Provider>
  );
});
