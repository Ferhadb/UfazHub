import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Markdown, excerpt } from "./markdown";

describe("Markdown", () => {
  it("renders formatting and drops scripts, raw HTML and unsafe links", () => {
    const { container } = render(
      <Markdown text={"## Hi\n- **bold**\n\n<script>alert(1)</script>[x](javascript:alert(1))"} />,
    );
    expect(screen.getByRole("heading", { level: 3, name: "Hi" })).toBeInTheDocument();
    expect(container.querySelector("strong")?.textContent).toBe("bold");
    expect(container.querySelector("script")).toBeNull();
    expect(container.querySelector("a")).toBeNull();
  });
  it("makes a plain excerpt", () => {
    expect(excerpt("## 📺 IBM\n- **AI** [site](http://a.b)")).toBe("📺 IBM AI site");
  });
});
