import './Header.css'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import SearchIcon from '@mui/icons-material/Search'
import PersonIcon from '@mui/icons-material/Person'
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder'
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined'

const Header = () => {
  const [searchText, setSearchText] = useState('')
  const navigate = useNavigate()

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchText.trim()) {
      navigate(`/category/${searchText.trim()}`)
      setSearchText('')
    }
  }

  return (
    <>
    <div className='scroll-container'>
        <marquee> Free shipping. Easy Exchange Available.200/- Advance Required For Confirmation
</marquee>
    </div>
    <div className='header-container'>
        <Link to="/" className='logo'>
            <svg width="38" height="38" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="szGrad" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#ff6b6b" />
                  <stop offset="100%" stopColor="#feca57" />
                </linearGradient>
              </defs>
              <rect x="4" y="11" width="32" height="25" rx="6" fill="url(#szGrad)" />
              <path d="M13 11V9C13 5.13401 16.134 2 20 2C23.866 2 27 5.13401 27 9V11" stroke="#fff" strokeWidth="2.8" strokeLinecap="round" />
              <text x="20" y="28" textAnchor="middle" fill="#111" fontSize="13" fontWeight="900" fontFamily="sans-serif">BZ</text>
            </svg>
            <span className='logo-text'>BUY<span>ZELO</span></span>
        </Link>
        <div className='menu'>
            <Link to="/">HOME</Link>
            <Link to="/shop">SHOP</Link>
            <Link to="/category">CATEGORY</Link>
        </div>
        <form className='search-bar' onSubmit={handleSearch}>
            <input
              type="text"
              placeholder="Search products..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
            />
            <button type="submit" aria-label="Search">
              <SearchIcon style={{ fontSize: '20px', color: '#111' }} />
            </button>
        </form>
        <div className='icons'>
            <PersonIcon
              onClick={() => navigate('/login')}
              style={{ color: 'white', cursor: 'pointer' }}
            />
            <FavoriteBorderIcon
              onClick={() => navigate('/wishlist')}
              style={{ color: 'white', cursor: 'pointer' }}
            />
            <ShoppingBagOutlinedIcon
              onClick={() => navigate('/shop')}
              style={{ color: 'white', cursor: 'pointer' }}
            />
            <Link style={{color:"white",textDecoration:"none",fontSize:"17px",fontWeight:900}} to='/addpro'>+</Link>
        </div>
    </div>
    </>
  )
}

export default Header