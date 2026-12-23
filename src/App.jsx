import Header from './Subfile/Header.jsx'
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import Home from './Subfile/Home.jsx'
import Shop from './Subfile/Shop.jsx'
import Category from './Subfile/Category.jsx'
import Addpro from './Subfile/Addpro.jsx'
import Wishlist from './Subfile/Wishlist.jsx'
import Footer from './Subfile/Footer.jsx'
import Login from './Subfile/Login.jsx'
const App = () => {
  return (
    <>
    <BrowserRouter>
    <Header/>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/shop' element={<Shop/>}/>
      <Route path='/category' element={<Category/>}/>
      <Route path='/category/:categoryName' element={<Category/>}/>
      <Route path='/addpro' element={<Addpro/>}/>
      <Route path='/wishlist' element={<Wishlist/>}/>
      <Route path='/login' element={<Login/>}/>
    </Routes>
    <Footer/>
    </BrowserRouter>

    </>
    
  )
}

export default App