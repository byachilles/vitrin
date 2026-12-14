import { useEffect } from "react"
import { Link } from "react-router-dom"
import { formatPrice } from "../data/products"
import { useCart } from "../context/CartContext"

export default function CartDrawer() {
  const { items, total, open, setOpen, setQty, removeItem } = useCart()

  useEffect(() => {
    if (!open) return undefined
    function onKey(event) {
      if (event.key === "Escape") setOpen(false)
    }
    document.body.style.overflow = "hidden"
    window.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = ""
      window.removeEventListener("keydown", onKey)
    }
  }, [open, setOpen])

  return (
    <div className={open ? "drawer-root is-open" : "drawer-root"} inert={!open}>
      <button
        type="button"
        className="drawer-backdrop"
        aria-label="Sepeti kapat"
        tabIndex={open ? 0 : -1}
        onClick={() => setOpen(false)}
      />
      <aside className="drawer" role="dialog" aria-modal="true" aria-labelledby="sepet-baslik">
        <header className="drawer-head">
          <h2 id="sepet-baslik">Sepet</h2>
          <button type="button" onClick={() => setOpen(false)} aria-label="Sepeti kapat">
            Kapat
          </button>
        </header>

        {items.length === 0 ? (
          <p className="drawer-empty">Sepetiniz boş. Vitrindeki parçalardan birini ekleyebilirsiniz.</p>
        ) : (
          <ul className="drawer-list">
            {items.map((item) => (
              <li key={item.key}>
                <Link to={`/urun/${item.id}`} onClick={() => setOpen(false)}>
                  <img src={item.image} alt="" />
                </Link>
                <div className="line-copy">
                  <strong>{item.name}</strong>
                  {item.variant && <span>{item.variant}</span>}
                  {item.note && <em>“{item.note}”</em>}
                  <b>{formatPrice(item.price * item.qty)}</b>
                </div>
                <div className="line-actions">
                  <div className="stepper" aria-label={`${item.name} adedi`}>
                    <button
                      type="button"
                      onClick={() => setQty(item.key, item.qty - 1)}
                      disabled={item.qty <= 1}
                      aria-label="Adedi azalt"
                    >
                      −
                    </button>
                    <span>{item.qty}</span>
                    <button
                      type="button"
                      onClick={() => setQty(item.key, item.qty + 1)}
                      disabled={item.qty >= 10}
                      aria-label="Adedi artır"
                    >
                      +
                    </button>
                  </div>
                  <button type="button" className="text-btn" onClick={() => removeItem(item.key)}>
                    Sil
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}

        <footer className="drawer-foot">
          <div>
            <span>Toplam</span>
            <strong>{formatPrice(total)}</strong>
          </div>
          <p>Tutar, adet değiştikçe yeniden hesaplanır.</p>
        </footer>
      </aside>
    </div>
  )
}
