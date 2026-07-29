const platform = document.querySelector("[data-platform]");
const sidebarToggle = document.querySelector("[data-sidebar-toggle]");
const moduleButtons = document.querySelectorAll("[data-module-target]");
const modules = document.querySelectorAll("[data-module]");
const chartLayout = document.querySelector(".chart-layout");
const toolsToggle = document.querySelector("[data-tools-toggle]");

platform?.classList.add("sidebar-collapsed");
chartLayout?.classList.add("tools-collapsed");
moduleButtons.forEach((button) => {
  button.dataset.short = button.textContent.trim().split(/\s|\//)[0].slice(0, 3).toUpperCase();
});

sidebarToggle?.addEventListener("click", () => {
  const expanded = platform.classList.toggle("sidebar-collapsed") === false;
  sidebarToggle.setAttribute("aria-expanded", String(expanded));
  resizeMarketChart();
});
toolsToggle?.addEventListener("click", () => {
  const expanded = chartLayout.classList.toggle("tools-collapsed") === false;
  toolsToggle.setAttribute("aria-expanded", String(expanded));
  resizeMarketChart();
});

function showModule(name) {
  moduleButtons.forEach((button) => button.classList.toggle("is-active", button.dataset.moduleTarget === name));
  modules.forEach((module) => module.classList.toggle("is-active", module.dataset.module === name));
  if (name === "superchart") resizeMarketChart();
}

moduleButtons.forEach((button) => button.addEventListener("click", () => showModule(button.dataset.moduleTarget)));

const activeSymbol = document.querySelector("[data-active-symbol]");
const activeChange = document.querySelector("[data-active-change]");
const chartSymbol = document.querySelector("[data-chart-symbol]");
const chartPrice = document.querySelector("[data-chart-price]");
const chartChange = document.querySelector("[data-chart-change]");
const symbolSearch = document.querySelector("[data-symbol-search]");
const ohlcPanel = document.querySelector("[data-ohlc-panel]");
const drawingLayer = document.querySelector("[data-drawing-layer]");
const chartShell = document.querySelector(".tv-chart-shell");

const marketData = {
  NVDA: { price: "184.72", change: "+2.18%", base: 176, drift: 1.15 },
  AAPL: { price: "214.08", change: "+0.66%", base: 208, drift: 0.42 },
  TSLA: { price: "312.40", change: "-1.24%", base: 326, drift: -0.62 },
  BTC: { price: "118,240", change: "+1.12%", base: 111800, drift: 820 }
};

function round(value) { return Math.round(value * 100) / 100; }
function fmt(value) { return value > 1000 ? Math.round(value).toLocaleString() : value.toFixed(2); }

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

function movingAverage(data, length = 9) {
  return data.map((point, index) => {
    const window = data.slice(Math.max(0, index - length + 1), index + 1);
    const value = window.reduce((sum, item) => sum + item.close, 0) / window.length;
    return { time: point.time, value: round(value) };
  });
}

let marketChart, mainSeries, volumeSeries, maSeries, compareSeries, markerPrimitive;
let currentSymbol = "NVDA";
let currentType = "candlestick";
let currentData = [];
let maVisible = true;
let compareVisible = false;
let volumeVisible = true;
let markersVisible = true;
let gridVisible = true;
let liveRunning = true;
let liveTimer;
let activeDrawingTool = "cursor";
let pendingPoint = null;
let dragDrawing = null;

const chartContainer = document.querySelector("[data-lightweight-chart]");
const chartFallback = document.querySelector("[data-chart-fallback]");

function createSeries(chart, type) {
  const lw = window.LightweightCharts;
  const common = { priceLineVisible: true, lastValueVisible: true };
  if (type === "line") return lw.LineSeries ? chart.addSeries(lw.LineSeries, { ...common, color: "#40f0b0", lineWidth: 2 }) : chart.addLineSeries({ ...common, color: "#40f0b0", lineWidth: 2 });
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
  if (!lw?.createChart) { chartFallback.hidden = false; return; }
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
  marketChart.subscribeCrosshairMove?.((param) => {
    const row = currentData.find((item) => item.time === param.time) || currentData.at(-1);
    updateOhlc(row);
  });
  startLiveFeed();
}

function renderMarketChart(symbol = currentSymbol, type = currentType) {
  if (!marketChart || !window.LightweightCharts) return;
  currentSymbol = symbol;
  currentType = type;
  currentData = buildOhlc(symbol);
  if (mainSeries) marketChart.removeSeries(mainSeries);
  if (volumeSeries) marketChart.removeSeries(volumeSeries);
  if (maSeries) marketChart.removeSeries(maSeries);
  if (compareSeries) marketChart.removeSeries(compareSeries);
  const lw = window.LightweightCharts;
  mainSeries = createSeries(marketChart, type);
  setMainSeriesData();
  applyMarkers();
  if (volumeVisible) addVolumeSeries();
  if (maVisible) addMaSeries();
  if (compareVisible) addCompareSeries();
  updateOhlc(currentData.at(-1));
  marketChart.timeScale().fitContent();
}

function setMainSeriesData() {
  const valueData = currentData.map((point) => ({ time: point.time, value: point.close }));
  mainSeries.setData(currentType === "candlestick" ? currentData.map(({ time, open, high, low, close }) => ({ time, open, high, low, close })) : valueData);
}

function applyMarkers() {
  if (!markersVisible || !mainSeries) return;
  const lw = window.LightweightCharts;
  const markers = [{ time: currentData[12].time, position: "belowBar", color: "#5ed9ff", shape: "arrowUp", text: "Breakout watch" }, { time: currentData[31].time, position: "aboveBar", color: "#c9a76a", shape: "circle", text: "Event risk" }];
  if (lw.createSeriesMarkers) markerPrimitive = lw.createSeriesMarkers(mainSeries, markers);
  else mainSeries.setMarkers?.(markers);
}

function addVolumeSeries() {
  const lw = window.LightweightCharts;
  const volumeData = currentData.map((point) => ({ time: point.time, value: point.volume, color: point.close >= point.open ? "rgba(64,240,176,.28)" : "rgba(255,111,125,.28)" }));
  volumeSeries = lw.HistogramSeries ? marketChart.addSeries(lw.HistogramSeries, { priceFormat: { type: "volume" }, priceScaleId: "", color: "rgba(94,217,255,.26)" }) : marketChart.addHistogramSeries({ priceFormat: { type: "volume" }, priceScaleId: "", color: "rgba(94,217,255,.26)" });
  volumeSeries.setData(volumeData);
  volumeSeries.priceScale?.()?.applyOptions?.({ scaleMargins: { top: 0.82, bottom: 0 } });
}

function addMaSeries() {
  const lw = window.LightweightCharts;
  maSeries = lw.LineSeries ? marketChart.addSeries(lw.LineSeries, { color: "#c9a76a", lineWidth: 2, priceLineVisible: false, lastValueVisible: false }) : marketChart.addLineSeries({ color: "#c9a76a", lineWidth: 2, priceLineVisible: false, lastValueVisible: false });
  maSeries.setData(movingAverage(currentData));
}

function addCompareSeries() {
  const lw = window.LightweightCharts;
  const compare = buildOhlc(currentSymbol === "BTC" ? "NVDA" : "BTC").map((point, index, arr) => ({ time: point.time, value: round((point.close / arr[0].close) * currentData[0].close) }));
  compareSeries = lw.LineSeries ? marketChart.addSeries(lw.LineSeries, { color: "#5ed9ff", lineWidth: 2, priceLineVisible: false }) : marketChart.addLineSeries({ color: "#5ed9ff", lineWidth: 2, priceLineVisible: false });
  compareSeries.setData(compare);
}

function updateOhlc(row) {
  if (!row || !ohlcPanel) return;
  const ma = movingAverage(currentData).at(-1)?.value || row.close;
  const range = row.high - row.low;
  ohlcPanel.replaceChildren(...[
    `O ${fmt(row.open)}`, `H ${fmt(row.high)}`, `L ${fmt(row.low)}`, `C ${fmt(row.close)}`, `Vol ${Math.round(row.volume / 1000)}K`, `MA ${fmt(ma)}`, `Range ${fmt(range)}`
  ].map((text) => Object.assign(document.createElement("span"), { textContent: text })));
}

function pushLiveTick() {
  if (!liveRunning || !currentData.length || !mainSeries) return;
  const last = { ...currentData.at(-1) };
  const nudge = Math.sin(Date.now() / 1700) * (currentSymbol === "BTC" ? 180 : 0.7);
  last.close = round(Math.max(1, last.close + nudge));
  last.high = Math.max(last.high, last.close);
  last.low = Math.min(last.low, last.close);
  last.volume += Math.round(Math.abs(nudge) * 1200 + 4000);
  currentData[currentData.length - 1] = last;
  mainSeries.update(currentType === "candlestick" ? { time: last.time, open: last.open, high: last.high, low: last.low, close: last.close } : { time: last.time, value: last.close });
  volumeSeries?.update?.({ time: last.time, value: last.volume, color: last.close >= last.open ? "rgba(64,240,176,.28)" : "rgba(255,111,125,.28)" });
  maSeries?.setData(movingAverage(currentData));
  chartPrice?.replaceChildren(fmt(last.close));
  updateOhlc(last);
}

function startLiveFeed() { clearInterval(liveTimer); liveTimer = setInterval(pushLiveTick, 2200); }
function resizeMarketChart() {
  if (!marketChart || !chartContainer) return;
  requestAnimationFrame(() => {
    const width = chartContainer.clientWidth;
    const height = chartContainer.clientHeight;
    if (width > 0 && height > 0) marketChart.resize?.(width, height);
    marketChart.timeScale().fitContent();
  });
}

function updateSelectedSymbol(symbol, price, change) {
  activeSymbol?.replaceChildren(symbol); activeChange?.replaceChildren(change); chartSymbol?.replaceChildren(symbol); chartPrice?.replaceChildren(price); chartChange?.replaceChildren(change); chartChange?.classList.toggle("neg", change.startsWith("-")); if (symbolSearch) symbolSearch.value = symbol; clearDrawings(false); renderMarketChart(symbol, currentType);
}

document.querySelectorAll("[data-symbol]").forEach((button) => button.addEventListener("click", () => { document.querySelectorAll("[data-symbol]").forEach((item) => item.classList.toggle("is-active", item === button)); updateSelectedSymbol(button.dataset.symbol || "NVDA", button.dataset.price || "--", button.dataset.change || "--"); }));
symbolSearch?.addEventListener("input", () => { const value = symbolSearch.value.trim().toUpperCase() || "NVDA"; activeSymbol?.replaceChildren(value); chartSymbol?.replaceChildren(value); });

document.querySelectorAll("[data-chart-type]").forEach((button) => button.addEventListener("click", () => { document.querySelectorAll("[data-chart-type]").forEach((item) => item.classList.toggle("is-active", item === button)); renderMarketChart(currentSymbol, button.dataset.chartType || "candlestick"); }));
document.querySelectorAll("[data-toggle-series]").forEach((button) => button.addEventListener("click", () => { const target = button.dataset.toggleSeries; if (target === "ma") maVisible = !maVisible; if (target === "compare") compareVisible = !compareVisible; if (target === "volume") volumeVisible = !volumeVisible; if (target === "markers") markersVisible = !markersVisible; const state = target === "ma" ? maVisible : target === "compare" ? compareVisible : target === "volume" ? volumeVisible : markersVisible; button.setAttribute("aria-pressed", String(state)); renderMarketChart(currentSymbol, currentType); }));
document.querySelector("[data-chart-reset]")?.addEventListener("click", () => marketChart?.timeScale().fitContent());
document.querySelector("[data-live-toggle]")?.addEventListener("click", (event) => { liveRunning = !liveRunning; event.currentTarget.setAttribute("aria-pressed", String(liveRunning)); event.currentTarget.textContent = liveRunning ? "Live sample" : "Paused"; });
document.querySelector("[data-toggle-grid]")?.addEventListener("click", (event) => { gridVisible = !gridVisible; event.currentTarget.setAttribute("aria-pressed", String(gridVisible)); chartShell?.classList.toggle("no-grid", !gridVisible); marketChart?.applyOptions({ grid: { vertLines: { color: gridVisible ? "rgba(148,163,184,.11)" : "rgba(148,163,184,0)" }, horzLines: { color: gridVisible ? "rgba(148,163,184,.11)" : "rgba(148,163,184,0)" } } }); });

function addSvg(tag, attrs) { const el = document.createElementNS("http://www.w3.org/2000/svg", tag); Object.entries(attrs).forEach(([key, value]) => el.setAttribute(key, value)); drawingLayer?.appendChild(el); return el; }
function setSvgAttrs(el, attrs) { Object.entries(attrs).forEach(([key, value]) => el.setAttribute(key, value)); }
function boxAttrs(a, p) { return { x: Math.min(a.x, p.x), y: Math.min(a.y, p.y), width: Math.abs(p.x - a.x), height: Math.abs(p.y - a.y) }; }
function addBoxHandles(attrs) {
  [[attrs.x, attrs.y], [attrs.x + attrs.width, attrs.y], [attrs.x + attrs.width, attrs.y + attrs.height], [attrs.x, attrs.y + attrs.height]].forEach(([cx, cy]) => addSvg("circle", { class: "draw-handle", cx, cy, r: 5 }));
}
function pointFromEvent(event) {
  const rect = drawingLayer.getBoundingClientRect();
  const x = Math.max(0, Math.min(1000, ((event.clientX - rect.left) / rect.width) * 1000));
  const y = Math.max(0, Math.min(560, ((event.clientY - rect.top) / rect.height) * 560));
  return { x: round(x), y: round(y) };
}
function clearDrawings(resetTool = true) { drawingLayer?.replaceChildren(); pendingPoint = null; dragDrawing = null; if (resetTool) setDrawingTool("cursor"); }
function setDrawingTool(tool) { activeDrawingTool = tool; pendingPoint = null; dragDrawing = null; drawingLayer?.querySelectorAll(".draw-anchor,.draw-preview").forEach((anchor) => anchor.remove()); chartShell?.classList.toggle("drawing-active", tool !== "cursor"); document.querySelectorAll("[data-drawing-tool]").forEach((button) => button.classList.toggle("is-active", button.dataset.drawingTool === tool)); }

document.querySelectorAll("[data-drawing-tool]").forEach((button) => button.addEventListener("click", () => setDrawingTool(button.dataset.drawingTool)));
document.querySelector("[data-drawing-clear]")?.addEventListener("click", () => clearDrawings());

drawingLayer?.addEventListener("pointerdown", (event) => {
  if (activeDrawingTool === "cursor") return;
  event.preventDefault();
  drawingLayer.setPointerCapture?.(event.pointerId);
  const p = pointFromEvent(event);
  if (activeDrawingTool === "horizontal") { addSvg("line", { class: "draw-line", x1: 0, y1: p.y, x2: 1000, y2: p.y }); return; }
  if (["box", "range"].includes(activeDrawingTool)) {
    const cls = activeDrawingTool === "range" ? "draw-zone draw-range draw-preview" : "draw-zone draw-preview";
    const rect = addSvg("rect", { class: cls, x: p.x, y: p.y, width: 0, height: 0, rx: 6 });
    dragDrawing = { tool: activeDrawingTool, start: p, rect };
    return;
  }
  if (activeDrawingTool === "trend") {
    if (!pendingPoint) { pendingPoint = p; addSvg("circle", { class: "draw-anchor", cx: p.x, cy: p.y, r: 5 }); return; }
    const a = pendingPoint; pendingPoint = null; drawingLayer?.querySelectorAll(".draw-anchor").forEach((anchor) => anchor.remove());
    addSvg("line", { class: "draw-line", x1: a.x, y1: a.y, x2: p.x, y2: p.y });
    return;
  }
  if (activeDrawingTool === "text") { const text = addSvg("text", { class: "draw-text", x: p.x, y: p.y }); text.textContent = "Note"; return; }
  const labels = { bullflag: "BULL FLAG", breakout: "BREAKOUT", support: "SUPPORT", resistance: "RESISTANCE", headshoulders: "H&S", doubletop: "DOUBLE TOP" };
  const cls = activeDrawingTool === "resistance" ? "draw-zone draw-resistance" : "draw-zone";
  addSvg("rect", { class: cls, x: p.x - 90, y: p.y - 38, width: 180, height: 76, rx: 8 });
  const text = addSvg("text", { class: "pattern-label", x: p.x - 70, y: p.y + 8 }); text.textContent = labels[activeDrawingTool] || "PATTERN";
  if (["bullflag", "breakout", "headshoulders", "doubletop"].includes(activeDrawingTool)) addSvg("path", { class: "pattern-line", d: `M ${p.x - 70} ${p.y + 34} L ${p.x - 25} ${p.y - 18} L ${p.x + 18} ${p.y + 18} L ${p.x + 70} ${p.y - 26}` });
});

drawingLayer?.addEventListener("pointermove", (event) => {
  if (!dragDrawing) return;
  event.preventDefault();
  const attrs = boxAttrs(dragDrawing.start, pointFromEvent(event));
  setSvgAttrs(dragDrawing.rect, attrs);
});

drawingLayer?.addEventListener("pointerup", (event) => {
  if (!dragDrawing) return;
  event.preventDefault();
  const attrs = boxAttrs(dragDrawing.start, pointFromEvent(event));
  const tooSmall = attrs.width < 10 || attrs.height < 10;
  dragDrawing.rect.classList.remove("draw-preview");
  if (tooSmall) dragDrawing.rect.remove();
  else addBoxHandles(attrs);
  dragDrawing = null;
  drawingLayer.releasePointerCapture?.(event.pointerId);
});

drawingLayer?.addEventListener("pointercancel", () => {
  dragDrawing?.rect?.remove();
  dragDrawing = null;
});

const filterInput = document.querySelector("[data-filter-table]");
const screenRows = document.querySelectorAll("[data-screen-table] tbody tr");
filterInput?.addEventListener("input", () => { const query = filterInput.value.trim().toLowerCase(); screenRows.forEach((row) => { row.hidden = query.length > 0 && !row.textContent.toLowerCase().includes(query); }); });

document.querySelector("[data-run-script]")?.addEventListener("click", () => { const symbol = chartSymbol?.textContent || "NVDA"; document.querySelector("[data-script-output]")?.replaceChildren(`Output: ${symbol} signal = WATCH. Trend is above the sample 50-period line and volume condition is true. This is static preview logic only.`); });
window.addEventListener("keydown", (event) => { if (event.altKey) { const index = Number(event.key) - 1; if (index >= 0 && index < moduleButtons.length) { event.preventDefault(); showModule(moduleButtons[index].dataset.moduleTarget); } } });
window.addEventListener("resize", resizeMarketChart);
window.addEventListener("load", initMarketChart);
