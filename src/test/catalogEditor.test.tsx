import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import CatalogEditor from "@/components/CatalogEditor";
import { DEFAULT_CATALOG } from "@/lib/catalog";

afterEach(cleanup);

describe("edição administrativa do valor do site", () => {
  it("permite alterar o valor normal do site", () => {
    const onChange = vi.fn();
    render(<CatalogEditor items={DEFAULT_CATALOG} onChange={onChange} onSave={vi.fn()} saving={false} dirty />);

    fireEvent.change(screen.getByLabelText("Valor normal do site (R$)"), { target: { value: "990" } });

    expect(onChange).toHaveBeenCalledWith(expect.arrayContaining([
      expect.objectContaining({ id: "site", regularPrice: 990, promoPrice: 599 }),
    ]));
  });

  it("permite alterar o valor Black Friday do site", () => {
    const onChange = vi.fn();
    render(<CatalogEditor items={DEFAULT_CATALOG} onChange={onChange} onSave={vi.fn()} saving={false} dirty />);

    fireEvent.change(screen.getByLabelText("Valor Black Friday do site (R$)"), { target: { value: "549" } });

    expect(onChange).toHaveBeenCalledWith(expect.arrayContaining([
      expect.objectContaining({ id: "site", regularPrice: 950, promoPrice: 549 }),
    ]));
  });

  it("não oferece edição de nomes, outros serviços ou novos itens", () => {
    render(<CatalogEditor items={DEFAULT_CATALOG} onChange={vi.fn()} onSave={vi.fn()} saving={false} dirty={false} />);

    expect(screen.getAllByRole("spinbutton")).toHaveLength(2);
    expect(screen.queryByLabelText("Nome")).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /adicionar serviço/i })).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /restaurar valores/i })).not.toBeInTheDocument();
  });
});
