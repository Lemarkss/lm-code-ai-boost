import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import CatalogEditor from "@/components/CatalogEditor";
import { DEFAULT_CATALOG } from "@/lib/catalog";

afterEach(cleanup);

describe("edição administrativa do catálogo", () => {
  it("permite alterar o valor normal de um serviço", () => {
    const onChange = vi.fn();
    render(<CatalogEditor items={[DEFAULT_CATALOG[0]]} onChange={onChange} onSave={vi.fn()} saving={false} dirty />);

    fireEvent.change(screen.getByLabelText("Valor normal (R$)"), { target: { value: "2990" } });

    expect(onChange).toHaveBeenCalledWith([
      expect.objectContaining({ id: "landing", regularPrice: 2990, promoPrice: 1490 }),
    ]);
  });

  it("permite alterar o valor promocional de um serviço", () => {
    const onChange = vi.fn();
    render(<CatalogEditor items={[DEFAULT_CATALOG[0]]} onChange={onChange} onSave={vi.fn()} saving={false} dirty />);

    fireEvent.change(screen.getByLabelText("Black Friday (R$)"), { target: { value: "1290" } });

    expect(onChange).toHaveBeenCalledWith([
      expect.objectContaining({ id: "landing", regularPrice: 2490, promoPrice: 1290 }),
    ]);
  });
});
