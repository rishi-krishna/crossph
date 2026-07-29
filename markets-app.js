const moduleButtons = document.querySelectorAll("[data-module-target]");
const modules = document.querySelectorAll("[data-module]");

function showModule(name) {
  moduleButtons.forEach((button) => button.classList.toggle("is-active", button.dataset.moduleTarget === name));
  modules.forEach((module) => module.classList.toggle("is-active", module.dataset.module === name));
}

moduleButtons.forEach((button) => {
  button.addEventListener("click", () => showModule(button.dataset.moduleTarget));
});

const symbolButtons = document.querySelectorAll("[data-symbol]");
const activeSymbol = document.querySelector("[data-active-symbol]");
const activeChange = document.querySelector("[data-active-change]");
const chartSymbol = document.querySelector("[data-chart-symbol]");
const chartPrice = document.querySelector("[data-chart-price]");
const chartChange = document.querySelector("[data-chart-change]");
const symbolSearch = document.querySelector("[data-symbol-search]");

symbolButtons.forEach((button) => {
  button.addEventListener("click", () => {
    symbolButtons.forEach((item) => item.classList.toggle("is-active", item === button));
    const symbol = button.dataset.symbol || "NVDA";
    const price = button.dataset.price || "--";
    const change = button.dataset.change || "--";
    activeSymbol?.replaceChildren(symbol);
    activeChange?.replaceChildren(change);
    chartSymbol?.replaceChildren(symbol);
    chartPrice?.replaceChildren(price);
    chartChange?.replaceChildren(change);
    chartChange?.classList.toggle("neg", change.startsWith("-"));
    symbolSearch.value = symbol;
  });
});

symbolSearch?.addEventListener("input", () => {
  const value = symbolSearch.value.trim().toUpperCase() || "NVDA";
  activeSymbol?.replaceChildren(value);
  chartSymbol?.replaceChildren(value);
});

const filterInput = document.querySelector("[data-filter-table]");
const screenRows = document.querySelectorAll("[data-screen-table] tbody tr");

filterInput?.addEventListener("input", () => {
  const query = filterInput.value.trim().toLowerCase();
  screenRows.forEach((row) => {
    row.hidden = query.length > 0 && !row.textContent.toLowerCase().includes(query);
  });
});

const runScript = document.querySelector("[data-run-script]");
const scriptOutput = document.querySelector("[data-script-output]");

runScript?.addEventListener("click", () => {
  const symbol = chartSymbol?.textContent || "NVDA";
  scriptOutput.replaceChildren(`Output: ${symbol} signal = WATCH. Trend is above the sample 50-period line and volume condition is true. This is static preview logic only.`);
});

window.addEventListener("keydown", (event) => {
  if (event.altKey) {
    const index = Number(event.key) - 1;
    if (index >= 0 && index < moduleButtons.length) {
      event.preventDefault();
      showModule(moduleButtons[index].dataset.moduleTarget);
    }
  }
});