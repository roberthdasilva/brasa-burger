import { useEffect, useMemo, useRef, useState } from "react";
import {
  Flame,
  ShoppingBag,
  Search,
  Plus,
  Leaf,
  Menu,
  X,
  MapPin,
  Clock3,
  Bike,
  Beef,
  SlidersHorizontal,
  ArrowUpRight,
  Check,
  UtensilsCrossed,
} from "lucide-react";
import { PRODUCTS, CATEGORIES, type Product } from "./data/products";
import { STORE } from "./data/config";
import {
  addItem,
  restoreCart,
  money,
  subtotal,
  itemCount,
  normalizeSearch,
  type CartItem,
} from "./lib/order";
import { ProductModal } from "./components/ProductModal";
import { CartModal } from "./components/CartModal";
function Photo({
  product,
  priority = false,
}: {
  product: Product;
  priority?: boolean;
}) {
  return (
    <img
      src={`/images/${product.image}-480.webp`}
      srcSet={`/images/${product.image}-480.webp 480w, /images/${product.image}-800.webp 800w`}
      sizes="(max-width:600px) 90vw, (max-width:1000px) 45vw, 30vw"
      alt={product.alt}
      width="800"
      height="800"
      loading={priority ? "eager" : "lazy"}
      decoding="async"
    />
  );
}
function Brand() {
  return (
    <span className="brand">
      <Flame className="brand-flame" size={34} strokeWidth={1.8} />
      <span>
        <strong>
          BRASA<span>®</span>
        </strong>
        <small>BURGER · FEITO NO FOGO</small>
      </span>
    </span>
  );
}
function ProductCard({
  product,
  onSelect,
  onAdd,
}: {
  product: Product;
  onSelect: (p: Product) => void;
  onAdd: (item: CartItem) => void;
}) {
  return (
    <article className="product-card">
      <button
        className="product-image"
        aria-label={`Ver ${product.name}`}
        onClick={() => onSelect(product)}
      >
        <Photo product={product} />
        {product.badge && (
          <span
            className={`product-badge ${product.vegetarian ? "green" : ""}`}
          >
            {product.vegetarian && <Leaf size={12} />} {product.badge}
          </span>
        )}
      </button>
      <div className="product-body">
        <div className="product-category">
          {product.category}
          {product.vegetarian && (
            <span title="Vegetariano">
              <Leaf size={14} aria-label="Vegetariano" />
            </span>
          )}
        </div>
        <button className="product-name" onClick={() => onSelect(product)}>
          <h3>{product.name}</h3>
        </button>
        <p>{product.description}</p>
        <div className="product-footer">
          <strong>{money(product.price)}</strong>
          <button
            className="add-button"
            onClick={() =>
              product.category === "Hambúrgueres"
                ? onSelect(product)
                : onAdd({
                    key: JSON.stringify([product.id, [], ""]),
                    productId: product.id,
                    extras: [],
                    note: "",
                    quantity: 1,
                  })
            }
            aria-label={`Adicionar ${product.name}`}
          >
            <Plus size={17} />
            <span>Adicionar</span>
          </button>
        </div>
      </div>
    </article>
  );
}
export default function App() {
  const [cart, setCart] = useState<CartItem[]>(() => {
      try {
        return restoreCart(localStorage.getItem(STORE.cartKey));
      } catch {
        return [];
      }
    }),
    [selected, setSelected] = useState<Product | null>(null),
    [cartOpen, setCartOpen] = useState(false),
    [menuOpen, setMenuOpen] = useState(false),
    [category, setCategory] = useState("Todos"),
    [vegetarian, setVegetarian] = useState(false),
    [query, setQuery] = useState(""),
    [toast, setToast] = useState(""),
    [storageError, setStorageError] = useState(false);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => {
    try {
      localStorage.setItem(STORE.cartKey, JSON.stringify(cart));
      setStorageError(false);
    } catch {
      setStorageError(true);
    }
  }, [cart]);
  useEffect(
    () => () => {
      if (toastTimer.current) clearTimeout(toastTimer.current);
    },
    [],
  );
  const count = itemCount(cart),
    cartSubtotal = subtotal(cart);
  function add(item: CartItem) {
    const existing = cart.find((i) => i.key === item.key);
    if (existing && existing.quantity >= 20) {
      announce("Limite de 20 unidades por combinação.");
      return;
    }
    setCart((items) => addItem(items, item));
    announce(`${findName(item.productId)} adicionado à sacola.`);
  }
  function announce(message: string) {
    setToast(message);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(""), 3500);
  }
  const filtered = useMemo(
    () =>
      PRODUCTS.filter(
        (p) =>
          (category === "Todos" || p.category === category) &&
          (!vegetarian || p.vegetarian) &&
          normalizeSearch(p.name).includes(normalizeSearch(query)),
      ),
    [category, vegetarian, query],
  );
  function closeMenu() {
    setMenuOpen(false);
  }
  return (
    <>
      <a className="skip-link" href="#cardapio">
        Pular para o cardápio
      </a>
      <header className="site-header">
        <div className="container header-inner">
          <a
            className="brand-link"
            href="#inicio"
            aria-label="BRASA Burger, início"
            onClick={closeMenu}
          >
            <Brand />
          </a>
          <nav
            className={menuOpen ? "main-nav open" : "main-nav"}
            id="main-nav"
            aria-label="Principal"
          >
            <a href="#cardapio" onClick={closeMenu}>
              Cardápio
            </a>
            <a href="#sobre" onClick={closeMenu}>
              Nossa brasa
            </a>
            <a href="#onde" onClick={closeMenu}>
              Onde encontrar
            </a>
          </nav>
          <div className="header-actions">
            <span className="header-location">
              <MapPin size={14} /> Fortaleza, CE
            </span>
            <button
              className="header-cart"
              onClick={() => {
                closeMenu();
                setCartOpen(true);
              }}
              aria-label={`Abrir sacola, ${count} ${count === 1 ? "item" : "itens"}`}
            >
              <ShoppingBag size={19} />
              <span>Sacola</span>
              <strong>{count}</strong>
            </button>
            <button
              className="menu-button icon-btn"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-controls="main-nav"
              aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
              onKeyDown={(e) => {
                if (e.key === "Escape") closeMenu();
              }}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>
      <main>
        <section id="inicio" className="hero">
          <div className="hero-photo">
            <img
              src="/images/hero-1440.webp"
              srcSet="/images/hero-800.webp 800w, /images/hero-1440.webp 1440w"
              sizes="100vw"
              alt="Hambúrguer de carne na brasa com cheddar, bacon e cebola caramelizada, com batatas fritas ao lado."
              fetchPriority="high"
              width="1536"
              height="1024"
            />
          </div>
          <div className="container hero-inner">
            <div className="hero-copy">
              <span className="eyebrow hero-eyebrow">
                <span />
                Grelha quente. Ingrediente de verdade.
              </span>
              <h1>
                Fogo na grelha.
                <br />
                <em>
                  Sabor de
                  <br className="desktop-break" /> verdade.
                </em>
              </h1>
              <p>
                Carne na brasa, pão macio e combinações sem medo de ter sabor.
                Aqui, o seu burger sai do fogo e vai direto para a vontade.
              </p>
              <div className="hero-actions">
                <a className="btn" href="#cardapio">
                  Ver cardápio <UtensilsCrossed size={18} />
                </a>
                <span>
                  Seu próximo favorito
                  <br />
                  está na grelha.
                </span>
              </div>
            </div>
            <div className="hero-stamp" aria-label="Feito na brasa">
              <Flame size={23} />
              <span>
                Fogo de verdade.
                <br />
                <strong>Sabor sem atalhos.</strong>
              </span>
            </div>
            <div className="hero-caption">
              <span>O da foto</span>
              <strong>Bacon em Chamas</strong>
              <span>180 g de carne. Bacon crocante.</span>
            </div>
          </div>
          <div className="hero-bottom">
            <div className="container">
              <span>
                <Beef size={20} />
                Burger feito na grelha
              </span>
              <span>
                <SlidersHorizontal size={20} />
                Do seu jeito, sem complicar
              </span>
              <span>
                <Bike size={20} />
                Entrega ou retirada
              </span>
            </div>
          </div>
        </section>
        <section className="section container favorites">
          <div className="section-heading">
            <div>
              <span className="eyebrow orange">Favoritos da grelha</span>
              <h2>
                Os mais pedidos.
                <br />
                <em>Por bons motivos.</em>
              </h2>
            </div>
            <p>
              Três jeitos de começar bem.
              <br />
              Qual deles vai ser o seu?
            </p>
          </div>
          <div className="product-grid featured-grid">
            {PRODUCTS.filter((p) => p.featured).map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                onSelect={setSelected}
                onAdd={add}
              />
            ))}
          </div>
        </section>
        <section id="cardapio" className="menu-section section">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="eyebrow orange">
                  Escolha sua próxima brasa
                </span>
                <h2>
                  Cardápio <em>sem enrolação.</em>
                </h2>
              </div>
              <div className="menu-note">
                <Flame size={16} />
                <span>Feito para matar a vontade.</span>
              </div>
            </div>
            <div className="menu-tools">
              <div
                className="category-tabs"
                role="group"
                aria-label="Filtrar por categoria"
              >
                {["Todos", ...CATEGORIES].map((c) => (
                  <button
                    key={c}
                    aria-pressed={category === c}
                    onClick={() => setCategory(c)}
                  >
                    {c}
                  </button>
                ))}
              </div>
              <label className="search-box">
                <Search size={18} />
                <span className="sr-only">Buscar produto pelo nome</span>
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Qual é a sua fome?"
                />
                {query && (
                  <button
                    aria-label="Limpar busca"
                    onClick={() => setQuery("")}
                  >
                    <X size={16} />
                  </button>
                )}
              </label>
            </div>
            <div className="menu-meta">
              <p aria-live="polite">
                {filtered.length}{" "}
                {filtered.length === 1
                  ? "opção para sua fome"
                  : "opções para sua fome"}
              </p>
              <button
                className="veggie-toggle"
                aria-pressed={vegetarian}
                onClick={() => setVegetarian((v) => !v)}
              >
                <Leaf size={16} />
                <span>Vegetarianos</span>
                <span className="toggle-track">
                  <span />
                </span>
              </button>
            </div>
            {filtered.length ? (
              <div className="product-grid">
                {filtered.map((p) => (
                  <ProductCard
                    key={p.id}
                    product={p}
                    onSelect={setSelected}
                    onAdd={add}
                  />
                ))}
              </div>
            ) : (
              <div className="no-results">
                <Search size={38} />
                <h3>
                  Essa combinação ainda não
                  <br />
                  chegou à nossa grelha.
                </h3>
                <p>
                  Tente outro nome ou limpe os filtros para ver o cardápio
                  completo.
                </p>
                <button
                  className="btn secondary"
                  onClick={() => {
                    setQuery("");
                    setCategory("Todos");
                    setVegetarian(false);
                  }}
                >
                  Mostrar todo o cardápio
                </button>
              </div>
            )}
            <p className="menu-footnote">
              Vegetariano não significa vegano. Adicionais de carne e bacon não
              estão disponíveis no burger vegetariano.
            </p>
          </div>
        </section>
        <section id="sobre" className="about section">
          <div className="container about-grid">
            <div className="about-photo">
              <img
                src="/images/bacon-800.webp"
                alt="Bacon em Chamas com cheddar derretido e bacon crocante, fotografado sob luz quente."
                width="800"
                height="800"
                loading="lazy"
              />
              <span className="photo-tag">
                <Flame size={18} />A nossa receita começa no fogo.
              </span>
            </div>
            <div className="about-copy">
              <span className="eyebrow orange">Prazer, a gente é a BRASA.</span>
              <h2>
                Tem coisa que
                <br />
                só o fogo
                <br />
                <em>sabe fazer.</em>
              </h2>
              <p>
                A BRASA nasceu de uma vontade simples: fazer um hambúrguer que
                dá vontade de comer de novo. Carne no ponto da grelha, pão macio
                e ingredientes que combinam de verdade.
              </p>
              <p>
                Sem ingredientes de nome difícil. Sem pressa na escolha. Só uma
                boa brasa e um burger feito do seu jeito.
              </p>
              <a className="text-link" href="#cardapio">
                Encontre a sua combinação <ArrowUpRight size={17} />
              </a>
            </div>
          </div>
        </section>
        <section id="onde" className="visit section">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="eyebrow orange">Perto da sua fome</span>
                <h2>
                  Chega junto.
                  <br />
                  <em>Ou a gente chega aí.</em>
                </h2>
              </div>
              <a className="btn" href="#cardapio">
                Montar meu pedido <ShoppingBag size={18} />
              </a>
            </div>
            <div className="visit-grid">
              <article>
                <Clock3 size={25} />
                <h3>Hora de acender</h3>
                <p>{STORE.hours}.</p>
                <small>Segunda-feira: grelha descansando.</small>
              </article>
              <article>
                <MapPin size={25} />
                <h3>Nosso canto</h3>
                <p>{STORE.address}.</p>
                <small>{STORE.addressNote}</small>
              </article>
              <article>
                <Bike size={25} />
                <h3>A brasa vai até você</h3>
                <p>{STORE.deliveryArea}.</p>
                <small>
                  Entrega: {money(STORE.deliveryFee)} · Retirada grátis.
                </small>
              </article>
            </div>
          </div>
        </section>
      </main>
      <footer>
        <div className="container">
          <div className="footer-top">
            <a href="#inicio" aria-label="BRASA Burger, início">
              <Brand />
            </a>
            <p>
              Fogo na grelha.
              <br />
              Sabor na memória.
            </p>
            <a href="#cardapio">
              Voltar ao cardápio <ArrowUpRight size={17} />
            </a>
          </div>
          <div className="footer-bottom">
            <p>
              © {new Date().getFullYear()} BRASA Burger · Projeto demonstrativo
              de portfólio.
            </p>
            <p>
              Marca e endereço fictícios. Fotos geradas por IA. Sem pagamento
              online.
            </p>
          </div>
        </div>
      </footer>
      {count > 0 && !cartOpen && !selected && (
        <button
          className="mobile-cart-bar"
          onClick={() => setCartOpen(true)}
          aria-label={`Ver sacola com ${count} itens, subtotal ${money(cartSubtotal)}`}
        >
          <span className="mobile-cart-count">{count}</span>
          <span>Ver minha sacola</span>
          <strong>{money(cartSubtotal)}</strong>
          <ShoppingBag size={18} />
        </button>
      )}
      <div className="toast-region" role="status" aria-live="polite">
        {toast && (
          <div className="toast">
            <Check size={18} />
            {toast}
          </div>
        )}
      </div>
      {storageError && (
        <p className="storage-warning" role="status">
          Seu navegador não permitiu salvar a sacola. Os itens continuam
          disponíveis enquanto esta página estiver aberta.
        </p>
      )}
      {selected && (
        <ProductModal
          product={selected}
          onClose={() => setSelected(null)}
          onAdd={add}
        />
      )}{" "}
      {cartOpen && (
        <CartModal
          items={cart}
          onClose={() => setCartOpen(false)}
          onQuantity={(key, quantity) =>
            setCart((items) =>
              items.map((i) =>
                i.key === key
                  ? { ...i, quantity: Math.max(1, Math.min(20, quantity)) }
                  : i,
              ),
            )
          }
          onRemove={(key) =>
            setCart((items) => items.filter((i) => i.key !== key))
          }
        />
      )}
    </>
  );
}
function findName(id: string) {
  return PRODUCTS.find((p) => p.id === id)?.name ?? "Produto";
}
