import { useMemo } from "react"
import { Link, useLocation, useNavigate, useSearchParams } from "react-router-dom"
import { categories, formatPrice, matchesQuery, products } from "../data/products"
import { useCart } from "../context/CartContext"

export default function Header() {
  const { count, setOpen } = useCart()
  const navigate = useNavigate()
  const location = useLocation()
  const [params] = useSearchParams()
  const query = params.get("q") ?? ""
  const kategori = params.get("kategori") ?? "Tümü"

  const matches = useMemo(
    () => (query.trim() ? products.filter((product) => matchesQuery(product, query)) : []),
    [query],
  )

  function writeParams(nextQuery, nextCategory, { goHome = false } = {}) {
    const next = new URLSearchParams()
    if (nextQuery.trim()) next.set("q", nextQuery)
    if (nextCategory && nextCategory !== "Tümü") next.set("kategori", nextCategory)
    const search = next.toString()
    if (goHome) {
      navigate({ pathname: "/", search })
      return
    }
    navigate({ pathname: location.pathname, search }, { replace: true })
  }

  function onQueryChange(value) {
    writeParams(value, kategori)
  }

  function onCategory(category) {
    writeParams(query, category, { goHome: true })
  }

  function onSearchKeyDown(event) {
    if (event.key === "Escape") event.currentTarget.blur()
    if (event.key === "Enter" && matches[0]) {
      event.preventDefault()
      event.currentTarget.blur()
      navigate(`/urun/${matches[0].id}`)
    }
  }

  return (
    <header className="site-header">
      <div className="header-bar">
        <Link to="/" className="brand">
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 32 32" width="22" height="22">
              <path
                d="M7 25 L16 6 L25 25"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinejoin="miter"
              />
            </svg>
          </span>
          <span className="brand-name">
            <strong>Vitrin</strong>
            <small>Atölye</small>
          </span>
        </Link>

        <div className="search">
          <label className="sr-only" htmlFor="urun-ara">
            Ürün ara
          </label>
          <input
            id="urun-ara"
            type="search"
            placeholder="Ürün, kumaş veya kategori ara"
            value={query}
            autoComplete="off"
            onChange={(event) => onQueryChange(event.target.value)}
            onKeyDown={onSearchKeyDown}
          />
          {query.trim().length > 0 && (
            <div className="search-panel" onMouseDown={(event) => event.preventDefault()}>
              {matches.length === 0 ? (
                <p className="search-empty">Bu aramayla eşleşen ürün yok.</p>
              ) : (
                <ul>
                  {matches.map((product) => (
                    <li key={product.id}>
                      <Link to={`/urun/${product.id}`}>
                        <img src={product.images[0]} alt="" />
                        <span>
                          <strong>{product.name}</strong>
                          <em>{product.category}</em>
                        </span>
                        <b>{formatPrice(product.price)}</b>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>

        <nav className="cats" aria-label="Kategoriler">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={kategori === category ? "is-active" : ""}
              aria-pressed={kategori === category}
              onClick={() => onCategory(category)}
            >
              {category}
            </button>
          ))}
        </nav>

        <button type="button" className="cart-btn" onClick={() => setOpen(true)}>
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
            <path
              d="M6 7h12l-1 12H7L6 7z"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
            />
            <path
              d="M9 7V6a3 3 0 0 1 6 0v1"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
            />
          </svg>
          <span>Sepet</span>
          <em>{count}</em>
        </button>
      </div>
    </header>
  )
}
