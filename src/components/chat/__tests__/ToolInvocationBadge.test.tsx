import { render, screen, cleanup } from "@testing-library/react";
import { describe, test, expect, afterEach } from "vitest";
import { ToolInvocationBadge } from "../ToolInvocationBadge";
import { ToolInvocation } from "ai";

afterEach(() => {
  cleanup();
});

function makeInvocation(
  toolName: string,
  args: Record<string, unknown>,
  state: "call" | "result",
  result?: unknown
): ToolInvocation {
  if (state === "result") {
    return { toolCallId: "test", toolName, args, state, result } as ToolInvocation;
  }
  return { toolCallId: "test", toolName, args, state } as ToolInvocation;
}

describe("ToolInvocationBadge labels", () => {
  test("str_replace_editor create", () => {
    render(
      <ToolInvocationBadge
        toolInvocation={makeInvocation("str_replace_editor", { command: "create", path: "/App.jsx" }, "result", "ok")}
      />
    );
    expect(screen.getByText("Creating /App.jsx")).toBeDefined();
  });

  test("str_replace_editor str_replace", () => {
    render(
      <ToolInvocationBadge
        toolInvocation={makeInvocation("str_replace_editor", { command: "str_replace", path: "/App.jsx" }, "result", "ok")}
      />
    );
    expect(screen.getByText("Editing /App.jsx")).toBeDefined();
  });

  test("str_replace_editor insert", () => {
    render(
      <ToolInvocationBadge
        toolInvocation={makeInvocation("str_replace_editor", { command: "insert", path: "/App.jsx" }, "result", "ok")}
      />
    );
    expect(screen.getByText("Editing /App.jsx")).toBeDefined();
  });

  test("str_replace_editor view", () => {
    render(
      <ToolInvocationBadge
        toolInvocation={makeInvocation("str_replace_editor", { command: "view", path: "/App.jsx" }, "result", "ok")}
      />
    );
    expect(screen.getByText("Reading /App.jsx")).toBeDefined();
  });

  test("file_manager rename", () => {
    render(
      <ToolInvocationBadge
        toolInvocation={makeInvocation("file_manager", { command: "rename", path: "/old.jsx", new_path: "/new.jsx" }, "result", "ok")}
      />
    );
    expect(screen.getByText("Renaming /old.jsx")).toBeDefined();
  });

  test("file_manager delete", () => {
    render(
      <ToolInvocationBadge
        toolInvocation={makeInvocation("file_manager", { command: "delete", path: "/old.jsx" }, "result", "ok")}
      />
    );
    expect(screen.getByText("Deleting /old.jsx")).toBeDefined();
  });

  test("unknown tool falls back to toolName", () => {
    render(
      <ToolInvocationBadge
        toolInvocation={makeInvocation("unknown_tool", {}, "result", "ok")}
      />
    );
    expect(screen.getByText("unknown_tool")).toBeDefined();
  });
});

describe("ToolInvocationBadge state", () => {
  test("shows spinner when state is call", () => {
    const { container } = render(
      <ToolInvocationBadge
        toolInvocation={makeInvocation("str_replace_editor", { command: "create", path: "/App.jsx" }, "call")}
      />
    );
    expect(container.querySelector(".animate-spin")).not.toBeNull();
    expect(container.querySelector(".bg-emerald-500")).toBeNull();
  });

  test("shows green dot when state is result with truthy result", () => {
    const { container } = render(
      <ToolInvocationBadge
        toolInvocation={makeInvocation("str_replace_editor", { command: "create", path: "/App.jsx" }, "result", "ok")}
      />
    );
    expect(container.querySelector(".bg-emerald-500")).not.toBeNull();
    expect(container.querySelector(".animate-spin")).toBeNull();
  });

  test("shows spinner when result is falsy empty string", () => {
    const { container } = render(
      <ToolInvocationBadge
        toolInvocation={makeInvocation("str_replace_editor", { command: "create", path: "/App.jsx" }, "result", "")}
      />
    );
    expect(container.querySelector(".animate-spin")).not.toBeNull();
    expect(container.querySelector(".bg-emerald-500")).toBeNull();
  });
});
