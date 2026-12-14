import { useMemo } from "react"
import { Link, useSearchParams } from "react-router-dom"
import ProductCard from "../components/ProductCard"
import { categories, matchesQuery, products } from "../data/products"

export default function Home() {
  const [params] = useSearchParams()
  const query = params.get("q") ?? ""
  const kategori = params.get("kategori") ?? "Tümü"
  const activeCategory = categories.includes(kategori) ? kategori : "Tümü"

  const visible = useMemo(
    () =>
      products.filter(
        (product) =>
          (activeCategory === "Tümü" || product.category === activeCategory) &&
          matchesQuery(product, query),
      ),
    [activeCategory, query],
  )

  return (
    <main>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Yeni sezon</p>
          <h1>
            Az parça,
            <em> net biçim.</em>
          </h1>
          <p className="lede">
            Vitrin; giyim, aksesuar ve ev objelerini aynı rafta tutan küçük bir atölye seçkisidir.
            Aşağıdaki sekiz parça fiyatı, indirimi ve sepetiyle birlikte durur.
          </p>
          <div className="hero-actions">
            <a className="btn solid" href="#urunler">
              Parçaları gör
            </a>
            <Link className="btn ghost" to="/urun/yun-palto">
              Paltoyu incele
            </Link>
          </div>
        </div>
        <figure className="hero-figure">
          <img src="/products/hero.jpg" alt="Askılarda duran atölye seçkisi" />
          <figcaption>
            <span>01 — Öne çıkan</span>
            <strong>Yün Kruvaze Palto</strong>
          </figcaption>
        </figure>
      </section>

      <section className="catalog" id="urunler">
        <div className="catalog-head">
          <div>
            <p className="eyebrow">Seçki</p>
            <h2>Sekiz parça</h2>
          </div>
          <p>
            {visible.length} ürün
            {activeCategory !== "Tümü" ? ` · ${activeCategory}` : ""}
            {query.trim() ? ` · “${query.trim()}”` : ""}
          </p>
        </div>

        {visible.length === 0 ? (
          <div className="empty">
            <p>Bu filtrede gösterilecek parça yok.</p>
            <Link to="/">Filtreleri temizle</Link>
          </div>
        ) : (
          <div className="grid">
            {visible.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                index={products.findIndex((item) => item.id === product.id)}
              />
            ))}
          </div>
        )}
      </section>
    </main>
  )
}
