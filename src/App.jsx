import { Routes, Route } from "react-router-dom"
import { Toaster } from "react-hot-toast";
import Layout from "./layout/Layout.jsx"
import ProtectedRoute from "./routes/ProtectedRoute.jsx"
import Home from './pages/Home.jsx'
import Products from "./pages/Products.jsx"

import Contact from "./pages/Contact.jsx"
import Cart from "./components/cart/Cart.jsx"
import Login from "./pages/Login.jsx"
import Register from "./pages/Register.jsx"
import NotFound from "./pages/NotFound.jsx"
import Favorite from "./pages/Favorite.jsx"
import Orders from "./pages/Orders.jsx"
import ForgetPassword from "./pages/Forgetpassword.jsx"
import ResetPassword from "./pages/ResetPassword.jsx"
import ResetnewPassword from './pages/resetnewPassword';
import Productdetails from "./components/product details/productdetails.jsx"
import GuestRoute from "./routes/GuestRoute.jsx"
import Checkout from "./pages/Checkout.jsx";

import Brand from "./pages/Brand.jsx";
function App() {
  return (
    <>
      <Toaster position="top-right" />

      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="home" element={<Home />} />
          <Route path="products" element={<Products />} />
          <Route path="brand" element={<Brand/>} />
          <Route path="contact" element={<Contact />} />

          <Route path="cart" element={
            <ProtectedRoute>
              <Cart />
            </ProtectedRoute>
          } />

          <Route path="favorite" element={
            <ProtectedRoute>
              <Favorite />
            </ProtectedRoute>
          } />

          <Route path="allorders" element={
            <ProtectedRoute>
              <Orders />
            </ProtectedRoute>
          } /> 
          <Route path="Checkout/:id" element={
            <ProtectedRoute>
              <Checkout/>
            </ProtectedRoute>
          } /> 
          <Route path="login" element={
  <GuestRoute>
    <Login />
  </GuestRoute>
} />

<Route path="register" element={
  <GuestRoute>
    <Register />
  </GuestRoute>
} />
          <Route path="forgetpassword" element={<ForgetPassword/>}/>
          <Route path="resetpassword" element={<ResetPassword/>}/>
          <Route path="resetnewPassword" element={<ResetnewPassword/>}/>
          <Route path="productdetails/:id" element={<Productdetails/>}/>
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  )
}

export default App