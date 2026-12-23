import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import axios from "axios"
import AppsIcon from "@mui/icons-material/Apps"
import ManIcon from "@mui/icons-material/Man"
import WomanIcon from "@mui/icons-material/Woman"
import ChildCareIcon from "@mui/icons-material/ChildCare"
import WatchIcon from "@mui/icons-material/Watch"
import "./Home.css"
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000"

const priceMap = {
  Men: [799, 999, 1299, 1499, 1799, 1999],
  Women: [899, 1199, 1499, 1699, 1999, 2299],
  Kids: [499, 599, 699, 799, 899, 999],
  Accessories: [499, 699, 999, 1299, 1499, 1999],
}
const categories = [
  { name: "All", icon: <AppsIcon fontSize="small" /> },
  { name: "Men", icon: <ManIcon fontSize="small" /> },
  { name: "Women", icon: <WomanIcon fontSize="small" /> },
  { name: "Kids", icon: <ChildCareIcon fontSize="small" /> },
  { name: "Accessories", icon: <WatchIcon fontSize="small" /> },
]

const categoryUrls = {
  Men: [
    "https://dummyjson.com/products/category/mens-shirts",
    "https://dummyjson.com/products/category/mens-shoes",
    "https://dummyjson.com/products/category/mens-watches",
  ],
  Women: [
    "https://dummyjson.com/products/category/womens-dresses",
    "https://dummyjson.com/products/category/womens-shoes",
    "https://dummyjson.com/products/category/womens-bags",
  ],
  Kids: [
    "https://dummyjson.com/products/category/tops",
    "https://dummyjson.com/products/category/sports-accessories",
  ],
  Accessories: [
    "https://dummyjson.com/products/category/sunglasses",
    "https://dummyjson.com/products/category/womens-jewellery",
    "https://dummyjson.com/products/category/mens-watches",
  ],
}

const Home = () => {
  const [allProducts, setAllProducts] = useState([])
  const [homepage, sethomepage] = useState([])
  const [selectedCategory, setSelectedCategory] = useState("All")
  const navigate = useNavigate()

  useEffect(() => {
    axios.get(`${API_URL}/handsubmit`).then((res) => {
      setAllProducts(res.data)
      sethomepage(res.data)
    })
  }, [])

  const handleCategoryClick = (cat) => {
    setSelectedCategory(cat)
    if (cat === "All") {
      sethomepage(allProducts)
      return
    }

    const dbMatches = allProducts.filter(
      (item) => item.category?.toLowerCase() === cat.toLowerCase()
    )

    Promise.all(categoryUrls[cat].map((url) => axios.get(url)))
      .then((responses) => {
        const prices = priceMap[cat] || [799, 999, 1299, 1499, 1799, 1999]
        let idx = 0
        const extra = responses.flatMap((res) =>
          res.data.products.map((p) => ({
            _id: `cat-${cat}-${p.id}`,
            productname: p.title,
            category: cat,
            price: prices[idx++ % prices.length],
            image: p.thumbnail || p.images?.[0],
          }))
        )
        sethomepage([...dbMatches, ...extra].slice(0, 6))
      })
      .catch(() => sethomepage(dbMatches))
  }

  return (
    <div className="home-layout">
      <div className="sidebar-column">
        <aside className="sidebar">
          <h3>Categories</h3>
          {categories.map((cat) => (
            <button
              key={cat.name}
              className={`sidebar-btn ${selectedCategory === cat.name ? "active" : ""}`}
              onClick={() => handleCategoryClick(cat.name)}
            >
              {cat.icon}
              <span>{cat.name}</span>
            </button>
          ))}
        </aside>

        <div className="sidebar-promo">
          <span className="promo-badge">LIMITED OFFER</span>
          <h4>Flat 20% OFF</h4>
          <p>Use code <strong>BUYZELO20</strong> on your first order.</p>
          <button className="promo-btn" onClick={() => handleCategoryClick("Women")}>
            Explore Deals
          </button>
        </div>

        <div className="sidebar-trust">
          <h4>Why Buyzelo?</h4>
          <p>🚚 Free Shipping</p>
          <p>🔄 7-Day Easy Exchange</p>
          <p>💵 Cash on Delivery</p>
          <p>🔒 Secure Checkout</p>
        </div>

        <div className="sidebar-tags">
          <h4>Popular Searches</h4>
          <div className="tag-list">
            {["Bag", "Shoe", "Watch", "Laptop", "Mobile"].map((tag) => (
              <button
                key={tag}
                className="tag-btn"
                onClick={() => navigate(`/category/${tag}`)}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        <div className="sidebar-trust">
          <h4>Need Help?</h4>
          <p>📞 +91 98765 43210</p>
          <p>✉️ support@buyzelo.com</p>
          <p>🕒 Mon–Sat: 9 AM – 8 PM</p>
        </div>
      </div>

      <div className="homecontainer">
        {homepage.map((i) => (
          <div className="itemcontainer" key={i._id}>
            <img src={i.image} alt={i.productname} />
            <h2>{i.productname}</h2>
            {i.price && <p className="price-text">₹{i.price}</p>}
            <div className="btn-group">
              <button
                className="cart-btn"
                onClick={() => {
                  const saved = JSON.parse(localStorage.getItem("wishlist") || "[]")
                  if (!saved.some((w) => w._id === i._id)) {
                    saved.push(i)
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
                  localStorage.setItem("selectedProduct", JSON.stringify(i))
                  navigate("/shop", { state: { product: i } })
                }}
              >
                Buy Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Home
