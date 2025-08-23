import type {
  OverflowDividerEntry,
  OverflowGroupState,
  OverflowItemEntry,
} from "@fluentui/priority-overflow";
import { createContext } from "preact";
import { useContext } from "preact/hooks";

/**
 * @internal
 */
export interface OverflowContextValue {
  itemVisibility: Record<string, boolean>;
  groupVisibility: Record<string, OverflowGroupState>;
  hasOverflow: boolean;
  registerItem: (item: OverflowItemEntry) => () => void;
  registerOverflowMenu: (el: HTMLElement) => () => void;
  registerDivider: (divider: OverflowDividerEntry) => () => void;
  updateOverflow: (padding?: number) => void;
}

export const OverflowContext = createContext<OverflowContextValue | undefined>(
  undefined
);

const overflowContextDefaultValue: OverflowContextValue = {
  itemVisibility: {},
  groupVisibility: {},
  hasOverflow: false,
  registerItem: () => () => null,
  updateOverflow: () => null,
  registerOverflowMenu: () => () => null,
  registerDivider: () => () => null,
};

/**
 * @internal
 */
export const useOverflowContext = <SelectedValue>(
  selector: (ctx: OverflowContextValue) => SelectedValue
): SelectedValue => {
  const ctx = useContext(OverflowContext) || overflowContextDefaultValue;
  return selector(ctx);
};
