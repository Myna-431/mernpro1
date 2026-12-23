
import { useState, useEffect } from "react"
import { useParams, useNavigate } from "react-router-dom"
import axios from "axios"
import "./Home.css"
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000"

const priceByCategory = {
  bag: [799, 999, 1199, 1399, 1599, 1899],
  lavie: [799, 999, 1199, 1399, 1599, 1899],
  heels: [899, 1099, 1299, 1499, 1699, 1999],
  shoe: [999, 1299, 1499, 1799, 1999, 2499],
  watch: [1499, 1999, 2499, 2999, 3499, 3999],
  headset: [999, 1299, 1499, 1799, 1999, 2499],
  waterbottle: [299, 399, 499, 599, 699, 799],
  mobile: [12999, 15999, 18999, 21999, 24999, 29999],
  laptop: [34999, 39999, 44999, 49999, 54999, 59999],
  men: [799, 999, 1299, 1499, 1799, 1999],
  women: [899, 1199, 1499, 1699, 1999, 2299],
  kids: [499, 599, 699, 799, 899, 999],
  accessories: [499, 699, 999, 1299, 1499, 1999],
}
const defaultPrices = [699, 899, 1099, 1299, 1499, 1799]

const Category = () => {
  const { categoryName } = useParams()
  const navigate = useNavigate()
  const [items, setItems] = useState([])

  useEffect(() => {
    const url = categoryName
      ? `${API_URL}/products/${categoryName}`
      : `${API_URL}/handsubmit`

    const extraUrls = {
      bag: "https://dummyjson.com/products/category/womens-bags",
      lavie: "https://dummyjson.com/products/category/womens-bags",
      heels: "https://dummyjson.com/products/category/womens-shoes",
      shoe: "https://dummyjson.com/products/category/mens-shoes",
      laptop: "https://dummyjson.com/products/category/laptops",
      mobile: "https://dummyjson.com/products/category/smartphones",
      watch: "https://dummyjson.com/products/category/mens-watches",
      headset: "https://dummyjson.com/products/search?q=headphones",
      waterbottle: "https://dummyjson.com/products/search?q=bottle",
      men: "https://dummyjson.com/products/category/mens-shirts",
      women: "https://dummyjson.com/products/category/womens-dresses",
      kids: "https://dummyjson.com/products/category/tops",
      accessories: "https://dummyjson.com/products/category/sunglasses",
    }

    axios.get(url).then((res) => {
      const productKey = (res.data[0]?.productname || "").toLowerCase()
      const catKey = (categoryName || "").toLowerCase()
      const extraUrl =
        extraUrls[productKey] ||
        extraUrls[catKey] ||
        (categoryName ? `https://dummyjson.com/products/search?q=${categoryName}` : null)

      if (extraUrl) {
        axios
          .get(extraUrl)
          .then((extraRes) => {
            const tempItems = []
            const seen = new Set(res.data.map((item) => item.image))

            const priceList = priceByCategory[productKey] || priceByCategory[catKey] || defaultPrices
            for (const p of extraRes.data.products) {
              const imgs = p.thumbnail ? [p.thumbnail, ...(p.images || [])] : (p.images || [])
              for (const img of imgs) {
                if (img && !seen.has(img)) {
                  seen.add(img)
                  tempItems.push({
                    _id: `temp-${p.id}-${tempItems.length}`,
                    productname: p.title,
                    price: priceList[tempItems.length % priceList.length],
                    image: img,
                  })
                }
              }
            }

            const combined = [...res.data, ...tempItems]
            let idx = 0
            while (combined.length > 0 && combined.length < 6) {
              const base = combined[idx % combined.length]
              combined.push({ ...base, _id: `fill-${combined.length}` })
              idx++
            }
            setItems(combined.slice(0, 6))
          })
          .catch(() => setItems(res.data))
      } else {
        setItems(res.data)
      }
    })
  }, [categoryName])

  return (
    <div>
      <h2 style={{ textAlign: "center", marginTop: "20px" }}>
        {categoryName || "All Products"}
      </h2>

      {items.length === 0 ? (
        <p style={{ textAlign: "center", marginTop: "20px" }}>
          No products found.
        </p>
      ) : (
        <div className="homecontainer">
          {items.map((item) => (
            <div className="itemcontainer" key={item._id}>
              <img src={item.image} alt={item.productname} />
              <p className="price-text">₹{item.price}</p>
              <div className="btn-group">
                <button
                  className="cart-btn"
                  onClick={() => {
                    const saved = JSON.parse(localStorage.getItem("wishlist") || "[]")
                    if (!saved.some((w) => w._id === item._id)) {
                      saved.push(item)
                      localStorage.setItem("wishlist", JSON.stringify(saved))
                    }
                    navigate("/wishlist")
                  }}
                >
                  Add to Cart
                </button>
                <button
                  className="view-btn"
                  onClick={() => {
                    localStorage.setItem("selectedProduct", JSON.stringify(item))
                    navigate("/shop", { state: { product: item } })
                  }}
                >
                  Buy Now
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Category