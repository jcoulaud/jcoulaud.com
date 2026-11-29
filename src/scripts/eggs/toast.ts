/** Shows a message at the bottom of the screen until the returned function hides it. */
export function toast(message: string) {
  document.querySelector(".toast")?.remove();
  const el = document.createElement("p");
  el.className = "toast mono";
  el.setAttribute("role", "status");
  el.textContent = message;
  document.body.append(el);
  return () => {
    el.classList.add("out");
    el.addEventListener("animationend", () => el.remove(), { once: true });
  };
}
