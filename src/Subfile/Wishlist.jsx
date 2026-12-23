import { useState } from "react"
import "./Home.css"

const Wishlist = () => {
  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem("wishlist")
    return saved ? JSON.parse(saved) : []
  })

  const handleRemove = (id) => {
    const updated = wishlist.filter((item) => item._id !== id)
    setWishlist(updated)
    localStorage.setItem("wishlist", JSON.stringify(updated))
  }

  return (
    <div>
      <h2 style={{ textAlign: "center", marginTop: "20px" }}>My Wishlist</h2>
      {wishlist.length === 0 ? (
        <p style={{ textAlign: "center", marginTop: "20px" }}>
          Your wishlist is empty.
        </p>
      ) : (
        <div className="homecontainer">
          {wishlist.map((item) => (
            <div className="itemcontainer" key={item._id}>
              <img src={item.image} alt={item.productname} />
              <h2>{item.productname}</h2>
              <p className="price-text">₹{item.price}</p>
              <button
                className="view-btn"
                onClick={() => handleRemove(item._id)}
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Wishlist
