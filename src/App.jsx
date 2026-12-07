import { BrowserRouter, Routes, Route } from "react-router-dom"
import { Header } from "./Component/Header"
import { SignUp } from "./Pages/SignUp"
import { Footer } from "./Component/Footer"
import { Login } from "./Pages/Login"
import { Dashboard } from "./Pages/Dashboard"
import { ProtectedRoute } from "./Pages/ProtectedRoute"
import { ProductForm } from "./Pages/ProductForm"
import { FetchData } from "./Pages/FetchData"
import { Home } from "./Pages/Home"
import { CreateCartData } from "./Pages/CreateCartData"
import { Cart } from "./Pages/Cart"
import { BuyNow } from "./Pages/BuyNow"
import OrdersPage from "./Pages/OrdersPage"
import SellerAuth from "./Pages/SellerAuth"
import SellerDashboard from "./Pages/SellerDashboard"
import { AllProduct } from "./Pages/AllProduct"

function App() {
 

  return (
    <>
    <CreateCartData>
      <BrowserRouter>
      <Routes>
        <Route path="/"  element={<><Header/><Home /><Footer/></>}/>
        <Route path="/signup"  element={<><Header/><SignUp /><Footer/></>}/>
        <Route path="/login"  element={<><Header/><Login /><Footer/></>}/>
        <Route path="/product"  element={<><Header/><ProductForm /><Footer/></>}/>
        <Route path="/fetch"  element={<><Header/><FetchData /><Footer/></>}/>
        <Route path="/cart"  element={<><Header/><Cart /><Footer/></>}/>
        <Route path="/buy"  element={<><Header/><BuyNow /><Footer/></>}/>
        <Route path="/orders"  element={<><Header/><OrdersPage /><Footer/></>}/>
        <Route path="/seller"  element={<><Header/><SellerAuth /><Footer/></>}/>
        <Route  path="/seller-dashboard" element={<SellerDashboard />}/>
        <Route  path="/alldata" element={<AllProduct />}/>
        <Route
          path="/dashboard"
          element={<>
          <Header/>
          <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
            <Footer/>
            </>
          }
        />
      </Routes>
      </BrowserRouter>
      </CreateCartData>
    </>
  )
}

export default App