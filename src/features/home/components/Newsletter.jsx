import { useState } from "react";
import toast from "react-hot-toast";
import { Mail } from "lucide-react";

export default function Newsletter() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;

    // No newsletter endpoint yet: just confirm to the user.
    toast.success("Thanks for subscribing!");
    setEmail("");
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-16">
      <div className="rounded-2xl bg-linear-to-r from-indigo-600 to-indigo-700 p-8 text-center text-white md:p-12">
        <Mail className="mx-auto mb-4 h-10 w-10 text-indigo-100" />
        <h2 className="mb-3 text-2xl font-bold md:text-3xl">Stay Updated</h2>
        <p className="mx-auto mb-6 max-w-md text-indigo-100">
          Subscribe to our newsletter and get exclusive deals and new arrivals first.
        </p>

        <form
          onSubmit={handleSubmit}
          className="mx-auto flex max-w-md flex-col gap-3 sm:flex-row"
        >
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            className="flex-1 rounded-lg border border-white/20 bg-white/10 px-4 py-3 text-white placeholder-indigo-200 focus:outline-none focus:ring-2 focus:ring-white/50"
          />
          <button
            type="submit"
            className="cursor-pointer rounded-lg bg-white px-6 py-3 font-semibold text-indigo-700 transition-colors hover:bg-indigo-50"
          >
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
}