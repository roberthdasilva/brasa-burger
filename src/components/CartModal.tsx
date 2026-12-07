import { useState, useRef } from "react";
import {
  ShoppingBag,
  Minus,
  Plus,
  Trash2,
  Bike,
  Store,
  Copy,
  Check,
  MessageCircle,
  ChevronLeft,
} from "lucide-react";
import { STORE, whatsappNumber } from "../data/config";
import { EXTRAS, findProduct } from "../data/products";
import {
  money,
  subtotal,
  deliveryFee,
  total,
  unitPrice,
  orderMessage,
  type CartItem,
  type Customer,
} from "../lib/order";
import { Modal } from "./Modal";
const initialCustomer: Customer = {
  name: "",
  method: "delivery",
  street: "",
  number: "",
  neighborhood: "",
  complement: "",
  note: "",
};
export function CartModal({
  items,
  onClose,
  onQuantity,
  onRemove,
}: {
  items: CartItem[];
  onClose: () => void;
  onQuantity: (key: string, quantity: number) => void;
  onRemove: (key: string) => void;
}) {
  const [customer, setCustomer] = useState<Customer>(initialCustomer),
    [summary, setSummary] = useState(""),
    [copied, setCopied] = useState(false),
    [copyError, setCopyError] = useState("");
  const summaryRef = useRef<HTMLTextAreaElement>(null);
  function field(key: keyof Customer, value: string) {
    setCustomer((c) => ({ ...c, [key]: value }));
  }
  const number = whatsappNumber();
  async function copy() {
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setCopyError("");
    } catch {
      summaryRef.current?.focus();
      summaryRef.current?.select();
      setCopyError(
        "Não foi possível copiar automaticamente. O resumo está selecionado: use a opção Copiar do seu dispositivo.",
      );
    }
  }
  return (
    <Modal
      open
      onClose={onClose}
      title={summary ? "Seu pedido, no ponto." : "Sua sacola"}
      id="cart-title"
      className="cart-modal"
    >
      {!items.length ? (
        <div className="empty-cart">
          <ShoppingBag size={48} strokeWidth={1} />
          <h3>
            A brasa está acesa.
            <br />
            Falta escolher o seu.
          </h3>
          <p>Explore o cardápio e monte uma combinação que é a sua cara.</p>
          <button
            className="btn"
            onClick={() => {
              onClose();
              document
                .querySelector("#cardapio")
                ?.scrollIntoView({
                  behavior: matchMedia("(prefers-reduced-motion: reduce)")
                    .matches
                    ? "auto"
                    : "smooth",
                });
            }}
          >
            Explorar cardápio
          </button>
        </div>
      ) : summary ? (
        <div className="summary-panel">
          <div className="summary-icon">
            <Check size={27} />
          </div>
          <h3>Confira antes de enviar.</h3>
          <p>
            {number
              ? "Seu pedido será aberto no WhatsApp para você conferir e enviar."
              : "O envio pelo WhatsApp está indisponível nesta demonstração. Você pode copiar o resumo completo abaixo."}
          </p>
          <label className="field">
            <span>Resumo do pedido</span>
            <textarea
              ref={summaryRef}
              value={summary}
              readOnly
              rows={16}
              className="order-summary"
            />
          </label>
          <p className="field-error" role="alert">
            {copyError}
          </p>
          <div className="summary-buttons">
            <button className="btn" onClick={copy}>
              {copied ? <Check size={18} /> : <Copy size={18} />}{" "}
              {copied ? "Resumo copiado" : "Copiar resumo"}
            </button>
            {number ? (
              <a
                className="btn whatsapp"
                href={`https://wa.me/${number}?text=${encodeURIComponent(summary)}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle size={18} />
                Enviar pedido pelo WhatsApp
              </a>
            ) : (
              <button className="btn secondary" disabled>
                <MessageCircle size={18} />
                Enviar pedido pelo WhatsApp
              </button>
            )}
            <button
              className="text-button"
              onClick={() => {
                setSummary("");
                setCopied(false);
              }}
            >
              <ChevronLeft size={16} />
              Voltar ao pedido
            </button>
          </div>
          <p className="demo-caption">
            Nenhum pagamento é realizado neste site. Projeto demonstrativo.
          </p>
        </div>
      ) : (
        <div className="cart-content">
          <div className="cart-items">
            {items.map((item) => {
              const product = findProduct(item.productId)!;
              return (
                <article className="cart-item" key={item.key}>
                  <img
                    src={`/images/${product.image}-480.webp`}
                    alt={product.alt}
                    width="100"
                    height="100"
                  />
                  <div className="cart-item-copy">
                    <h3>{product.name}</h3>
                    <p>{money(unitPrice(item))} por unidade</p>
                    {item.extras.length > 0 && (
                      <ul>
                        {EXTRAS.filter((e) => item.extras.includes(e.id)).map(
                          (e) => (
                            <li key={e.id}>
                              + {e.name} ({money(e.price)})
                            </li>
                          ),
                        )}
                      </ul>
                    )}
                    {item.note && (
                      <p className="item-note">Obs.: {item.note}</p>
                    )}
                    <div className="cart-item-bottom">
                      <div className="stepper small">
                        <button
                          type="button"
                          aria-label={`Diminuir ${product.name}`}
                          disabled={item.quantity === 1}
                          onClick={() =>
                            onQuantity(item.key, item.quantity - 1)
                          }
                        >
                          <Minus size={15} />
                        </button>
                        <output aria-label={`Quantidade de ${product.name}`}>
                          {item.quantity}
                        </output>
                        <button
                          type="button"
                          aria-label={`Aumentar ${product.name}`}
                          disabled={item.quantity === 20}
                          onClick={() =>
                            onQuantity(item.key, item.quantity + 1)
                          }
                        >
                          <Plus size={15} />
                        </button>
                      </div>
                      <strong>{money(unitPrice(item) * item.quantity)}</strong>
                      <button
                        className="remove-btn"
                        aria-label={`Remover ${product.name}`}
                        onClick={() => onRemove(item.key)}
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const form = e.currentTarget;
              const name = form.elements.namedItem(
                "customerName",
              ) as HTMLInputElement;
              name.setCustomValidity(
                customer.name.trim().length < 2
                  ? "Informe seu nome com pelo menos dois caracteres."
                  : "",
              );
              if (!form.reportValidity()) return;
              setSummary(orderMessage(items, customer));
            }}
          >
            <fieldset className="fulfillment">
              <legend>Como vai ser?</legend>
              <div className="fulfillment-options">
                <label
                  className={customer.method === "delivery" ? "selected" : ""}
                >
                  <input
                    type="radio"
                    name="method"
                    checked={customer.method === "delivery"}
                    onChange={() => field("method", "delivery")}
                  />
                  <Bike size={22} />
                  <span>
                    <strong>Receber em casa</strong>
                    <small>Taxa de {money(STORE.deliveryFee)}</small>
                  </span>
                </label>
                <label
                  className={customer.method === "pickup" ? "selected" : ""}
                >
                  <input
                    type="radio"
                    name="method"
                    checked={customer.method === "pickup"}
                    onChange={() => field("method", "pickup")}
                  />
                  <Store size={22} />
                  <span>
                    <strong>Retirar no balcão</strong>
                    <small>Sem taxa</small>
                  </span>
                </label>
              </div>
            </fieldset>
            <label className="field">
              <span>Seu nome *</span>
              <input
                name="customerName"
                value={customer.name}
                onChange={(e) => {
                  e.target.setCustomValidity("");
                  field("name", e.target.value);
                }}
                autoComplete="name"
                required
                minLength={2}
                maxLength={80}
                placeholder="Como podemos chamar você?"
              />
            </label>
            {customer.method === "delivery" ? (
              <div className="address-fields">
                <div className="field-grid">
                  <label className="field">
                    <span>Rua ou avenida *</span>
                    <input
                      value={customer.street}
                      onChange={(e) => field("street", e.target.value)}
                      autoComplete="address-line1"
                      required
                      pattern=".*\S.*"
                      maxLength={150}
                      placeholder="Nome da rua"
                    />
                  </label>
                  <label className="field number-field">
                    <span>Número *</span>
                    <input
                      value={customer.number}
                      onChange={(e) => field("number", e.target.value)}
                      required
                      pattern=".*\S.*"
                      maxLength={20}
                      placeholder="123 ou s/n"
                    />
                  </label>
                </div>
                <label className="field">
                  <span>Bairro *</span>
                  <select
                    value={customer.neighborhood}
                    onChange={(e) => field("neighborhood", e.target.value)}
                    required
                  >
                    <option value="">Escolha um bairro atendido</option>
                    {["Varjota", "Meireles", "Aldeota", "Cocó"].map((n) => (
                      <option key={n}>{n}</option>
                    ))}
                  </select>
                </label>
                <label className="field">
                  <span>
                    Complemento <small>Opcional</small>
                  </span>
                  <input
                    value={customer.complement}
                    onChange={(e) => field("complement", e.target.value)}
                    autoComplete="address-line2"
                    maxLength={120}
                    placeholder="Apartamento, bloco, ponto de referência..."
                  />
                </label>
              </div>
            ) : (
              <div className="pickup-info">
                <Store size={20} />
                <p>
                  <strong>Retire na BRASA</strong>
                  {STORE.address}
                  <small>{STORE.addressNote}</small>
                </p>
              </div>
            )}
            <label className="field">
              <span>
                Observações do pedido <small>Opcional</small>
              </span>
              <textarea
                value={customer.note}
                onChange={(e) => field("note", e.target.value)}
                maxLength={500}
                rows={2}
                placeholder="Algum detalhe sobre a entrega ou retirada?"
              />
            </label>
            <dl className="totals">
              <div>
                <dt>Subtotal</dt>
                <dd>{money(subtotal(items))}</dd>
              </div>
              <div>
                <dt>
                  {customer.method === "pickup"
                    ? "Retirada no balcão"
                    : "Taxa de entrega"}
                </dt>
                <dd>
                  {customer.method === "pickup"
                    ? "Grátis"
                    : money(deliveryFee(items, customer.method))}
                </dd>
              </div>
              <div className="grand-total">
                <dt>Total</dt>
                <dd>{money(total(items, customer.method))}</dd>
              </div>
            </dl>
            <button className="btn checkout-btn" type="submit">
              Revisar pedido <span>{money(total(items, customer.method))}</span>
            </button>
            <p className="demo-caption">
              Revise o resumo e finalize pelo WhatsApp, quando disponível. Sem
              pagamento online.
            </p>
          </form>
        </div>
      )}
    </Modal>
  );
}
