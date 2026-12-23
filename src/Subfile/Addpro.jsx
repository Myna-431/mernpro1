import { TextField, Button, Snackbar, Alert } from '@mui/material';
import './Addpro.css'
import { useState } from 'react';
import axios from 'axios';
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";
const Addpro = () => {
  const [addpro, setaddpro] = useState({
    productname: sessionStorage.getItem("productname") || "",
    category: sessionStorage.getItem("category") || "",
    price: sessionStorage.getItem("price") || "",
    discountprice: sessionStorage.getItem("discountprice") || "",
    offerpercentage: sessionStorage.getItem("offerpercentage") || "",
    rating: sessionStorage.getItem("rating") || "",
    ratingusers: sessionStorage.getItem("ratingusers") || "",
    image: sessionStorage.getItem("image") || "",
    description: sessionStorage.getItem("description") || "",
    stock: sessionStorage.getItem("stock") || "",
  })
  const [notify, setNotify] = useState({ open: false, message: "", severity: "success" })

  const handle = (e) => {
    setaddpro({ ...addpro, [e.target.name]: e.target.value })
    sessionStorage.setItem(e.target.name, e.target.value)
    console.log(addpro)
  }

  const hansub = async () => {
    try {
      const res = await axios.post(`${API_URL}/handsubmit`, addpro)
      if (res.data?.success) {
        setNotify({
          open: true,
          message: "The product details is stored!",
          severity: "success",
        })
      }
    } catch (err) {
      setNotify({
        open: true,
        message: "Failed to store product: " + (err.response?.data?.error || err.message),
        severity: "error",
      })
    }
  }
  return (
    <>
      <div className='textfield'>
        <TextField name="productname" onChange={handle} value={addpro.productname} label="productname" />
        <TextField name="category" onChange={handle} value={addpro.category} label="category" />
        <TextField name="price" onChange={handle} value={addpro.price} label="price" />
        <TextField name="discountprice" onChange={handle} value={addpro.discountprice} label="discountprice" />
        <TextField name="offerpercentage" onChange={handle} value={addpro.offerpercentage} label="offerpercentage" />

      </div>
      <div className='textfield'>
        <TextField name="rating" onChange={handle} value={addpro.rating} label="rating" />
        <TextField name="ratingusers" onChange={handle} value={addpro.ratingusers} label="ratingusers" />
        <TextField name="image" onChange={handle} value={addpro.image} label="image" />
        <TextField name="description" onChange={handle} value={addpro.description} label="description" />
        <TextField name="stock" onChange={handle} value={addpro.stock} label="stock" />

      </div>
      <div className='btn'>
        <Button variant="contained" onClick={hansub}>Add Product</Button>
      </div>
      <Snackbar
        open={notify.open}
        autoHideDuration={3000}
        onClose={() => setNotify({ ...notify, open: false })}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert
          onClose={() => setNotify({ ...notify, open: false })}
          severity={notify.severity}
          variant="filled"
        >
          {notify.message}
        </Alert>
      </Snackbar>
    </>
  )
}

export default Addpro