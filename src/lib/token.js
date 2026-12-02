export const tokenStorage = {
  get() {
    try { return localStorage.getItem("token"); } catch { return null; }
  },
  set(token) {
    if (token) localStorage.setItem("token", token);
  },
  clear() {
    localStorage.removeItem("token");
  },
};

export default tokenStorage;