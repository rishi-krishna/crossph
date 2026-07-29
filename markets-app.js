const moduleButtons = document.querySelectorAll("[data-module-target]");
const modules = document.querySelectorAll("[data-module]");

function showModule(name) {
  moduleButtons.forEach((button) => button.classList.toggle("is-active", button.dataset.moduleTarget === name));
  modules.forEach((module) => module.classList.toggle("is-active", module.dataset.module === name));
  if (name === "superchart") resizeMarketChart();
}

moduleButtons.forEach((button) => {
  button.addEventListener("click", () => showModule(button.dataset.moduleTarget));
});

const activeSymbol = document.querySelector("[data-active-symbol]");
const activeChange = document.querySelector("[data-active-change]");
const chartSymbol = document.querySelector("[data-chart-symbol]");
const chartPrice = document.querySelector("[data-chart-price]");
const chartChange = document.querySelector("[data-chart-change]");
const symbolSearch = document.querySelector("[data-symbol-search]");

const marketData = {
  NVDA: { price: "184.72", change: "+2.18%", base: 176, drift: 1.15 },
  AAPL: { price: "214.08", change: "+0.66%", base: 208, drift: 0.42 },
  TSLA: { price: "312.40", change: "-1.24%", base: 326, drift: -0.62 },
  BTC: { price: "118,240", change: "+1.12%", base: 111800, drift: 820 }
};

function buildOhlc(symbol) {
  const meta = marketData[symbol] || marketData.NVDA;
  const start = new Date("2026-06-01T00:00:00Z");
  return Array.from({ length: 44 }, (_, index) => {
    const time = new Date(start);
    time.setUTCDate(start.getUTCDate() + index);
    const wave = Math.sin(index / 2.7) * (symbol === "BTC" ? 900 : 2.8);
    const trend = index * meta.drift;
    const open = meta.base + trend + wave;
    const close = open + Math.cos(index / 2.2) * (symbol === "BTC" ? 520 : 1.9) + meta.drift * 0.8;
    const high = Math.max(open, close) + (symbol === "BTC" ? 760 : 3.1);
    const low = Math.min(open, close) - (symbol === "BTC" ? 680 : 2.6);
    const volume = 900000 + index * 18000 + Math.round(Math.abs(Math.sin(index)) * 450000);
    return { time: time.toISOString().slice(0, 10), open: round(open), high: round(high), low: round(low), close: round(close), volume };
  });
}

function round(value) {
  return Math.round(value * 100) / 100;
}

function movingAverage(data, length = 9) {
  return data.map((point, index) => {
    const window = data.slice(Math.max(0, index - length + 1), index + 1);
    const value = window.reduce((sum, item) => sum + item.close, 0) / window.length;
    return { time: point.time, value: round(value) };
  });
}

let marketChart;
let mainSeries;
let volumeSeries;
let maSeries;
let compareSeries;
let markerPrimitive;
let currentSymbol = "NVDA";
let currentType = "candlestick";
let maVisible = true;
let compareVisible = false;

const chartContainer = document.querySelector("[data-lightweight-chart]");
const chartFallback = document.querySelector("[data-chart-fallback]");

function createSeries(chart, type) {
  const lw = window.LightweightCharts;
  const common = {
    priceLineVisible: true,
    lastValueVisible: true
  };
  if (type === "line") {
    return lw.LineSeries ? chart.addSeries(lw.LineSeries, { ...common, color: "#40f0b0", lineWidth: 2 }) : chart.addLineSeries({ ...common, color: "#40f0b0", lineWidth: 2 });
  }
  if (type === "area") {
    const options = { ...common, lineColor: "#40f0b0", topColor: "rgba(64,240,176,.34)", bottomColor: "rgba(64,240,176,0)", lineWidth: 2 };
    return lw.AreaSeries ? chart.addSeries(lw.AreaSeries, options) : chart.addAreaSeries(options);
  }
  if (type === "baseline") {
    const options = { ...common, baseValue: { type: "price", price: marketData[currentSymbol]?.base || 100 }, topLineColor: "#40f0b0", bottomLineColor: "#ff6f7d", topFillColor1: "rgba(64,240,176,.25)", topFillColor2: "rgba(64,240,176,0)", bottomFillColor1: "rgba(255,111,125,.25)", bottomFillColor2: "rgba(255,111,125,0)" };
    return lw.BaselineSeries ? chart.addSeries(lw.BaselineSeries, options) : chart.addBaselineSeries(options);
  }
  const options = { ...common, upColor: "#40f0b0", downColor: "#ff6f7d", borderVisible: false, wickUpColor: "#40f0b0", wickDownColor: "#ff6f7d" };
  return lw.CandlestickSeries ? chart.addSeries(lw.CandlestickSeries, options) : chart.addCandlestickSeries(options);
}

function initMarketChart() {
  if (!chartContainer) return;
  const lw = window.LightweightCharts;
  if (!lw?.createChart) {
    chartFallback.hidden = false;
    return;
  }

  marketChart = lw.createChart(chartContainer, {
    autoSize: true,
    layout: { background: { color: "#05070a" }, textColor: "#8fa29e", fontFamily: "DM Sans" },
    grid: { vertLines: { color: "rgba(148,163,184,.11)" }, horzLines: { color: "rgba(148,163,184,.11)" } },
    crosshair: { mode: lw.CrosshairMode?.Normal ?? 0 },
    rightPriceScale: { borderColor: "rgba(148,163,184,.18)" },
    timeScale: { borderColor: "rgba(148,163,184,.18)", timeVisible: true },
    localization: { priceFormatter: (price) => price > 1000 ? Math.round(price).toLocaleString() : price.toFixed(2) }
  });
  renderMarketChart(currentSymbol, currentType);
  marketChart.timeScale().fitContent();
}

function renderMarketChart(symbol = currentSymbol, type = currentType) {
  if (!marketChart || !window.LightweightCharts) return;
  currentSymbol = symbol;
  currentType = type;
  const data = buildOhlc(symbol);
  const lw = window.LightweightCharts;
  if (mainSeries) marketChart.removeSeries(mainSeries);
  if (volumeSeries) marketChart.removeSeries(volumeSeries);
  if (maSeries) marketChart.removeSeries(maSeries);
  if (compareSeries) marketChart.removeSeries(compareSeries);

  mainSeries = createSeries(marketChart, type);
  const valueData = data.map((point) => ({ time: point.time, value: point.close }));
  mainSeries.setData(type === "candlestick" ? data.map(({ time, open, high, low, close }) => ({ time, open, high, low, close })) : valueData);
  const markers = [{ time: data[12].time, position: "belowBar", color: "#5ed9ff", shape: "arrowUp", text: "Breakout watch" }, { time: data[31].time, position: "aboveBar", color: "#c9a76a", shape: "circle", text: "Event risk" }];
  if (lw.createSeriesMarkers) {
    markerPrimitive = lw.createSeriesMarkers(mainSeries, markers);
  } else {
    mainSeries.setMarkers?.(markers);
  }

  const volumeData = data.map((point) => ({ time: point.time, value: point.volume, color: point.close >= point.open ? "rgba(64,240,176,.28)" : "rgba(255,111,125,.28)" }));
  volumeSeries = lw.HistogramSeries ? marketChart.addSeries(lw.HistogramSeries, { priceFormat: { type: "volume" }, priceScaleId: "", color: "rgba(94,217,255,.26)" }) : marketChart.addHistogramSeries({ priceFormat: { type: "volume" }, priceScaleId: "", color: "rgba(94,217,255,.26)" });
  volumeSeries.setData(volumeData);
  const volumeScale = volumeSeries.priceScale?.();
  volumeScale?.applyOptions?.({ scaleMargins: { top: 0.82, bottom: 0 } });

  if (maVisible) {
    maSeries = lw.LineSeries ? marketChart.addSeries(lw.LineSeries, { color: "#c9a76a", lineWidth: 2, priceLineVisible: false, lastValueVisible: false }) : marketChart.addLineSeries({ color: "#c9a76a", lineWidth: 2, priceLineVisible: false, lastValueVisible: false });
    maSeries.setData(movingAverage(data));
  }

  if (compareVisible) {
    const compare = buildOhlc(symbol === "BTC" ? "NVDA" : "BTC").map((point, index, arr) => ({ time: point.time, value: round((point.close / arr[0].close) * data[0].close) }));
    compareSeries = lw.LineSeries ? marketChart.addSeries(lw.LineSeries, { color: "#5ed9ff", lineWidth: 2, priceLineVisible: false }) : marketChart.addLineSeries({ color: "#5ed9ff", lineWidth: 2, priceLineVisible: false });
    compareSeries.setData(compare);
  }

  marketChart.timeScale().fitContent();
}

function resizeMarketChart() {
  if (!marketChart || !chartContainer) return;
  requestAnimationFrame(() => marketChart.timeScale().fitContent());
}

function updateSelectedSymbol(symbol, price, change) {
  activeSymbol?.replaceChildren(symbol);
  activeChange?.replaceChildren(change);
  chartSymbol?.replaceChildren(symbol);
  chartPrice?.replaceChildren(price);
  chartChange?.replaceChildren(change);
  chartChange?.classList.toggle("neg", change.startsWith("-"));
  if (symbolSearch) symbolSearch.value = symbol;
  renderMarketChart(symbol, currentType);
}

const symbolButtons = document.querySelectorAll("[data-symbol]");
symbolButtons.forEach((button) => {
  button.addEventListener("click", () => {
    symbolButtons.forEach((item) => item.classList.toggle("is-active", item === button));
    updateSelectedSymbol(button.dataset.symbol || "NVDA", button.dataset.price || "--", button.dataset.change || "--");
  });
});

symbolSearch?.addEventListener("input", () => {
  const value = symbolSearch.value.trim().toUpperCase() || "NVDA";
  activeSymbol?.replaceChildren(value);
  chartSymbol?.replaceChildren(value);
});

document.querySelectorAll("[data-chart-type]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll("[data-chart-type]").forEach((item) => item.classList.toggle("is-active", item === button));
    renderMarketChart(currentSymbol, button.dataset.chartType || "candlestick");
  });
});

document.querySelectorAll("[data-toggle-series]").forEach((button) => {
  button.addEventListener("click", () => {
    const target = button.dataset.toggleSeries;
    if (target === "ma") maVisible = !maVisible;
    if (target === "compare") compareVisible = !compareVisible;
    button.setAttribute("aria-pressed", String(target === "ma" ? maVisible : compareVisible));
    renderMarketChart(currentSymbol, currentType);
  });
});

document.querySelector("[data-chart-reset]")?.addEventListener("click", () => marketChart?.timeScale().fitContent());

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

window.addEventListener("resize", resizeMarketChart);
window.addEventListener("load", initMarketChart);