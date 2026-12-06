

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import ShippingAddress from "../components/ShippingAddress";
import PaymentMethod from "../components/PaymentMethod";
import OrderNotes from "../components/OrderNotes";
import OrderSummary from "../components/OrderSummary";
import useCheckout from "../hooks/useCheckout";

const initialAddress = {
  fullName: "",
  phone: "",
  country: "Egypt",
  city: "",
  address: "",
  postalCode: "",
};

export default function CheckoutPage() {
  const navigate = useNavigate();
  const { summary, loading, submitting, error, setError, submitOrder } = useCheckout();
  const [shippingAddress, setShippingAddress] = useState(initialAddress);
  const [paymentMethod, setPaymentMethod] = useState("cash_on_delivery");
  const [notes, setNotes] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});

  const handleAddressChange = (event) => {
    const { name, value } = event.target;
    setShippingAddress((current) => ({ ...current, [name]: value }));
    setFieldErrors((current) => ({ ...current, [name]: "" }));
  };

  const validate = () => {
    const nextErrors = {};
    ["fullName", "phone", "country", "city", "address"].forEach((field) => {
      if (!shippingAddress[field].trim()) nextErrors[field] = "This field is required.";
    });
    if (shippingAddress.phone.trim() && !/^[+()\d\s-]{7,20}$/.test(shippingAddress.phone.trim())) {
      nextErrors.phone = "Enter a valid phone number.";
    }
    setFieldErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    if (!validate()) return;

    try {
      const result = await submitOrder({ shippingAddress, paymentMethod, notes });
      navigate("/order-success", { state: { order: result.order } });
    } catch {
      // The hook exposes the API error in the page.
    }
  };

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8">
      <div className="mx-auto max-w-7xl">
        <h1 className="mb-6 text-2xl font-bold text-slate-800">Checkout</h1>

        {error && (
          <div role="alert" className="mb-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        <form id="checkout-form" onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(300px,1fr)]">
            <div className="space-y-5">
              <ShippingAddress value={shippingAddress} onChange={handleAddressChange} errors={fieldErrors} />
              <PaymentMethod value={paymentMethod} onChange={setPaymentMethod} />
              <OrderNotes value={notes} onChange={setNotes} />
            </div>

            <OrderSummary
              summary={summary}
              loading={loading}
              submitting={submitting}
              onPlaceOrder={() => {}}
            />
          </div>
        </form>
      </div>
    </main>
  );
}
