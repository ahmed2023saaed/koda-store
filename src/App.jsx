import { useEffect, useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster } from "react-hot-toast";

import { ROUTES } from "./config/routes";
import { Layout } from "./components/layout";
import AppRoutes from "./routes";
import { Register, VerifyOTP, Login } from "./routes/lazyPages";
import { useAuthStore } from "./store";
import ScrollToTop from "./components/common/ScrollToTop";

export default function App() {
  const [authReady, setAuthReady] = useState(false);
  const loadUser = useAuthStore((s) => s.loadUser);


  useEffect(() => {
    let isMounted = true;

    loadUser().finally(() => {
      if (isMounted) setAuthReady(true);
    });

    return () => {
      isMounted = false;
    };
  }, [loadUser]);

  return (
    <BrowserRouter>
      <ScrollToTop />
      <Toaster
        position="top-center"
        toastOptions={{
          duration: 3500,
          style: { background: "#0f172a", color: "#fff", fontSize: "14px", borderRadius: "8px" },
          success: { iconTheme: { primary: "#2f7bff", secondary: "#fff" } },
          error: { iconTheme: { primary: "#ef4444", secondary: "#fff" } },
        }}
      />

      <Routes>
        {/* Auth — full screen, no Layout */}
        <Route path={ROUTES.REGISTER} element={<Register />} />
        <Route path={ROUTES.VERIFY_OTP} element={<VerifyOTP />} />
        <Route path={ROUTES.LOGIN} element={<Login />} />

        {/* App — wrapped in Layout */}
        <Route element={<Layout authReady={authReady} />}>
          <Route path="*" element={<AppRoutes />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}