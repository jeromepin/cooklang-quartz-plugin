function initRecipe() {
  const display = document.getElementById("servings-display");
  if (!display) return;

  const baseServings = parseFloat(display.dataset.base ?? "1");
  let currentServings = baseServings;

  function smartRound(n: number): number {
    if (Number.isInteger(n)) return n;
    const rounded = Math.round(n * 10) / 10;
    return Number.isInteger(rounded) ? rounded : rounded;
  }

  function updateServings(delta: number) {
    // Rounded because fractional steps accumulate float errors.
    const next = Math.round((currentServings + delta) * 1000) / 1000;
    // A clamp to 1 would shift every later count: 50 → 1 → 51.
    if (next <= 0) return;
    currentServings = next;
    display!.textContent = String(currentServings);

    const factor = currentServings / baseServings;

    document.querySelectorAll<HTMLElement>(".scalable-value").forEach((el) => {
      const base = parseFloat(el.dataset.base ?? "0");
      el.textContent = String(smartRound(base * factor));
    });

    document.querySelectorAll<HTMLElement>(".scalable-range").forEach((el) => {
      const baseLow = parseFloat(el.dataset.baseLow ?? "0");
      const baseHigh = parseFloat(el.dataset.baseHigh ?? "0");
      el.textContent = `${smartRound(baseLow * factor)}-${smartRound(baseHigh * factor)}`;
    });
  }

  document.querySelectorAll<HTMLElement>(".servings-btn[data-delta]").forEach((btn) => {
    const delta = parseFloat(btn.dataset.delta ?? "0");
    const handler = () => updateServings(delta);
    btn.addEventListener("click", handler);
    window.addCleanup(() => btn.removeEventListener("click", handler));
  });
}

document.addEventListener("nav", initRecipe);
