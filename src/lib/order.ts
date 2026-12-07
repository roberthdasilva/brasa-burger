import { EXTRAS, findProduct, type Product } from "../data/products";
import { STORE } from "../data/config";
export type CartItem = {
  key: string;
  productId: string;
  extras: string[];
  note: string;
  quantity: number;
};
export type Customer = {
  name: string;
  method: "delivery" | "pickup";
  street: string;
  number: string;
  neighborhood: string;
  complement: string;
  note: string;
};
export const money = (cents: number) =>
  new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(
    cents / 100,
  );
export const allowedExtras = (product: Product) =>
  product.category === "Hambúrgueres"
    ? EXTRAS.filter((e) => !product.vegetarian || e.vegetarian)
    : [];
export function unitPrice(
  item: Pick<CartItem, "productId" | "extras">,
): number {
  const product = findProduct(item.productId);
  if (!product) return 0;
  return (
    product.price +
    allowedExtras(product)
      .filter((e) => item.extras.includes(e.id))
      .reduce((sum, e) => sum + e.price, 0)
  );
}
export const itemCount = (items: CartItem[]) =>
  items.reduce((sum, i) => sum + i.quantity, 0);
export const subtotal = (items: CartItem[]) =>
  items.reduce((sum, i) => sum + unitPrice(i) * i.quantity, 0);
export const deliveryFee = (items: CartItem[], method: Customer["method"]) =>
  items.length && method === "delivery" ? STORE.deliveryFee : 0;
export const total = (items: CartItem[], method: Customer["method"]) =>
  subtotal(items) + deliveryFee(items, method);
export function createItem(
  productId: string,
  extras: string[],
  note: string,
  quantity: number,
): CartItem {
  const product = findProduct(productId);
  if (!product) throw new Error("Produto indisponível.");
  const validExtras = [...new Set(extras)]
    .filter((id) => allowedExtras(product).some((e) => e.id === id))
    .sort();
  const normalizedNote = note.trim().slice(0, 300);
  return {
    key: JSON.stringify([productId, validExtras, normalizedNote]),
    productId,
    extras: validExtras,
    note: normalizedNote,
    quantity: Math.max(1, Math.min(20, Math.floor(quantity) || 1)),
  };
}
export function addItem(items: CartItem[], item: CartItem): CartItem[] {
  const existing = items.find((i) => i.key === item.key);
  return existing
    ? items.map((i) =>
        i.key === item.key
          ? { ...i, quantity: Math.min(20, i.quantity + item.quantity) }
          : i,
      )
    : [...items, item];
}
export function restoreCart(raw: string | null): CartItem[] {
  if (!raw) return [];
  try {
    const data: unknown = JSON.parse(raw);
    if (!Array.isArray(data)) return [];
    return data.slice(0, 50).reduce<CartItem[]>((items, value) => {
      if (!value || typeof value !== "object") return items;
      const v = value as Record<string, unknown>;
      if (
        typeof v.productId !== "string" ||
        !findProduct(v.productId) ||
        !Number.isInteger(v.quantity) ||
        Number(v.quantity) < 1 ||
        !Array.isArray(v.extras) ||
        typeof v.note !== "string"
      )
        return items;
      const item = createItem(
        v.productId,
        v.extras.filter((e): e is string => typeof e === "string"),
        v.note,
        Number(v.quantity),
      );
      return addItem(items, item);
    }, []);
  } catch {
    return [];
  }
}
export function orderMessage(items: CartItem[], customer: Customer): string {
  const lines = [
    "*PEDIDO · BRASA BURGER*",
    "",
    `Cliente: ${customer.name.trim()}`,
    `Modalidade: ${customer.method === "delivery" ? "Entrega" : "Retirada no balcão"}`,
  ];
  if (customer.method === "delivery") {
    lines.push(
      `Endereço: ${customer.street.trim()}, ${customer.number.trim()}`,
      `Bairro: ${customer.neighborhood}`,
      ...(customer.complement.trim()
        ? [`Complemento: ${customer.complement.trim()}`]
        : []),
    );
  } else lines.push(`Retirada: ${STORE.address}`);
  lines.push("", "*ITENS*");
  for (const item of items) {
    const product = findProduct(item.productId)!;
    lines.push(
      `${item.quantity}x ${product.name} — ${money(unitPrice(item) * item.quantity)}`,
      `  Unitário: ${money(unitPrice(item))}`,
    );
    for (const extra of EXTRAS.filter((e) => item.extras.includes(e.id)))
      lines.push(`  + ${extra.name}: ${money(extra.price)} por unidade`);
    if (item.note) lines.push(`  Obs.: ${item.note}`);
  }
  lines.push(
    "",
    "*VALORES*",
    `Subtotal: ${money(subtotal(items))}`,
    `Taxa de entrega: ${customer.method === "pickup" ? "Grátis (retirada)" : money(deliveryFee(items, customer.method))}`,
    `*Total: ${money(total(items, customer.method))}*`,
  );
  if (customer.note.trim())
    lines.push("", `Observações gerais: ${customer.note.trim()}`);
  lines.push("", "Projeto demonstrativo. Sem pagamento online.");
  return lines.join("\n");
}
export const normalizeSearch = (text: string) =>
  text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("pt-BR")
    .trim();
