import "@testing-library/jest-dom";
import { renderHook } from "@testing-library/preact-hooks";
import { ComponentChildren, FunctionalComponent } from "preact";
import { OverflowContext, OverflowContextValue } from "./overflowContext";
import { useOverflowVisibility } from "./useOverflowVisibility";

describe("useOverflowVisibility", () => {
  it("should return item and group visiblity", () => {
    const groupVisibility = {
      foo: "hidden",
      bar: "overflow",
      baz: "visible",
    } as const;

    const itemVisibility = {
      foo: true,
      bar: true,
      baz: false,
    } as const;

    const Wrapper: FunctionalComponent<{ children?: ComponentChildren }> = (
      props
    ) => {
      return (
        <OverflowContext.Provider
          {...props}
          value={
            {
              groupVisibility,
              itemVisibility,
              hasOverflow: false,
              registerItem: jest.fn(),
              updateOverflow: jest.fn(),
              registerOverflowMenu: jest.fn(),
              registerDivider: jest.fn(),
            } as unknown as OverflowContextValue
          }
        />
      );
    };
    const { result } = renderHook(useOverflowVisibility, { wrapper: Wrapper });
    expect(result.current!.groupVisibility).toEqual(groupVisibility);
    expect(result.current!.itemVisibility).toEqual(itemVisibility);
  });
});
