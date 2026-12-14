import { Link } from "react-router-dom"
import { discountPercent, formatPrice } from "../data/products"
import { useCart } from "../context/CartContext"

export default function ProductCard({ product, index }) {
  const { addItem } = useCart()
  const discount = discountPercent(product)
  const defaultVariant = product.variant?.options[0] ?? ""

  return (
    <article className="card">
      <Link to={`/urun/${product.id}`} className="card-link">
        <div className="card-media">
          <img src={product.images[0]} alt={product.name} />
          {discount > 0 && <span className="tag">-{discount}%</span>}
          <span className="index">{String(index + 1).padStart(2, "0")}</span>
        </div>
        <p className="eyebrow">{product.category}</p>
        <h3>{product.name}</h3>
        <p className="price">
          <strong>{formatPrice(product.price)}</strong>
          {product.compareAt > product.price && <s>{formatPrice(product.compareAt)}</s>}
        </p>
      </Link>
      <button
        type="button"
        className="add-btn"
        onClick={() => addItem(product, { variant: defaultVariant })}
      >
        Sepete Ekle
      </button>
    </article>
  )
}
