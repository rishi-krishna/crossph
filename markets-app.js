const symbolButtons = document.querySelectorAll("[data-app-symbol]");
const selectedSymbol = document.querySelector("[data-selected-symbol]");
const selectedPrice = document.querySelector("[data-selected-price]");
const selectedChange = document.querySelector("[data-selected-change]");
const selectedThesis = document.querySelector("[data-selected-thesis]");

const thesisBySymbol = {
  NVDA: "Momentum remains constructive while price holds above the prior breakout shelf.",
  AAPL: "Range expansion needs confirmation from volume before the setup improves.",
  TSLA: "Price is testing support; wait for reclaim before treating weakness as opportunity.",
  BTC: "Trend remains constructive while dominance holds above the prior range.",
  GC: "Gold is acting as a macro hedge while rate expectations stay unstable."
};

symbolButtons.forEach((button) => {
  button.addEventListener("click", () => {
    symbolButtons.forEach((item) => item.classList.toggle("is-active", item === button));
    const symbol = button.dataset.appSymbol || "NVDA";
    selectedSymbol.replaceChildren(symbol);
    selectedPrice.replaceChildren(button.dataset.price || "--");
    selectedChange.replaceChildren(button.dataset.change || "--");
    selectedChange.classList.toggle("negative", button.dataset.tone === "down");
    selectedChange.classList.toggle("positive", button.dataset.tone !== "down");
    selectedThesis.replaceChildren(thesisBySymbol[symbol] || thesisBySymbol.NVDA);
  });
});

const appTabs = document.querySelector("[data-app-tabs]");
const appPanels = document.querySelectorAll("[data-app-panel]");

appTabs?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-app-tab]");
  if (!button) return;
  const target = button.dataset.appTab;
  appTabs.querySelectorAll("[data-app-tab]").forEach((tab) => tab.classList.toggle("is-active", tab === button));
  appPanels.forEach((panel) => panel.classList.toggle("is-active", panel.dataset.appPanel === target));
});