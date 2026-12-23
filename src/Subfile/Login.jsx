import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { TextField, Button, IconButton, InputAdornment } from "@mui/material"
import VisibilityIcon from "@mui/icons-material/Visibility"
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff"
import "./Login.css"

const Login = () => {
  const navigate = useNavigate()
  const [email, setEmail] = useState(sessionStorage.getItem("userEmail") || "")
  const [password, setPassword] = useState(sessionStorage.getItem("userPassword") || "")
  const [showPassword, setShowPassword] = useState(false)

  const handleLogin = (e) => {
    e.preventDefault()
    sessionStorage.setItem("userEmail", email)
    sessionStorage.setItem("userPassword", password)
    alert("Login successful!")
    navigate("/")
  }

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-banner">
          <h2 className="login-brand">
            BUY<span>ZELO</span>
          </h2>
          <h3>Welcome Back!</h3>
          <p>
            Sign in to access your wishlist, track orders, and enjoy fast
            checkout across Men, Women, Kids, and Accessories.
          </p>
        </div>

        <div className="login-form-box">
          <h2>User Login</h2>
          <p className="login-subtitle">Enter your email and password to continue</p>

          <form onSubmit={handleLogin} className="login-form">
            <TextField
              label="Email ID"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              fullWidth
            />
            <TextField
              label="Password"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              fullWidth
              slotProps={{
                input: {
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton onClick={() => setShowPassword(!showPassword)} edge="end">
                        {showPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
                      </IconButton>
                    </InputAdornment>
                  ),
                },
              }}
            />
            <Button
              type="submit"
              variant="contained"
              size="large"
              style={{ backgroundColor: "#111", padding: "10px" }}
            >
              Login
            </Button>
          </form>

          <div className="login-back">
            <Button onClick={() => navigate("/")} style={{ color: "#111" }}>
              ← Back to Home
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login
