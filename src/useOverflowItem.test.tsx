import "@testing-library/jest-dom";
import { renderHook } from "@testing-library/preact-hooks";
import { ComponentChildren } from "preact";
import { OverflowContext, OverflowContextValue } from "./overflowContext";
import { useOverflowItem } from "./useOverflowItem";

const mockContextValue = (options: Partial<OverflowContextValue> = {}) =>
  ({
    groupVisibility: {},
    hasOverflow: false,
    itemVisibility: {},
    registerItem: jest.fn(),
    updateOverflow: jest.fn(),
    registerOverflowMenu: jest.fn(),
    registerDivider: jest.fn(),
    ...options,
  } as OverflowContextValue);

describe("useOverflowItem", () => {
  it("should register item", () => {
    const registerItemMock = jest.fn();
    const value = mockContextValue({ registerItem: registerItemMock });
    renderHook(
      () => {
        const ref = useOverflowItem("test", 0, "0");
        if (ref.current === null) {
          ref.current = document.createElement("div");
        }
      },
      {
        wrapper: ({ children }: { children?: ComponentChildren }) => (
          <OverflowContext.Provider value={value}>
            {children}
          </OverflowContext.Provider>
        ),
      }
    );

    expect(registerItemMock).toHaveBeenCalledTimes(1);
    expect(registerItemMock.mock.calls[0]).toMatchInlineSnapshot(`
[
  {
    "element": <div />,
    "groupId": "0",
    "id": "test",
    "priority": 0,
  },
]
`);
  });

  it("should cleanup item on unmount", () => {
    const cleanupMock = jest.fn();
    const registerItemMock = jest.fn().mockReturnValue(cleanupMock);
    const value = mockContextValue({ registerItem: registerItemMock });
    const { unmount } = renderHook(
      () => {
        const ref = useOverflowItem("test", 0, "0");
        if (ref.current === null) {
          ref.current = document.createElement("div");
        }
      },
      {
        wrapper: ({ children }: { children?: ComponentChildren }) => (
          <OverflowContext.Provider value={value}>
            {children}
          </OverflowContext.Provider>
        ),
      }
    );

    unmount();
    expect(cleanupMock).toHaveBeenCalledTimes(1);
  });
});
