import { lazy } from "react";
const HomePage = lazy(() => import("../features/home/pages/HomePage"));
const Register = lazy(() => import("../features/auth/pages/Register"));
const VerifyOTP = lazy(() => import("../features/auth/pages/VerifyOTP"));
const Login = lazy(() => import("../features/auth/pages/Login"));

const ProductsPage = lazy(() => import("../features/products/pages/ProductsPage"));
const ProductDetail = lazy(() => import("../features/products/pages/ProductDetail"));

const CartPage = lazy(() => import("../features/cart/pages/CartPage"));
const WishlistPage = lazy(() => import("../features/wishlist/pages/WishlistPage"));

const CheckoutPage = lazy(() => import("../features/checkout/pages/CheckoutPage"));
const OrderSuccessPage = lazy(() => import("../features/checkout/pages/OrderSuccessPage"));

const MyOrdersPage = lazy(() => import("../features/orders/pages/MyOrdersPage"));
const OrderDetailPage = lazy(() => import("../features/orders/pages/OrderDetailPage"));

const ProfilePage = lazy(() => import("../features/profile/pages/ProfilePage"));

const NotFound = lazy(() => import("../features/notfound/NotFound"));

export {
  HomePage,
  Register, VerifyOTP, Login,
  ProductsPage, ProductDetail,
  CartPage, WishlistPage,
  CheckoutPage, OrderSuccessPage,
  MyOrdersPage, OrderDetailPage,
  ProfilePage, NotFound,
};