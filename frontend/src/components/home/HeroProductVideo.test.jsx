import React, { act } from "react";
import { createRoot } from "react-dom/client";
import HeroProductVideo from "./HeroProductVideo";
import AccessibleLoopVideo from "@/components/shared/AccessibleLoopVideo";

jest.mock("@/components/shared/AccessibleLoopVideo", () => ({
  __esModule: true,
  default: jest.fn(({ src, onError }) => <video src={src} onError={onError} />),
}));

let container, root, idle;
beforeEach(() => {
  global.IS_REACT_ACT_ENVIRONMENT = true;
  jest.clearAllMocks();
  AccessibleLoopVideo.mockImplementation(({ src, onError }) => <video src={src} onError={onError} />);
  jest.spyOn(document, "readyState", "get").mockReturnValue("loading");
  Object.defineProperty(window, "matchMedia", { configurable: true, value: jest.fn(() => ({ matches: false })) });
  Object.defineProperty(navigator, "connection", { configurable: true, value: {} });
  window.requestIdleCallback = jest.fn(callback => { idle = callback; return 1; });
  window.cancelIdleCallback = jest.fn();
  container = document.createElement("div");
  document.body.append(container);
  root = createRoot(container);
  act(() => root.render(<HeroProductVideo label="Product demo" />));
});
afterEach(() => {
  act(() => root.unmount());
  container.remove();
  jest.restoreAllMocks();
  delete navigator.connection;
  delete window.requestIdleCallback;
  delete window.cancelIdleCallback;
});

function finishPageLoad() {
  act(() => window.dispatchEvent(new Event("load")));
  act(() => idle());
}

test("shows only the poster until the page loads and the browser is idle", () => {
  expect(container.querySelector("img")).not.toBeNull();
  expect(container.querySelector("video")).toBeNull();
  act(() => window.dispatchEvent(new Event("load")));
  expect(container.querySelector("video")).toBeNull();
  act(() => idle());
  expect(container.querySelector("video")).not.toBeNull();
  const props = AccessibleLoopVideo.mock.calls.at(-1)[0];
  expect(props.preload).toBe("none");
  expect(props.showToggle).toBe(false);
});

test("keeps a static poster without requesting video for reduced motion", () => {
  window.matchMedia.mockReturnValue({ matches: true });
  finishPageLoad();
  expect(container.querySelector("video")).toBeNull();
  expect(container.querySelector("img")).not.toBeNull();
});

test.each([{ saveData: true }, { effectiveType: "2g" }])("keeps a static poster for a limited connection: %j", connection => {
  Object.defineProperty(navigator, "connection", { configurable: true, value: connection });
  finishPageLoad();
  expect(container.querySelector("video")).toBeNull();
});

test("restores the poster if the video cannot load", () => {
  finishPageLoad();
  act(() => container.querySelector("video").dispatchEvent(new Event("error")));
  expect(container.querySelector("video")).toBeNull();
  expect(container.querySelector("img").alt).toBe("Product demo");
});
