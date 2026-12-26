import { Route, Routes } from "react-router-dom";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Product from "./pages/Product";
import Cart from "./pages/Cart";
import Order from "./pages/Order";
import Page404 from "./pages/Page404";
import Products from "./pages/products";
import Categories from "./pages/Categories";
import Brands from "./pages/Brands";
import Login from "./pages/Login";
import ProtectedRoutes from "./components/ProtectedRoutes";
import Admin from "./pages/admin/Admin";
import AdminLayout from "./components/AdminLayout";
import { Toaster } from "react-hot-toast";
import Checkout from "./components/Checkout";

function App() {
  return (
    <div className="p-4 mx-auto sm:max-w-xl md:max-w-2xl lg:max-w-3xl xl:max-w-6xl">
      <Navbar />
      <Routes>
        <Route element={<ProtectedRoutes />}>
          <Route path="/order" element={<Order />} />
        </Route>
        <Route path="/" element={<Home />} />
        <Route path="/product/:id" element={<Product />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/products" element={<Products />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/brands" element={<Brands />} />
        <Route path="/login" element={<Login />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route
          path="/admin/*"
          element={
            <AdminLayout>
              <Admin />
            </AdminLayout>
          }
        />
        <Route path="*" element={<Page404 />} />
      </Routes>
      <Footer />
      <Toaster position="top-right" />
    </div>
  );
}

export default App;
