try {
  const preferences = JSON.parse(
    localStorage.getItem("ui-preferences")
  );

  document.documentElement.classList.toggle(
    "dark",
    preferences?.state?.theme === "dark"
  );
} catch (error) {
  console.error("Could not restore theme preference:", error);
}