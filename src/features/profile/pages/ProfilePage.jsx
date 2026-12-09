import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { Lock, LogOut, Mail, MapPin, Phone, Plus } from "lucide-react";
import api from "../../../config/api";
import authStore from "../../../store/authStore";
import { tokenStorage } from "../../../lib";

const USE_MOCK = false;


const mockUser = {
  _id: "665f1a2b3c4d5e6f7a8b9c0d",
  username: "Customer 2",
  email: "customer@koda.com",
  phone: "",
  avatar: "",
  role: "customer",
  addresses: [],
};

const emptyAddress = {
  country: "",
  city: "",
  street: "",
  building: "",
  postalCode: "",
};

const card =
  "rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-800 sm:p-5";
const input =
  "w-full min-w-0 rounded-md border border-slate-200 px-3 py-2 text-sm outline-none focus:border-indigo-600 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-400 dark:focus:border-indigo-400";
const primaryBtn =
  "cursor-pointer rounded-md bg-indigo-600 px-4 py-2 text-sm text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50";
const outlineBtn =
  "cursor-pointer rounded-md border border-indigo-600 px-4 py-2 text-sm text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:border-indigo-500 dark:hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-50";

export default function ProfilePage() {
  const storeUser = authStore((s) => s.user);
  const loadUser = authStore((s) => s.loadUser);
  const setAuth = authStore((s) => s.setAuth);
  const logout = authStore((s) => s.logout);
  const navigate = useNavigate();

  const [mockUserState, setMockUserState] = useState(mockUser);
  const user = USE_MOCK ? mockUserState : storeUser;

  const [loading, setLoading] = useState(!USE_MOCK);
  const [isEditing, setIsEditing] = useState(false);
  const [badAvatar, setBadAvatar] = useState(""); // لينك صورة مش بيتحمّل
  const [form, setForm] = useState({ username: "", phone: "", avatar: "" });
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });

  const [address, setAddress] = useState(emptyAddress);
  const [addressLoading, setAddressLoading] = useState(false);
  const [mockAddresses, setMockAddresses] = useState([]);
  const addresses = USE_MOCK ? mockAddresses : user?.addresses || [];

  const [pwOpen, setPwOpen] = useState(false);
  const [pwStep, setPwStep] = useState("send"); 
  const [pwForm, setPwForm] = useState({ otp: "", newPassword: "", confirm: "" });
  const [pwLoading, setPwLoading] = useState(false);
  const [pwEmail, setPwEmail] = useState("");

  useEffect(() => {
    if (USE_MOCK) return;
    loadUser().finally(() => setLoading(false));
  }, [loadUser]);

  useEffect(() => {
    if (!message.text) return;
    if (message.type === "error") toast.error(message.text);
    else toast.success(message.text);
  }, [message]);

  function startEdit() {
    setForm({
      username: user.username || "",
      phone: user.phone || "",
      avatar: user.avatar || "",
    });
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
        await api.patch(`/users/${user._id}`, {
          username: form.username,
          phone: form.phone,
          ...(form.avatar ? { avatar: form.avatar } : {}),
        });
        setAuth({ user: { ...user, ...form }, token: tokenStorage.get() });
      }
      if (USE_MOCK) setMockUserState({ ...user, ...form });
      setIsEditing(false);
      setMessage({ type: "success", text: "Profile updated successfully" });
    } catch (err) {
      setMessage({ type: "error", text: err.message });
    } finally {
      setSaving(false);
    }
  }

  async function handleAddAddress(e) {
    e.preventDefault();
    const newAddress = { ...address, defaultAddress: addresses.length === 0 };
    setAddressLoading(true);
    try {
      if (USE_MOCK) {
        setMockAddresses([...mockAddresses, newAddress]);
      } else {
        const res = await api.patch(`/users/${user._id}`, {
          addresses: [...addresses, newAddress],
        });
        const updated = res?.user ?? { ...user, addresses: [...addresses, newAddress] };
        setAuth({ user: updated, token: tokenStorage.get() });
      }
      setAddress(emptyAddress);
      setMessage({ type: "success", text: "Address added" });
    } catch (err) {
      setMessage({ type: "error", text: err.message });
    } finally {
      setAddressLoading(false);
    }
  }

  function closePassword() {
    setPwOpen(false);
    setPwStep("send");
    setPwForm({ otp: "", newPassword: "", confirm: "" });
  }

  async function handleSendOtp() {
    setPwLoading(true);
    setMessage({ type: "", text: "" });
    try {
      if (!USE_MOCK) {
        await api.post("/auth/forgot-password/send-otp", { email: pwEmail });
      }
      setPwStep("verify");
      setMessage({ type: "success", text: `A 6-digit code was sent to ${pwEmail}` });
    } catch (err) {
      setMessage({ type: "error", text: err.message });
    } finally {
      setPwLoading(false);
    }
  }

  async function handleResetPassword(e) {
    e.preventDefault();
    if (pwForm.newPassword !== pwForm.confirm) {
      setMessage({ type: "error", text: "Passwords do not match" });
      return;
    }
    setPwLoading(true);
    setMessage({ type: "", text: "" });
    try {
      if (!USE_MOCK) {
        await api.post("/auth/forgot-password/verify-otp", {
          email: pwEmail,
          otp: pwForm.otp,
          newPassword: pwForm.newPassword,
        });
      }
      closePassword();
      setMessage({ type: "success", text: "Password updated successfully" });
    } catch (err) {
      setMessage({ type: "error", text: err.message });
    } finally {
      setPwLoading(false);
    }
  }

  async function handleLogout() {
    if (!USE_MOCK) {
      try {
        await api.post("/auth/logout");
      } catch {
        // Ignore the error: we still log the user out locally
      }
      logout(); 
    }
    toast.success("Logged out");
    navigate("/login", { replace: true });
  }

  if (loading) {
    return <p className="p-4 text-sm text-slate-500 dark:text-slate-400">Loading...</p>;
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
      <h1 className="text-xl font-semibold text-slate-900 dark:text-slate-100 sm:text-2xl">My Profile</h1>

      {/* بيانات المستخدم */}
      <section className={card}>
        <div className="mb-4 flex items-center gap-3 sm:gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full bg-slate-500 text-xl text-white sm:h-16 sm:w-16 sm:text-2xl">
            {user.avatar && user.avatar !== badAvatar ? (
              <img
                src={user.avatar}
                alt={user.username}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
                onError={() => {
                  setBadAvatar(user.avatar);
                  setMessage({
                    type: "error",
                    text: "Could not load this image. Use a direct image link.",
                  });
                }}
              />
            ) : (
              user.username?.[0]?.toUpperCase()
            )}
          </div>
          <div className="min-w-0">
            <h2 className="break-words font-semibold text-slate-800 dark:text-slate-100">{user.username}</h2>
            <p className="break-all text-sm text-slate-500 dark:text-slate-400">{user.email}</p>
            <p className="text-xs capitalize text-indigo-600 dark:text-indigo-400">{user.role}</p>
          </div>
        </div>

        {isEditing ? (
          <form onSubmit={handleSave} className="space-y-3">
            <label className="block text-sm text-slate-600 dark:text-slate-300">
              Username
              <input
                className={input}
                name="username"
                value={form.username}
                onChange={handleChange}
                required
              />
            </label>
            <label className="block text-sm text-slate-600 dark:text-slate-300">
              Phone
              <input
                className={input}
                name="phone"
                type="tel"
                value={form.phone}
                onChange={handleChange}
              />
            </label>
            <label className="block text-sm text-slate-600 dark:text-slate-300">
              Avatar URL
              <input
                className={input}
                name="avatar"
                type="url"
                placeholder="https://example.com/avatar.png"
                value={form.avatar}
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
            <p className="mb-2 flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
              <Mail className="h-4 w-4 shrink-0 text-slate-400" />
              <span className="min-w-0 break-all">{user.email}</span>
            </p>
            <p className="mb-4 flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
              <Phone className="h-4 w-4 shrink-0 text-slate-400" />
              {user.phone || "Not set"}
            </p>
            <button className={`${outlineBtn} w-full sm:w-auto`} onClick={startEdit}>
              Edit Profile
            </button>
          </>
        )}
      </section>

      
      <section className={card}>
        <h2 className="mb-3 flex items-center gap-2 font-semibold text-slate-800 dark:text-slate-100">
          <MapPin className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
          Addresses
        </h2>

        {!addresses.length ? (
          <p className="mb-3 text-sm text-slate-500 dark:text-slate-400">No addresses yet.</p>
        ) : (
          addresses.map((a, i) => (
            <p key={i} className="mb-3 break-words text-sm text-slate-600 dark:text-slate-300">
              {a.building}, {a.street}, {a.city}, {a.country}
              {a.postalCode ? ` (${a.postalCode})` : ""}
            </p>
          ))
        )}

        <form onSubmit={handleAddAddress}>
          <div className="mb-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {Object.keys(emptyAddress).map((field) => (
              <input
                key={field}
                className={`${input} ${field === "postalCode" ? "sm:col-span-2" : ""}`}
                placeholder={
                  field === "postalCode"
                    ? "Postal code"
                    : field[0].toUpperCase() + field.slice(1)
                }
                value={address[field]}
                onChange={(e) => setAddress({ ...address, [field]: e.target.value })}
                required
              />
            ))}
          </div>
          <button
            type="submit"
            className={`${primaryBtn} inline-flex w-full items-center justify-center gap-1 sm:w-auto`}
            disabled={addressLoading}
          >
            {addressLoading ? (
              "Adding..."
            ) : (
              <>
                <Plus className="h-4 w-4" />
                Add Address
              </>
            )}
          </button>
        </form>
      </section>

      <section className={card}>
        <h2 className="mb-3 flex items-center gap-2 font-semibold text-slate-800 dark:text-slate-100">
          <Lock className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
          Change Password
        </h2>

        {!pwOpen ? (
          <button
            className={`${outlineBtn} w-full sm:w-auto`}
            onClick={() => {
              setMessage({ type: "", text: "" });
              setPwEmail(user.email || "");
              setPwOpen(true);
            }}
          >
            Change Password
          </button>
        ) : pwStep === "send" ? (
          <div className="space-y-3">
            <p className="text-sm text-slate-600 dark:text-slate-300">
              We&apos;ll send an OTP to your email to verify your identity.
            </p>
            <input
              className={input}
              type="email"
              value={pwEmail}
              onChange={(e) => setPwEmail(e.target.value)}
              placeholder="Email"
            />
            <div className="flex flex-col gap-2 sm:flex-row">
              <button
                className={primaryBtn}
                onClick={handleSendOtp}
                disabled={pwLoading || !pwEmail}
              >
                {pwLoading ? "Sending..." : "Send Code"}
              </button>
              <button className={outlineBtn} onClick={closePassword} disabled={pwLoading}>
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleResetPassword} className="space-y-3">
            <label className="block text-sm text-slate-600 dark:text-slate-300">
              Code (sent to your email)
              <input
                className={input}
                inputMode="numeric"
                maxLength={6}
                value={pwForm.otp}
                onChange={(e) => setPwForm({ ...pwForm, otp: e.target.value })}
                required
              />
            </label>
            <label className="block text-sm text-slate-600 dark:text-slate-300">
              New password
              <input
                className={input}
                type="password"
                value={pwForm.newPassword}
                onChange={(e) => setPwForm({ ...pwForm, newPassword: e.target.value })}
                required
              />
            </label>
            <label className="block text-sm text-slate-600 dark:text-slate-300">
              Confirm new password
              <input
                className={input}
                type="password"
                value={pwForm.confirm}
                onChange={(e) => setPwForm({ ...pwForm, confirm: e.target.value })}
                required
              />
            </label>
            <div className="flex flex-col gap-2 sm:flex-row">
              <button type="submit" className={primaryBtn} disabled={pwLoading}>
                {pwLoading ? "Saving..." : "Update Password"}
              </button>
              <button
                type="button"
                className={outlineBtn}
                onClick={closePassword}
                disabled={pwLoading}
              >
                Cancel
              </button>
            </div>
          </form>
        )}
      </section>

      <button
        className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-red-600 py-2 text-sm font-medium text-white hover:bg-red-700"
        onClick={handleLogout}
      >
        <LogOut className="h-4 w-4" />
        Logout
      </button>
    </div>
  );
}
