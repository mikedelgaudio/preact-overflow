import { useRef } from "preact/hooks";
import { useOverflowContext } from "./overflowContext";
import { useOverflowCount } from "./useOverflowCount";
import { useIsomorphicLayoutEffect } from "./utilities";

// Simple useId implementation for Preact
function useId(prefix?: string, id?: string): string {
  const generatedId = useRef<string>();

  if (!generatedId.current) {
    generatedId.current =
      id || `${prefix || "id"}-${Math.random().toString(36).substr(2, 9)}`;
  }

  return generatedId.current;
}

export function useOverflowMenu<TElement extends HTMLElement>(id?: string) {
  const elementId = useId("overflow-menu", id);
  const overflowCount = useOverflowCount();
  const registerOverflowMenu = useOverflowContext(
    (v) => v.registerOverflowMenu
  );
  const updateOverflow = useOverflowContext((v) => v.updateOverflow);
  const ref = useRef<TElement>(null);
  const isOverflowing = overflowCount > 0;

  useIsomorphicLayoutEffect(() => {
    if (ref.current) {
      return registerOverflowMenu(ref.current);
    }
  }, [registerOverflowMenu, isOverflowing, elementId]);

  useIsomorphicLayoutEffect(() => {
    if (isOverflowing) {
      updateOverflow();
    }
  }, [isOverflowing, updateOverflow, ref]);

  return { ref, overflowCount, isOverflowing };
}
