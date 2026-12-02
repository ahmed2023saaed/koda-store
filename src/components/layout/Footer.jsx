import { Link } from "react-router-dom";
import { ROUTES } from "../../config/routes";

export default function Footer() {
  return (
    <footer className="mt-12 border-t border-slate-200 bg-white">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-10 md:grid-cols-4">
        <div>
          <p className="text-lg font-semibold text-slate-900">OnlineStore</p>
          <p className="mt-2 text-sm text-slate-500">Your one-stop shop for everything you love.</p>
        </div>
        <div>
          <p className="text-sm font-semibold text-slate-900">Shop</p>
          <ul className="mt-2 space-y-1 text-sm text-slate-600">
            <li><Link to={ROUTES.PRODUCTS} className="hover:text-brand-600">All products</Link></li>
            <li><Link to={ROUTES.WISHLIST} className="hover:text-brand-600">Wishlist</Link></li>
            <li><Link to={ROUTES.CART} className="hover:text-brand-600">Cart</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold text-slate-900">Account</p>
          <ul className="mt-2 space-y-1 text-sm text-slate-600">
            <li><Link to={ROUTES.LOGIN} className="hover:text-brand-600">Login</Link></li>
            <li><Link to={ROUTES.REGISTER} className="hover:text-brand-600">Register</Link></li>
            <li><Link to={ROUTES.PROFILE} className="hover:text-brand-600">Profile</Link></li>
            <li><Link to={ROUTES.MY_ORDERS} className="hover:text-brand-600">My orders</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold text-slate-900">Support</p>
          <ul className="mt-2 space-y-1 text-sm text-slate-600">
            <li><a href="mailto:support@onlinestore.test" className="hover:text-brand-600">Contact us</a></li>
            <li><a href="#" className="hover:text-brand-600">Returns</a></li>
            <li><a href="#" className="hover:text-brand-600">FAQ</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-200 py-4 text-center text-xs text-slate-500">
        &copy; {new Date().getFullYear()} OnlineStore. All rights reserved.
      </div>
    </footer>
  );
}