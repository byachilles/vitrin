import { useState } from "react"
import { Link, useParams } from "react-router-dom"
import { discountPercent, formatPrice, getProduct } from "../data/products"
import { useCart } from "../context/CartContext"

export default function ProductPage() {
  const { id } = useParams()
  const product = getProduct(id)
  if (!product) {
    return (
      <main className="missing">
        <p className="eyebrow">Ürün</p>
        <h1>Bu parça vitrinde yok.</h1>
        <Link to="/">Ana sayfaya dön</Link>
      </main>
    )
  }
  return <ProductDetail key={product.id} product={product} />
}

function ProductDetail({ product }) {
  const { addItem } = useCart()
  const [active, setActive] = useState(0)
  const [variant, setVariant] = useState(product.variant?.options[0] ?? "")
  const [note, setNote] = useState("")
  const [qty, setQty] = useState(1)
  const discount = discountPercent(product)

  function chooseVariant(option, index) {
    setVariant(option)
    if (product.syncImage) setActive(index)
  }

  function onSubmit(event) {
    event.preventDefault()
    addItem(product, { variant, note, qty })
  }

  return (
    <main className="detail">
      <p className="crumb">
        <Link to="/">Vitrin</Link>
        <span>/</span>
        <Link to={`/?kategori=${encodeURIComponent(product.category)}`}>{product.category}</Link>
      </p>
      <div className="detail-layout">
        <div className="gallery">
          <div className="thumbs" role="list">
            {product.images.map((src, index) => (
              <button
                key={src}
                type="button"
                role="listitem"
                className={index === active ? "is-active" : ""}
                aria-label={`${product.name} görsel ${index + 1}`}
                aria-pressed={index === active}
                onClick={() => setActive(index)}
              >
                <img src={src} alt="" />
              </button>
            ))}
          </div>
          <div className="stage">
            <img src={product.images[active]} alt={`${product.name}, görsel ${active + 1}`} />
            {discount > 0 && <span className="tag">-{discount}%</span>}
          </div>
        </div>

        <form className="buy" onSubmit={onSubmit}>
          <p className="eyebrow">{product.category}</p>
          <h1>{product.name}</h1>
          <p className="price large">
            <strong>{formatPrice(product.price)}</strong>
            {product.compareAt > product.price && <s>{formatPrice(product.compareAt)}</s>}
          </p>
          <p className="lede">{product.description}</p>

          {product.variant && (
            <fieldset>
              <legend>{product.variant.label}</legend>
              <div className="options">
                {product.variant.options.map((option, index) => (
                  <button
                    key={option}
                    type="button"
                    className={variant === option ? "is-active" : ""}
                    aria-pressed={variant === option}
                    onClick={() => chooseVariant(option, index)}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </fieldset>
          )}

          {product.personalization && (
            <label className="note-field">
              {product.personalization.label}
              <textarea
                value={note}
                maxLength={80}
                rows={3}
                placeholder={product.personalization.placeholder}
                onChange={(event) => setNote(event.target.value)}
              />
            </label>
          )}

          <div className="buy-row">
            <div className="stepper">
              <button type="button" onClick={() => setQty((value) => Math.max(1, value - 1))} aria-label="Adedi azalt">
                −
              </button>
              <span>{qty}</span>
              <button type="button" onClick={() => setQty((value) => Math.min(10, value + 1))} aria-label="Adedi artır">
                +
              </button>
            </div>
            <button type="submit" className="btn solid">
              Sepete Ekle
            </button>
          </div>
        </form>
      </div>
    </main>
  )
}
