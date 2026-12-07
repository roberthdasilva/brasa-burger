import { useState } from "react";
import { Plus, Minus, Leaf } from "lucide-react";
import { type Product } from "../data/products";
import {
  allowedExtras,
  createItem,
  money,
  unitPrice,
  type CartItem,
} from "../lib/order";
import { Modal } from "./Modal";
export function ProductModal({
  product,
  onClose,
  onAdd,
}: {
  product: Product;
  onClose: () => void;
  onAdd: (item: CartItem) => void;
}) {
  const [extras, setExtras] = useState<string[]>([]),
    [note, setNote] = useState(""),
    [quantity, setQuantity] = useState(1);
  const price = unitPrice({ productId: product.id, extras });
  return (
    <Modal
      open
      onClose={onClose}
      title="Do seu jeito"
      id="product-title"
      className="product-modal"
    >
      <div className="product-detail">
        <img
          className="detail-photo"
          src={`/images/${product.image}-800.webp`}
          alt={product.alt}
          width="800"
          height="800"
        />
        <div className="detail-copy">
          <div className="eyebrow">
            {product.category}
            {product.vegetarian && (
              <span className="veggie-label">
                <Leaf size={14} />
                Vegetariano
              </span>
            )}
          </div>
          <h3>{product.name}</h3>
          <p>{product.description}</p>
          <strong className="detail-price">{money(product.price)}</strong>
          {allowedExtras(product).length > 0 && (
            <fieldset className="extras">
              <legend>
                Acenda mais sabor <span>Opcional</span>
              </legend>
              {allowedExtras(product).map((extra) => (
                <label className="extra-row" key={extra.id}>
                  <input
                    type="checkbox"
                    checked={extras.includes(extra.id)}
                    onChange={() =>
                      setExtras((old) =>
                        old.includes(extra.id)
                          ? old.filter((x) => x !== extra.id)
                          : [...old, extra.id],
                      )
                    }
                  />
                  <span>{extra.name}</span>
                  <strong>+ {money(extra.price)}</strong>
                </label>
              ))}
            </fieldset>
          )}
          <label className="field">
            <span>
              Alguma observação? <small>Opcional</small>
            </span>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              maxLength={300}
              placeholder="Ex.: sem picles, molho à parte..."
              rows={3}
            />
            <small>{note.length}/300 caracteres</small>
          </label>
          <div className="product-actions">
            <div className="stepper">
              <button
                type="button"
                onClick={() => setQuantity((q) => q - 1)}
                disabled={quantity === 1}
                aria-label="Diminuir quantidade"
              >
                <Minus size={17} />
              </button>
              <output aria-label="Quantidade">{quantity}</output>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                disabled={quantity === 20}
                aria-label="Aumentar quantidade"
              >
                <Plus size={17} />
              </button>
            </div>
            <button
              className="btn"
              onClick={() => {
                onAdd(createItem(product.id, extras, note, quantity));
                onClose();
              }}
            >
              <span>Adicionar</span>
              <span>{money(price * quantity)}</span>
            </button>
          </div>
        </div>
      </div>
    </Modal>
  );
}
