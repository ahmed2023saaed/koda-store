import { useEffect, useState } from "react";
import api from "../../../config/api";
import authStore from "../../../store/authStore";
import { tokenStorage } from "../../../lib";

// true  = بيانات وهمية (للتصميم والتجربة من غير API)
// false = بيانات حقيقية من الـ API
const USE_MOCK = true;

// نفس شكل user اللي راجع من GET /auth/me
const mockUser = {
  _id: "665f1a2b3c4d5e6f7a8b9c0d",
  username: "Customer 2",
  email: "customer@koda.com",
  phone: "",
  avatar: "",
  role: "customer",
  addresses: [],
};

const card = "rounded-xl border border-slate-200 bg-white p-4 sm:p-5";
const input =
  "w-full min-w-0 rounded-md border border-slate-200 px-3 py-2 text-sm outline-none focus:border-indigo-600";
const primaryBtn =
  "cursor-pointer rounded-md bg-indigo-600 px-4 py-2 text-sm text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50";
const outlineBtn =
  "cursor-pointer rounded-md border border-indigo-600 px-4 py-2 text-sm text-indigo-600 hover:bg-indigo-50 disabled:cursor-not-allowed disabled:opacity-50";

export default function ProfilePage() {
  const storeUser = authStore((s) => s.user);
  const loadUser = authStore((s) => s.loadUser);
  const setAuth = authStore((s) => s.setAuth);
  const logout = authStore((s) => s.logout);

  const user = USE_MOCK ? mockUser : storeUser;

  const [loading, setLoading] = useState(!USE_MOCK);
  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState({ username: "", phone: "" });
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });

  // جلب أحدث بيانات للمستخدم أول ما الصفحة تفتح
  useEffect(() => {
    if (USE_MOCK) return;
    loadUser().finally(() => setLoading(false));
  }, [loadUser]);

  function startEdit() {
    setForm({ username: user.username || "", phone: user.phone || "" });
    setMessage({ type: "", text: "" });
    setIsEditing(true);
  }

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSave(e) {
    e.preventDefault();
    setSaving(true);
    setMessage({ type: "", text: "" });
    try {
      if (!USE_MOCK) {
        // api بيرجع response.data مباشرة (من الـ interceptor)
        await api.patch(`/users/${user._id}`, {
          username: form.username,
          phone: form.phone,
        });
        // نحدث المستخدم في الـ store
        setAuth({ user: { ...user, ...form }, token: tokenStorage.get() });
      }
      setIsEditing(false);
      setMessage({ type: "success", text: "Profile updated successfully" });
    } catch (err) {
      setMessage({ type: "error", text: err.message });
    } finally {
      setSaving(false);
    }
  }

  async function handleLogout() {
    if (USE_MOCK) {
      setMessage({ type: "error", text: "Logout works only with the real API" });
      return;
    }
    try {
      await api.post("/auth/logout");
    } catch {
      // حتى لو فشل الطلب، نخرج المستخدم محليًا
    }
    logout();
    window.location.href = "/login";
  }

  if (loading) {
    return <p className="p-4 text-sm text-slate-500">Loading...</p>;
  }

  if (!user) {
    return (
      <p className="p-4 text-sm text-red-600">
        Could not load your profile. Please log in again.
      </p>
    );
  }

  return (
    <div className="mx-auto max-w-2xl space-y-4 px-4 py-6 sm:py-8">
      <h1 className="text-xl font-semibold text-slate-900 sm:text-2xl">My Profile</h1>

      {message.text && (
        <p
          className={`rounded-md px-3 py-2 text-sm ${
            message.type === "error"
              ? "bg-red-50 text-red-700"
              : "bg-indigo-50 text-indigo-700"
          }`}
        >
          {message.text}
        </p>
      )}

      {/* بيانات المستخدم */}
      <section className={card}>
        <div className="mb-4 flex items-center gap-3 sm:gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full bg-slate-500 text-xl text-white sm:h-16 sm:w-16 sm:text-2xl">
            {user.avatar ? (
              <img src={user.avatar} alt={user.username} className="h-full w-full object-cover" />
            ) : (
              user.username?.[0]?.toUpperCase()
            )}
          </div>
          <div className="min-w-0">
            <h2 className="break-words font-semibold text-slate-800">{user.username}</h2>
            <p className="break-all text-sm text-slate-500">{user.email}</p>
            <p className="text-xs capitalize text-indigo-600">{user.role}</p>
          </div>
        </div>

        {isEditing ? (
          <form onSubmit={handleSave} className="space-y-3">
            <label className="block text-sm text-slate-600">
              Username
              <input
                className={input}
                name="username"
                value={form.username}
                onChange={handleChange}
                required
              />
            </label>
            <label className="block text-sm text-slate-600">
              Phone
              <input
                className={input}
                name="phone"
                type="tel"
                value={form.phone}
                onChange={handleChange}
              />
            </label>
            <div className="flex flex-col gap-2 sm:flex-row">
              <button type="submit" className={primaryBtn} disabled={saving}>
                {saving ? "Saving..." : "Save"}
              </button>
              <button
                type="button"
                className={outlineBtn}
                onClick={() => setIsEditing(false)}
                disabled={saving}
              >
                Cancel
              </button>
            </div>
          </form>
        ) : (
          <>
            <p className="mb-2 flex gap-2 text-sm text-slate-600">
              <span>✉️</span>
              <span className="min-w-0 break-all">{user.email}</span>
            </p>
            <p className="mb-4 text-sm text-slate-600">📞 {user.phone || "Not set"}</p>
            <button className={`${outlineBtn} w-full sm:w-auto`} onClick={startEdit}>
              Edit Profile
            </button>
          </>
        )}
      </section>

      {/* العناوين: عرض فقط. الإضافة محتاجة endpoint (TODO) */}
      <section className={card}>
        <h2 className="mb-3 font-semibold text-slate-800">📍 Addresses</h2>

        {!user.addresses?.length ? (
          <p className="mb-3 text-sm text-slate-500">No addresses yet.</p>
        ) : (
          user.addresses.map((a, i) => (
            <p key={i} className="mb-3 break-words text-sm text-slate-600">
              {a.building}, {a.street}, {a.city}, {a.country}
            </p>
          ))
        )}

        <div className="mb-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <input className={input} placeholder="Country" />
          <input className={input} placeholder="City" />
          <input className={input} placeholder="Street" />
          <input className={input} placeholder="Building" />
          <input className={`${input} sm:col-span-2`} placeholder="Postal code" />
        </div>
        <button className={`${primaryBtn} w-full sm:w-auto`} disabled>
          + Add Address
        </button>
      </section>

      {/* الباسورد: شكل فقط لحد ما نعرف الـ endpoint (TODO) */}
      <section className={card}>
        <h2 className="mb-3 font-semibold text-slate-800">🔒 Change Password</h2>
        <button className={`${outlineBtn} w-full sm:w-auto`} disabled>
          Change Password
        </button>
      </section>

      <button
        className="w-full cursor-pointer rounded-md bg-red-600 py-2 text-sm font-medium text-white hover:bg-red-700"
        onClick={handleLogout}
      >
        Logout
      </button>
    </div>
  );
}
