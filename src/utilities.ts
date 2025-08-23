// Need to import these from preact
import { RefObject, VNode, cloneElement } from "preact";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "preact/hooks";

/**
 * Utility function to check if we can use DOM APIs
 */
export const canUseDOM = (): boolean => {
  return !!(
    typeof window !== "undefined" &&
    window.document &&
    window.document.createElement
  );
};

/**
 * Utility function that returns true only on the first mount
 */
export const useFirstMount = (): boolean => {
  const [isFirstMount, setIsFirstMount] = useState(true);

  useEffect(() => {
    setIsFirstMount(false);
  }, []);

  return isFirstMount;
};

/**
 * Isomorphic layout effect that uses useLayoutEffect on client and useEffect on server
 */
export const useIsomorphicLayoutEffect = canUseDOM()
  ? useLayoutEffect
  : useEffect;

/**
 * Utility to merge multiple refs
 */
export function useMergedRefs<T>(
  ...refs: (RefObject<T> | ((instance: T | null) => void) | null | undefined)[]
): RefObject<T> {
  const mergedRef = useRef<T>(null);

  useEffect(() => {
    refs.forEach((ref) => {
      if (typeof ref === "function") {
        ref(mergedRef.current);
      } else if (ref) {
        ref.current = mergedRef.current;
      }
    });
  });

  return mergedRef;
}

/**
 * Utility to get ref from a Preact element
 */
export function getPreactElementRef(
  element: VNode
): RefObject<any> | ((instance: any) => void) | null {
  return element?.ref || null;
}

/**
 * Gets the trigger child element (first child)
 */
export function getTriggerChild(children: VNode): VNode {
  if (Array.isArray(children)) {
    return children[0];
  }
  return children;
}

/**
 * Applies trigger props to children (similar to React's cloneElement)
 */
export function applyTriggerPropsToChildren(
  children: VNode,
  props: any
): VNode {
  return cloneElement(children, props);
}

/**
 * Creates a stable callback that doesn't change on every render
 */
export function useEventCallback<T extends (...args: any[]) => any>(
  callback: T
): T {
  const callbackRef = useRef(callback);

  useLayoutEffect(() => {
    callbackRef.current = callback;
  });

  return useCallback((...args: any[]) => {
    return callbackRef.current(...args);
  }, []) as T;
}
