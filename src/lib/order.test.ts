import { describe, expect, it } from "vitest";
import {
  addItem,
  createItem,
  deliveryFee,
  orderMessage,
  restoreCart,
  subtotal,
  total,
  unitPrice,
  normalizeSearch,
  type Customer,
} from "./order";
const customer: Customer = {
  name: "Cliente de teste",
  method: "delivery",
  street: "Rua de Teste",
  number: "120",
  neighborhood: "Varjota",
  complement: "Apto 2",
  note: "Interfone 2",
};
describe("Cálculos e composição do pedido", () => {
  it("calcula extras por unidade e multiplica pela quantidade em centavos", () => {
    const item = createItem("classico", ["bacon", "cheddar"], "Sem picles", 2);
    expect(unitPrice(item)).toBe(3890);
    expect(subtotal([item])).toBe(7780);
    expect(total([item], "delivery")).toBe(8570);
    expect(total([item], "pickup")).toBe(7780);
  });
  it("não cobra entrega em retirada ou carrinho vazio", () => {
    expect(deliveryFee([createItem("bacon", [], "", 1)], "pickup")).toBe(0);
    expect(deliveryFee([], "delivery")).toBe(0);
  });
  it("mantém combinações e observações diferentes em linhas separadas", () => {
    let cart = addItem([], createItem("classico", ["bacon"], "Sem picles", 1));
    cart = addItem(cart, createItem("classico", ["bacon"], "Sem picles", 2));
    cart = addItem(cart, createItem("classico", [], "Sem molho", 1));
    expect(cart).toHaveLength(2);
    expect(cart[0].quantity).toBe(3);
  });
  it("remove extras duplicados, desconhecidos e incompatíveis", () => {
    const veg = createItem(
      "vegetariano",
      ["bacon", "carne", "cheddar", "cheddar", "xxx"],
      "",
      1,
    );
    expect(veg.extras).toEqual(["cheddar"]);
    expect(unitPrice(veg)).toBe(3690);
    expect(createItem("fritas", ["bacon"], "", 1).extras).toEqual([]);
  });
  it("restaura apenas dados válidos e recalcula os preços do catálogo", () => {
    const raw = JSON.stringify([
      { ...createItem("bacon", ["cheddar"], "Sem cebola", 2), price: 1 },
      { productId: "inexistente", quantity: 1, extras: [], note: "" },
      { productId: "classico", quantity: -3, extras: [], note: "" },
    ]);
    const restored = restoreCart(raw);
    expect(restored).toHaveLength(1);
    expect(subtotal(restored)).toBe(8180);
    expect(restoreCart("{")).toEqual([]);
    expect(restoreCart("{}")).toEqual([]);
  });
  it("limita quantidades e combinações persistidas para evitar totais inválidos", () => {
    expect(createItem("classico", [], "", 999).quantity).toBe(20);
    expect(createItem("classico", [], "", Number.NaN).quantity).toBe(1);
    expect(
      addItem(
        [createItem("classico", [], "", 19)],
        createItem("classico", [], "", 5),
      )[0].quantity,
    ).toBe(20);
  });
  it("gera resumo de entrega com extras, endereço e todos os valores", () => {
    const text = orderMessage(
      [createItem("classico", ["bacon"], "Sem picles", 2)],
      customer,
    ).replace(/\u00a0/g, " ");
    expect(text).toContain("2x Brasa Clássico");
    expect(text).toContain("Rua de Teste, 120");
    expect(text).toContain("Bacon crocante");
    expect(text).toContain("Sem picles");
    expect(text).toContain("R$ 69,80");
    expect(text).toContain("R$ 7,90");
    expect(text).toContain("R$ 77,70");
    expect(text).toContain("Interfone 2");
  });
  it("omite endereço de entrega no resumo de retirada", () => {
    const text = orderMessage([createItem("suco", [], "", 1)], {
      ...customer,
      method: "pickup",
    }).replace(/\u00a0/g, " ");
    expect(text).not.toContain("Rua de Teste");
    expect(text).toContain("Grátis (retirada)");
    expect(text).toContain("R$ 11,90");
  });
  it("normaliza acentos e espaços da busca em português", () => {
    expect(normalizeSearch("  CLÁSSICO ")).toBe("classico");
  });
});
