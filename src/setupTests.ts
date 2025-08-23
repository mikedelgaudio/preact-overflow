import "@testing-library/jest-dom";
import { Fragment, h } from "preact";

// Make h and Fragment available globally for JSX
declare global {
  const h: typeof import("preact").h;
  const Fragment: typeof import("preact").Fragment;
}

(global as any).h = h;
(global as any).Fragment = Fragment;

// Mock ResizeObserver for tests
global.ResizeObserver = class ResizeObserver {
  public observe() {
    // do nothing
  }
  public unobserve() {
    // do nothing
  }
  public disconnect() {
    // do nothing
  }
};

// Mock IntersectionObserver for tests
global.IntersectionObserver = class IntersectionObserver {
  root = null;
  rootMargin = "";
  thresholds = [];

  constructor() {}
  public observe() {
    // do nothing
  }
  public unobserve() {
    // do nothing
  }
  public disconnect() {
    // do nothing
  }
  public takeRecords() {
    return [];
  }
} as any;
