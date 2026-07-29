const services = [
  {
    label: "Sourcing",
    title: "Supplier and product sourcing",
    text: "Collect RFQs, product specifications, samples, supplier notes, and buyer requirements in one inquiry flow."
  },
  {
    label: "Import",
    title: "Import coordination",
    text: "Plan documents, shipment mode, pickup terms, destination requirements, and buyer communication before goods move."
  },
  {
    label: "Export",
    title: "Export support",
    text: "Organize packing lists, commercial invoice details, product photos, buyer references, and shipment handoff status."
  },
  {
    label: "Freight",
    title: "Shipment quote requests",
    text: "Capture origin, destination, weight, volume, Incoterms, readiness date, and preferred transport mode."
  },
  {
    label: "Compliance",
    title: "Document readiness",
    text: "Display checklists for common trade paperwork while keeping final compliance review with licensed professionals."
  },
  {
    label: "Operations",
    title: "Trade desk follow-up",
    text: "Give customers a simple way to send product lists, documents, photos, and special handling notes."
  },
  {
    label: "Wholesale",
    title: "Bulk and container inquiries",
    text: "Support wholesale buyers asking for recurring supply, container loads, mixed products, or private-label options."
  },
  {
    label: "Digital",
    title: "Static now, backend later",
    text: "The interface is hardcoded for GitHub Pages and structured so a real database/email workflow can be added later."
  }
];

const categories = [
  ["Food & grocery", "Packaged food, dry goods, shelf-stable goods, and specialty grocery inquiries."],
  ["Consumer goods", "Home goods, personal accessories, retail products, and wholesale supply requests."],
  ["Industrial supplies", "Parts, tools, components, consumables, and project-supply procurement requests."],
  ["Textiles", "Fabric, garments, uniforms, home textiles, and sample-based sourcing inquiries."],
  ["Building materials", "Stone, tile, hardware, fixtures, flooring, and finish-material trade support."],
  ["Electronics", "Accessories, components, devices, and compliance-sensitive product inquiries."],
  ["Agricultural products", "Bulk commodity, packaged produce, farm products, and buyer specification requests."],
  ["Custom sourcing", "Use the inquiry flow for categories not shown here; no fake inventory or pricing is displayed."]
];

const lanes = [
  { code: "ORIGIN", title: "[ORIGIN REGIONS]", text: "Add verified sourcing regions, supplier hubs, ports, and pickup zones." },
  { code: "DESTINATION", title: "[DESTINATION REGIONS]", text: "Add confirmed delivery markets, warehouses, port cities, and service areas." },
  { code: "MODES", title: "Ocean, air, truck, courier", text: "Show available modes only after operational partners and lanes are confirmed." },
  { code: "TERMS", title: "EXW, FOB, CIF, DAP, DDP", text: "Collect preferred Incoterms in the form; final terms should be confirmed per shipment." },
  { code: "STATUS", title: "Quote and document readiness", text: "Track whether an inquiry is ready, missing documents, or waiting on samples." },
  { code: "PLACEHOLDER", title: "No invented network claims", text: "Keep branch offices, customs licenses, certifications, and trade volumes as placeholders until verified." }
];

const processSteps = [
  "Send product and shipment requirements",
  "Confirm supplier, buyer, origin, destination, and Incoterms",
  "Collect commercial invoice, packing list, photos, and required documents",
  "Compare shipment modes and quote requirements",
  "Confirm packing, pickup, handoff, and delivery milestones",
  "Keep inquiry reference for follow-up"
];

const documents = [
  ["Commercial invoice", "Seller, buyer, product description, quantity, unit value, currency, Incoterms, and shipment reference."],
  ["Packing list", "Package count, weights, dimensions, pallet/carton details, and handling notes."],
  ["Bill of lading / airway bill", "Carrier transport document used after freight is booked and goods are handed over."],
  ["Certificate of origin", "Origin statement when required by destination rules, buyer requirements, or trade program."],
  ["Product specifications", "Photos, material details, ingredients/components, safety data, compliance references, or technical sheets."],
  ["Import permits / special documents", "Category-specific documents may be required. This website does not provide legal or customs advice."]
];

const requests = [
  { name: "Retail packaged goods shipment", mode: "Ocean", status: "Ready for quote", origin: "[Supplier city]", destination: "[Buyer city]", notes: "Mixed cartons, palletized, commercial invoice available." },
  { name: "Sample textile parcel", mode: "Courier", status: "Sample request", origin: "[Factory region]", destination: "[Design office]", notes: "Small package, photos and fabric specs attached." },
  { name: "Building material container", mode: "Ocean", status: "Docs needed", origin: "[Port of loading]", destination: "[Warehouse]", notes: "FCL inquiry, packing list pending." },
  { name: "Urgent replacement component", mode: "Air", status: "Ready for quote", origin: "[Manufacturer]", destination: "[Project site]", notes: "Lightweight boxes, delivery deadline requested." },
  { name: "Wholesale consumer goods", mode: "Ocean", status: "Ready for quote", origin: "[Export hub]", destination: "[Distribution center]", notes: "Recurring monthly shipments, buyer needs quote comparison." },
  { name: "Regional truck delivery", mode: "Truck", status: "Docs needed", origin: "[Warehouse]", destination: "[Retail location]", notes: "Local transfer, dimensions required." },
  { name: "Agricultural product inquiry", mode: "Ocean", status: "Docs needed", origin: "[Producer region]", destination: "[Importer warehouse]", notes: "Certificates and inspection requirements to confirm." },
  { name: "Electronics accessory samples", mode: "Courier", status: "Sample request", origin: "[Supplier]", destination: "[Buyer office]", notes: "Compliance details and item photos requested." }
];

const values = [
  ["Verified information first", "The page avoids fake office locations, certifications, shipment volume, licenses, and partner claims."],
  ["Clean inquiry capture", "Customers can describe goods, documents, dimensions, origin, destination, and timeline in one place."],
  ["Expandable architecture", "Static today; ready to connect to email, CRM, database, quote management, and admin tools later."]
];

const fields = [
  ["fullName", "Full name", "text", true],
  ["company", "Company", "text", false],
  ["email", "Email", "email", true],
  ["phone", "Phone / WhatsApp", "tel", true],
  ["shipmentType", "Shipment type", "text", true],
  ["incoterm", "Preferred Incoterm", "select", true, ["EXW", "FOB", "CIF", "DAP", "DDP", "Not sure"]],
  ["origin", "Origin city / port", "text", true],
  ["destination", "Destination city / port", "text", true],
  ["product", "Product description", "textarea", true],
  ["quantity", "Quantity / cartons / pallets", "text", true],
  ["weight", "Approximate weight", "text", false],
  ["dimensions", "Dimensions / volume", "text", false],
  ["mode", "Preferred mode", "select", true, ["Ocean", "Air", "Truck", "Courier", "Not sure"]],
  ["readyDate", "Cargo ready date", "date", false],
  ["documents", "Documents available", "text", false],
  ["message", "Special instructions", "textarea", false]
];

const by = (selector) => document.querySelector(selector);
const make = (tag, className, html) => {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (html) element.innerHTML = html;
  return element;
};

function renderCards(selector, items, className = "card") {
  const host = by(selector);
  if (!host) return;
  host.innerHTML = "";
  items.forEach((item) => {
    const data = Array.isArray(item)
      ? { label: "Category", title: item[0], text: item[1] }
      : item;
    host.appendChild(make("article", className, `<span>${data.label || data.code}</span><h3>${data.title}</h3><p>${data.text}</p>`));
  });
}

function renderProcess() {
  const host = by("[data-process]");
  if (!host) return;
  host.innerHTML = processSteps
    .map((step, index) => `<li><strong>${String(index + 1).padStart(2, "0")}</strong><p>${step}</p></li>`)
    .join("");
}

function renderRequests() {
  const host = by("[data-inquiries]");
  const query = by("#search")?.value.toLowerCase().trim() || "";
  const mode = by("#mode")?.value || "all";
  const status = by("#status")?.value || "all";
  if (!host) return;

  const filtered = requests.filter((request) => {
    const haystack = Object.values(request).join(" ").toLowerCase();
    return (!query || haystack.includes(query)) &&
      (mode === "all" || request.mode === mode) &&
      (status === "all" || request.status === status);
  });

  host.innerHTML = filtered.length
    ? filtered.map((request) => `
      <article class="request">
        <span>${request.mode}</span>
        <h3>${request.name}</h3>
        <p>${request.origin} → ${request.destination}</p>
        <p>${request.notes}</p>
        <em class="badge">${request.status}</em>
      </article>
    `).join("")
    : `<article class="request full"><span>No results</span><h3>Adjust filters</h3><p>No demo inquiries match the current search.</p></article>`;
}

function renderForm() {
  const form = by("[data-form]");
  if (!form) return;

  form.innerHTML = fields.map(([name, label, type, required, options]) => {
    const requiredMark = required ? " required" : "";
    const requiredText = required ? " *" : "";
    if (type === "textarea") {
      return `<label class="full">${label}${requiredText}<textarea name="${name}" rows="4"${requiredMark}></textarea></label>`;
    }
    if (type === "select") {
      return `<label>${label}${requiredText}<select name="${name}"${requiredMark}><option value="">Select</option>${options.map((option) => `<option>${option}</option>`).join("")}</select></label>`;
    }
    return `<label>${label}${requiredText}<input name="${name}" type="${type}"${requiredMark} /></label>`;
  }).join("") + `
    <label class="full consent"><input type="checkbox" name="consent" required /> I agree to be contacted about this demo shipment inquiry.</label>
    <div class="full" data-message aria-live="polite"></div>
    <button class="full" type="submit">Submit Demo Shipment Inquiry</button>
  `;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const message = form.querySelector("[data-message]");
    if (!form.checkValidity()) {
      message.className = "error";
      message.textContent = "Please complete the required fields before submitting.";
      form.reportValidity();
      return;
    }
    const reference = `GIE-${Date.now().toString().slice(-6)}`;
    message.className = "success";
    message.textContent = `Demo inquiry received. Reference: ${reference}. Backend email/database delivery can be connected later.`;
    form.reset();
  });
}

function initMenu() {
  const button = by("[data-menu]");
  const nav = by("[data-nav]");
  if (!button || !nav) return;
  button.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    button.setAttribute("aria-expanded", String(open));
  });
  nav.addEventListener("click", (event) => {
    if (event.target.tagName === "A") {
      nav.classList.remove("open");
      button.setAttribute("aria-expanded", "false");
    }
  });
}

renderCards("[data-services]", services);
renderCards("[data-categories]", categories);
renderCards("[data-lanes]", lanes, "lane");
renderCards("[data-documents]", documents, "doc");
renderCards("[data-values]", values, "value");
renderProcess();
renderRequests();
renderForm();
initMenu();

by("#search")?.addEventListener("input", renderRequests);
by("#mode")?.addEventListener("change", renderRequests);
by("#status")?.addEventListener("change", renderRequests);
