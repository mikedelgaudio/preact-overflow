import { createOverflowManager } from "@fluentui/priority-overflow";
import { useCallback, useMemo, useRef, useState } from "preact/hooks";

/**
 * @internal
 */
import type {
  ObserveOptions,
  OnUpdateItemVisibility,
  OnUpdateOverflow,
  OverflowDividerEntry,
  OverflowItemEntry,
  OverflowManager,
} from "@fluentui/priority-overflow";
import {
  DATA_OVERFLOWING,
  DATA_OVERFLOW_DIVIDER,
  DATA_OVERFLOW_ITEM,
  DATA_OVERFLOW_MENU,
} from "./constants";
import { UseOverflowContainerReturn } from "./types";
import {
  canUseDOM,
  useEventCallback,
  useFirstMount,
  useIsomorphicLayoutEffect,
} from "./utilities";

const noop = () => null;

/**
 * @internal
 * @param update - Callback when overflow state changes
 * @param options - Options to configure the overflow container
 * @returns - ref to attach to an intrinsic HTML element and imperative functions
 */
export const useOverflowContainer = <TElement extends HTMLElement>(
  update: OnUpdateOverflow,
  options: Omit<ObserveOptions, "onUpdateOverflow">
): UseOverflowContainerReturn<TElement> => {
  const {
    overflowAxis = "horizontal",
    overflowDirection = "end",
    padding = 10,
    minimumVisible = 0,
    onUpdateItemVisibility = noop,
  } = options;

  const onUpdateOverflow = useEventCallback(update);

  const overflowOptions = useMemo(
    () => ({
      overflowAxis,
      overflowDirection,
      padding,
      minimumVisible,
      onUpdateItemVisibility,
      onUpdateOverflow,
    }),
    [
      minimumVisible,
      onUpdateItemVisibility,
      overflowAxis,
      overflowDirection,
      padding,
      onUpdateOverflow,
    ]
  );

  const firstMount = useFirstMount();

  // DOM ref to the overflow container element
  const containerRef = useRef<TElement>(null);

  const [overflowManager, setOverflowManager] =
    useState<OverflowManager | null>(() =>
      canUseDOM() ? createOverflowManager() : null
    );

  // On first mount there is no need to create an overflow manager and re-render
  useIsomorphicLayoutEffect(() => {
    if (firstMount && containerRef.current) {
      overflowManager?.observe(containerRef.current, overflowOptions);
    }
  }, [firstMount, overflowManager, overflowOptions]);

  useIsomorphicLayoutEffect(() => {
    if (!containerRef.current || !canUseDOM() || firstMount) {
      return;
    }

    const newOverflowManager = createOverflowManager();
    newOverflowManager.observe(containerRef.current, overflowOptions);
    setOverflowManager(newOverflowManager);
    // We don't want to re-create the overflow manager when the first mount flag changes from true to false
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [overflowOptions]);

  /* Clean up overflow manager on unmount */
  useIsomorphicLayoutEffect(
    () => () => {
      overflowManager?.disconnect();
    },
    [overflowManager]
  );

  const registerItem = useCallback(
    (item: OverflowItemEntry) => {
      overflowManager?.addItem(item);
      item.element.setAttribute(DATA_OVERFLOW_ITEM, "");

      return () => {
        item.element.removeAttribute(DATA_OVERFLOWING);
        item.element.removeAttribute(DATA_OVERFLOW_ITEM);
        overflowManager?.removeItem(item.id);
      };
    },
    [overflowManager]
  );

  const registerDivider = useCallback(
    (divider: OverflowDividerEntry) => {
      const el = divider.element;
      overflowManager?.addDivider(divider);
      el.setAttribute(DATA_OVERFLOW_DIVIDER, "");

      return () => {
        divider.groupId && overflowManager?.removeDivider(divider.groupId);
        el.removeAttribute(DATA_OVERFLOW_DIVIDER);
      };
    },
    [overflowManager]
  );

  const registerOverflowMenu = useCallback(
    (el: HTMLElement) => {
      overflowManager?.addOverflowMenu(el);
      el.setAttribute(DATA_OVERFLOW_MENU, "");

      return () => {
        overflowManager?.removeOverflowMenu();
        el.removeAttribute(DATA_OVERFLOW_MENU);
      };
    },
    [overflowManager]
  );

  const updateOverflow = useCallback(() => {
    overflowManager?.update();
  }, [overflowManager]);

  return {
    registerItem,
    registerDivider,
    registerOverflowMenu,
    updateOverflow,
    containerRef,
  };
};

export const updateVisibilityAttribute: OnUpdateItemVisibility = ({
  item,
  visible,
}) => {
  if (visible) {
    item.element.removeAttribute(DATA_OVERFLOWING);
  } else {
    item.element.setAttribute(DATA_OVERFLOWING, "");
  }
};
