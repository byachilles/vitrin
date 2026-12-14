import { BrowserRouter, Route, Routes } from "react-router-dom"
import CartDrawer from "./components/CartDrawer"
import Header from "./components/Header"
import { CartProvider } from "./context/CartContext"
import Home from "./pages/Home"
import ProductPage from "./pages/ProductPage"

export default function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Header />
        <CartDrawer />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/urun/:id" element={<ProductPage />} />
        </Routes>
        <footer className="site-foot">
          <strong>Vitrin</strong>
          <span>Atölye seçkisi · İstanbul</span>
        </footer>
      </BrowserRouter>
    </CartProvider>
  )
}
