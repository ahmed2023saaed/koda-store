import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import CartSync from "../../features/cart/components/CartSync";

export default function Layout({ authReady }) {
  return (
    <div className="flex min-h-screen flex-col">
      <CartSync authReady={authReady} />
      <Navbar />
      <main className="flex-1"><Outlet /></main>
      <Footer />
    </div>
  );
}