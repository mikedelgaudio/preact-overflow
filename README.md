# @fluentui/preact-overflow

Preact bindings for @fluentui/priority-overflow

This package provides Preact components and hooks for handling overflow scenarios in your UI. It's a port of the React-based `@fluentui/react-overflow` package.

## Installation

```bash
npm install @fluentui/preact-overflow
```

## Basic Usage

```tsx
import {
  Overflow,
  OverflowItem,
  useIsOverflowItemVisible,
} from "@fluentui/preact-overflow";

function OverflowExample() {
  return (
    <Overflow>
      <div style={{ display: "flex", overflow: "hidden" }}>
        <OverflowItem id="item1">
          <button>Item 1</button>
        </OverflowItem>
        <OverflowItem id="item2">
          <button>Item 2</button>
        </OverflowItem>
        <OverflowItem id="item3">
          <button>Item 3</button>
        </OverflowItem>
      </div>
    </Overflow>
  );
}
```

## Components

### Overflow

The main container component that provides overflow management for its children.

### OverflowItem

Wraps items that can be hidden when there's not enough space.

### OverflowDivider

Represents dividers that can be hidden when groups overflow.

## Hooks

### useIsOverflowItemVisible

Returns whether a specific overflow item is visible.

### useIsOverflowGroupVisible

Returns the visibility state of an overflow group.

### useOverflowCount

Returns the number of overflowing (hidden) items.

### useOverflowMenu

Hook for managing overflow menu behavior.

### useOverflowVisibility

Returns the visibility status of all items and groups.

## Key Differences from React Version

- Uses Preact's context and hooks instead of React
- Uses Preact's `forwardRef` from `preact/compat`
- Simplified utilities that don't depend on React-specific features
- Compatible with Preact's JSX and component patterns

## Dependencies

This package depends on:

- `@fluentui/priority-overflow` - The core overflow management logic
- `preact` - The Preact library

Note: This package does NOT depend on any React-specific utilities, making it lightweight and Preact-focused.
