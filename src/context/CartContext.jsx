import { createContext, useContext, useEffect, useMemo, useState } from "react"

const CartContext = createContext(null)
const STORAGE_KEY = "vitrin-cart"

function lineKey(productId, variant, note) {
  return `${productId}|${variant}|${note}`
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
      return Array.isArray(saved) ? saved : []
    } catch {
      return []
    }
  })
  const [open, setOpen] = useState(false)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  }, [items])

  const api = useMemo(() => {
    const count = items.reduce((sum, item) => sum + item.qty, 0)
    const total = items.reduce((sum, item) => sum + item.qty * item.price, 0)

    function addItem(product, { variant = "", note = "", qty = 1 } = {}) {
      const cleanNote = note.trim()
      const key = lineKey(product.id, variant, cleanNote)
      setItems((current) => {
        const existing = current.find((item) => item.key === key)
        if (existing) {
          return current.map((item) =>
            item.key === key ? { ...item, qty: Math.min(item.qty + qty, 10) } : item,
          )
        }
        return [
          ...current,
          {
            key,
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.images[0],
            variant,
            note: cleanNote,
            qty: Math.min(qty, 10),
          },
        ]
      })
      setOpen(true)
    }

    function setQty(key, qty) {
      setItems((current) =>
        current.map((item) =>
          item.key === key ? { ...item, qty: Math.max(1, Math.min(qty, 10)) } : item,
        ),
      )
    }

    function removeItem(key) {
      setItems((current) => current.filter((item) => item.key !== key))
    }

    return { items, count, total, open, setOpen, addItem, setQty, removeItem }
  }, [items, open])

  return <CartContext.Provider value={api}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error("useCart yalnızca sepet sağlayıcısının içinde kullanılabilir.")
  return context
}
