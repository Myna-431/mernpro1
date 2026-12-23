import { useState } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import { TextField, Button, MenuItem } from "@mui/material"
import axios from "axios"
import "./Shop.css"
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000"

const Shop = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const saved = localStorage.getItem("selectedProduct")
  const product = location.state?.product || (saved ? JSON.parse(saved) : null)

  const [qty, setQty] = useState(1)
  const [details, setDetails] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    pincode: "",
    payment: "Cash on Delivery",
  })

  const unitPrice = Number(String(product?.price || 0).replace(/,/g, "")) || 0
  const totalPrice = unitPrice * qty

  const handleChange = (e) => {
    setDetails({ ...details, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await axios.post(`${API_URL}/order`, {
        ...details,
        productname: product?.productname || "",
        price: String(totalPrice),
        image: product?.image || "",
      })
      alert("Order placed successfully!")
      setDetails({
        name: "",
        email: "",
        phone: "",
        address: "",
        city: "",
        pincode: "",
        payment: "Cash on Delivery",
      })
      setQty(1)
    } catch (err) {
      alert("Failed to place order: " + (err.response?.data?.error || err.message))
    }
  }

  return (
    <div className="shop-page">
      <Button
        variant="outlined"
        onClick={() => navigate("/")}
        style={{ color: "#111", borderColor: "#111", marginBottom: "10px" }}
      >
        ← Back to Home
      </Button>
      <h2 className="shop-title">Checkout</h2>

      <div className="shop-layout">
        <div className="shop-form-card">
          <h3>Shipping Details</h3>
          <form onSubmit={handleSubmit} className="shop-form">
            <TextField name="name" label="Full Name" value={details.name} onChange={handleChange} required fullWidth />
            <div className="shop-row">
              <TextField name="email" label="Email" type="email" value={details.email} onChange={handleChange} required fullWidth />
              <TextField name="phone" label="Phone Number" value={details.phone} onChange={handleChange} required fullWidth />
            </div>
            <TextField name="address" label="Delivery Address" multiline rows={2} value={details.address} onChange={handleChange} required fullWidth />
            <div className="shop-row">
              <TextField name="city" label="City" value={details.city} onChange={handleChange} required fullWidth />
              <TextField name="pincode" label="Pincode" value={details.pincode} onChange={handleChange} required fullWidth />
            </div>
            <TextField select name="payment" label="Payment Method" value={details.payment} onChange={handleChange} fullWidth>
              <MenuItem value="Cash on Delivery">Cash on Delivery</MenuItem>
              <MenuItem value="UPI">UPI</MenuItem>
              <MenuItem value="Card">Credit / Debit Card</MenuItem>
            </TextField>
            <Button type="submit" variant="contained" size="large" style={{ backgroundColor: "#111", marginTop: "6px" }}>
              Place Order
            </Button>
          </form>
        </div>

        <div className="shop-summary-card">
          <h3>Order Summary</h3>
          {product ? (
            <>
              <div className="summary-product">
                <img src={product.image} alt={product.productname} />
                <div>
                  <h4 style={{ margin: 0 }}>{product.productname}</h4>
                  <p style={{ margin: "4px 0", color: "#555" }}>₹{unitPrice}</p>
                  <div className="qty-box">
                    <button type="button" onClick={() => setQty(qty > 1 ? qty - 1 : 1)}>-</button>
                    <span>{qty}</span>
                    <button type="button" onClick={() => setQty(qty + 1)}>+</button>
                  </div>
                </div>
              </div>
              <div className="summary-line">
                <span>Subtotal</span>
                <span>₹{totalPrice}</span>
              </div>
              <div className="summary-line">
                <span>Shipping</span>
                <span style={{ color: "green" }}>Free</span>
              </div>
              <div className="summary-total">
                <span>Total</span>
                <span>₹{totalPrice}</span>
              </div>
            </>
          ) : (
            <p style={{ color: "#666" }}>No product selected. Click Buy Now on any product.</p>
          )}
        </div>
      </div>
    </div>
  )
}

export default Shop
