import { Navigate, Route, Routes } from "react-router-dom";
import MainLayout from "./components/MainLayout";
import GuestRoute from "./routes/GuestRoute";
import UserRoute from "./routes/UserRoute";
import PagePlaceholder from "./pages/PagePlaceholder";
// import Home from "./pages/Home";
import Products from "./pages/Products";
import Login from "./pages/Login";
import Wishlist from "./pages/Wishlist";
import MyOrders from "./pages/Orders/UserOrders";
import OrderDetails from "./pages/Orders/OrderDetails";

const P = (title) => <PagePlaceholder title={title} />;

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        {/* Public */}
        {/* <Route path="/" element={<Home />} /> */}
        <Route path="/products" element={<Products />} />
        <Route path="/products/:id" element={P("Product Detail")} />

        {/* Guest only */}
        <Route element={<GuestRoute />}>
          <Route path="/register" element={P("Register")} />
          <Route path="/verify-otp" element={P("Verify OTP")} />
          <Route path="/login" element={<Login />} />
          <Route path="/forgot-password" element={P("Forgot Password")} />
        </Route>

        {/* Logged-in users only */}
        <Route element={<UserRoute />}>
          <Route path="/cart" element={P("Cart")} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/checkout" element={P("Checkout")} />
          <Route path="/checkout/payment" element={P("Payment")} />
          <Route path="/order-success" element={P("Order Success")} />
          <Route path="/profile" element={P("Profile")} />
          <Route path="/profile/orders" element={<MyOrders />} />
          <Route path="/profile/orders/:id" element={<OrderDetails />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
