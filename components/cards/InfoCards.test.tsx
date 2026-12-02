import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ContactCard, FactGrid, Timeline } from "./InfoCards";

describe("ContactCard", () => {
  it("is a single link and breaks long emails after the @", () => {
    const { container } = render(
      <ContactCard
        href="mailto:someone@example.com"
        tone="green"
        icon="mail"
        iconBox="bg-green-strong"
        name="E-mail"
        address="someone@example.com"
        action="Escrever"
      />,
    );
    const link = screen.getByRole("link");
    expect(link.getAttribute("href")).toBe("mailto:someone@example.com");
    expect(link.textContent).toContain("someone@example.com");
    const wbr = container.querySelector("wbr");
    expect(wbr?.previousSibling?.textContent).toBe("@");
  });
});

describe("FactGrid", () => {
  it("renders the facts as a description list", () => {
    const { container } = render(<FactGrid facts={[{ k: "Modelo", v: "Remoto" }, { k: "Inglês", v: "Fluente" }]} />);
    expect(container.querySelectorAll("dl > div > dt")).toHaveLength(2);
    expect(screen.getByText("Remoto").tagName).toBe("DD");
  });
});

describe("Timeline", () => {
  it("renders an ordered list with the period of each item", () => {
    render(
      <Timeline
        items={[
          { title: "Engineer · A", period: "2024 – atual" },
          { title: "Dev · B", period: "2021 – 2024", text: "Did things" },
        ]}
      />,
    );
    const items = screen.getAllByRole("listitem");
    expect(items).toHaveLength(2);
    expect(items[1]?.textContent).toContain("Did things");
    expect(screen.getByRole("list").tagName).toBe("OL");
  });
});
