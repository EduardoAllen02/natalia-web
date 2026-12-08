const API = "https://natalia-voice.onrender.com";
const byId = id => document.getElementById(id);
const params = new URLSearchParams(location.search);
const COPY = {
  en: {
    agentLanguage: "Call language", siteLanguage: "Site", heroStart: "Call",
    heroDescription: "Natalia is an AI receptionist that answers calls and records orders, appointments or enquiries in the tools you already use.",
    restaurantDescription: "Try a restaurant call. Ask about the menu or place a test order.",
    liveTab: "Live call", menuTab: "Menu", integrationsTab: "Integrations", tabList: "Live demo",
    wakeTitle: "Start the demo", wakeDescription: "The service may take about a minute to start.", wakeButton: "Start demo",
    voiceTitle: "Choose a voice", voiceDescription: "Play a sample before you call.", voiceLabel: "Voice", preview: "Play sample", stop: "Stop sample",
    callTitle: "Call Natalia", phoneLabel: "Your calling number",
    phoneHelp: "Enter the number you’ll call from, with the country code. This matches your language and voice to the incoming call.",
    prepare: "Get ready to call", preparing: "Getting your call ready…", call: "Call",
    international: "Mexican test number. Your carrier may charge for an international call.",
    starting: "Starting the demo…", ready: "The demo is ready.", wakeError: "The demo is taking longer than expected. Try again in a moment.",
    sampleError: "This sample couldn’t play. Try again.", voiceError: "Voices for this language are unavailable at the moment.",
    invalidPhone: "Enter your number in international format, for example +41 79 123 45 67.",
    reservationReady: "Call from the number you entered. Your selection is held for up to ten minutes.",
    reservationError: "Couldn’t prepare the call. Try again.", expired: "Your selection expired. Prepare the call again.",
    menuTitle: "Lobos Pizza menu", menuDescription: "The same catalogue Natalia uses in the call. Prices are in Mexican pesos.",
    loadMenu: "Load menu", loadingMenu: "Loading the menu…", menuError: "Couldn’t load the menu. Try again.",
    packages: "Pizza deals", items: "Individual items", unavailable: "Currently unavailable",
    integrationsTitle: "What happens after the call?", posTitle: "Point of sale", crmTitle: "CRM and database",
    messagingTitle: "WhatsApp and email", calendarTitle: "Calendar", learnMore: "See what Natalia can do ↗",
    posDescription: "In this demo, Natalia checks the menu, reads back the order and records it in a test point of sale after you confirm.",
    crmDescription: "Connect Natalia to the CRM or database your team uses for customer details and call summaries.",
    messagingDescription: "Connect WhatsApp or email for customer confirmations and team notifications.",
    calendarDescription: "Connect a calendar so Natalia can check availability and book appointments or callbacks.",
  },
  it: {
    agentLanguage: "Lingua della chiamata", siteLanguage: "Sito", heroStart: "Chiama",
    heroDescription: "Natalia è una receptionist AI che risponde al telefono e registra ordini, appuntamenti e richieste negli strumenti che usi già.",
    restaurantDescription: "Prova una chiamata al ristorante. Chiedi il menu o fai un ordine di prova.",
    liveTab: "Chiamata dal vivo", menuTab: "Menu", integrationsTab: "Integrazioni", tabList: "Demo dal vivo",
    wakeTitle: "Avvia la demo", wakeDescription: "L’avvio può richiedere circa un minuto.", wakeButton: "Avvia la demo",
    voiceTitle: "Scegli una voce", voiceDescription: "Ascolta un’anteprima prima di chiamare.", voiceLabel: "Voce", preview: "Ascolta", stop: "Interrompi",
    callTitle: "Chiama Natalia", phoneLabel: "Il numero da cui chiamerai",
    phoneHelp: "Inserisci il numero da cui chiamerai, compreso il prefisso internazionale. Natalia userà la lingua e la voce che hai scelto.",
    prepare: "Prepara la chiamata", preparing: "Preparazione della chiamata…", call: "Chiama",
    international: "Numero di prova messicano. Il tuo operatore potrebbe applicare la tariffa internazionale.",
    starting: "Avvio della demo…", ready: "La demo è pronta.", wakeError: "L’avvio sta richiedendo più tempo. Riprova tra poco.",
    sampleError: "Impossibile riprodurre l’anteprima. Riprova.", voiceError: "Le voci per questa lingua non sono disponibili al momento.",
    invalidPhone: "Inserisci il numero in formato internazionale, ad esempio +41 79 123 45 67.",
    reservationReady: "Chiama dal numero che hai inserito. La selezione resta valida per dieci minuti.",
    reservationError: "Impossibile preparare la chiamata. Riprova.", expired: "La selezione è scaduta. Prepara di nuovo la chiamata.",
    menuTitle: "Menu di Lobos Pizza", menuDescription: "Lo stesso menu che Natalia consulta durante la chiamata. I prezzi sono in pesos messicani.",
    loadMenu: "Carica il menu", loadingMenu: "Caricamento del menu…", menuError: "Impossibile caricare il menu. Riprova.",
    packages: "Menu pizza", items: "Prodotti singoli", unavailable: "Al momento non disponibile",
    integrationsTitle: "Cosa succede dopo la chiamata?", posTitle: "Sistema di cassa", crmTitle: "CRM e database",
    messagingTitle: "WhatsApp ed email", calendarTitle: "Calendario", learnMore: "Scopri cosa può fare Natalia ↗",
    posDescription: "Nella demo, Natalia consulta il menu, riepiloga l’ordine e lo registra in un sistema di cassa di prova dopo la conferma.",
    crmDescription: "Collega Natalia al CRM o al database che usi per i dati dei clienti e i riepiloghi delle chiamate.",
    messagingDescription: "Collega WhatsApp o l’email per inviare conferme ai clienti e notifiche al team.",
    calendarDescription: "Collega un calendario per verificare la disponibilità e prenotare appuntamenti o richiami.",
  },
};

const PRODUCT_NAMES = {
  "ref-toronja-600": ["Squirt grapefruit soda · 600 ml", "Squirt al pompelmo · 600 ml"],
  "ref-naranja-600": ["Mirinda orange soda · 600 ml", "Mirinda all’arancia · 600 ml"],
  "ref-agua-600": ["Water · 600 ml", "Acqua · 600 ml"],
  "ref-agua-1500": ["Water · 1.5 L", "Acqua · 1,5 L"],
  "pizza-pepperoni-ch": ["Small pepperoni pizza", "Pizza al salame piccante · piccola"],
  "pizza-pepperoni-md": ["Medium pepperoni pizza", "Pizza al salame piccante · media"],
  "pizza-pepperoni-gr": ["Large pepperoni pizza", "Pizza al salame piccante · grande"],
  "pizza-hawaiana-md": ["Medium Hawaiian pizza", "Pizza hawaiana · media"],
  "pizza-hawaiana-gr": ["Large Hawaiian pizza", "Pizza hawaiana · grande"],
  "pizza-veggie-md": ["Medium vegetarian pizza", "Pizza vegetariana · media"],
  "pizza-bbq-gr": ["Large BBQ chicken pizza", "Pizza al pollo BBQ · grande"],
  "pizza-4quesos-md": ["Medium four-cheese pizza", "Pizza ai quattro formaggi · media"],
  "alitas-6": ["Chicken wings · 6 pieces", "Alette di pollo · 6 pezzi"],
  "alitas-12": ["Chicken wings · 12 pieces", "Alette di pollo · 12 pezzi"],
  "extra-aderezo": ["Ranch dressing", "Salsa ranch"],
  "extra-pan-ajo": ["Garlic bread · 4 pieces", "Pane all’aglio · 4 pezzi"],
  "postre-brownie": ["Brownie with ice cream", "Brownie con gelato"],
  "postre-choco": ["Chocolate lava cake", "Tortino al cioccolato"],
};

const PACKAGE_NAMES = {
  "pkg-1": ["Personal", "Individuale"], "pkg-2": ["For two", "Per due"],
  "pkg-3": ["Family", "Famiglia"], "pkg-4": ["Two pizzas", "Due pizze"],
  "pkg-5": ["Party", "Festa"], "pkg-6": ["Chicken wings combo", "Menu con alette"],
  "pkg-7": ["Big party", "Grande festa"], "pkg-8": ["Vegetarian", "Vegetariano"],
};

let siteLanguage = params.get("lang") === "it" || (!params.has("lang") && navigator.language.startsWith("it")) ? "it" : "en";
let agentLanguage = params.get("voice") === "it" || (!params.has("voice") && siteLanguage === "it") ? "it" : "es";
const selectedVoice = { es: "natalia", it: "it-1" };
let backend;
let waking;
let wakeStatus = "";
let catalog;
let menuStatus = "";
let voiceStatus = "";
let callStatus = "";
let callBusy = false;
let reservation;
let expiryTimer;
let audio;

const text = key => COPY[siteLanguage][key] ?? "";
const voiceName = (label, key) => /^voz-\d+$/.test(key)
  ? (siteLanguage === "it" ? "Voce " : "Voice ") + key.slice(4)
  : key === "natalia" ? "Natalia" : label;

function render() {
  document.documentElement.lang = siteLanguage;
  document.title = siteLanguage === "it" ? "Prova Natalia dal vivo | Natem" : "Try Natalia live | Natem";
  byId("site-language").value = siteLanguage;
  document.querySelectorAll("[data-copy]").forEach(node => { node.textContent = text(node.dataset.copy); });
  document.querySelector("[role=tablist]").setAttribute("aria-label", text("tabList"));
  document.querySelectorAll("input[name=agent-language]").forEach(input => { input.checked = input.value === agentLanguage; });
  const sampleQuestion = byId("sample-question");
  sampleQuestion.lang = agentLanguage;
  sampleQuestion.textContent = agentLanguage === "it" ? "«Quanto costa il pacchetto numero uno?»" : "«¿Cuánto cuesta el paquete número uno?»";

  const voices = backend?.voices[agentLanguage] ?? [];
  if (voices.length && !voices.some(({ key }) => key === selectedVoice[agentLanguage])) {
    selectedVoice[agentLanguage] = voices[0].key;
  }
  const voice = byId("voice");
  voice.setAttribute("aria-label", text("voiceLabel"));
  const nextOptions = voices.map(({ key, label }) => new Option(voiceName(label, key), key, false, key === selectedVoice[agentLanguage]));
  voice.replaceChildren(...nextOptions);
  byId("wake").disabled = Boolean(waking || backend);
  byId("wake").hidden = Boolean(backend);
  byId("backend-status").textContent = text(wakeStatus);
  voice.disabled = !voices.length;
  byId("preview").disabled = !voices.length;
  byId("preview").textContent = text(audio ? "stop" : "preview");
  byId("voice-status").textContent = text(voiceStatus || (backend && !voices.length ? "voiceError" : ""));
  byId("caller").disabled = !voices.length;
  byId("prepare").disabled = !voices.length || callBusy;
  byId("prepare").textContent = text(callBusy ? "preparing" : "prepare");
  byId("call-status").textContent = text(callStatus);
  byId("dial").hidden = !reservation;
  if (reservation) {
    const target = byId("phone-link");
    target.href = `tel:${reservation.phone}`;
    target.textContent = `${text("call")} ${reservation.phone.replace(/^(\+52)(\d{3})(\d{3})(\d{4})$/, "$1 $2 $3 $4")}`;
  }
  byId("menu-load").disabled = menuStatus === "loadingMenu";
  byId("menu-load").hidden = Boolean(catalog);
  byId("menu-status").textContent = text(menuStatus);
  if (catalog) renderMenu();
}

function stopSample() {
  if (audio) audio.pause();
  audio = undefined;
}

function clearReservation(status = "") {
  clearTimeout(expiryTimer);
  reservation = undefined;
  callStatus = status;
}

async function fetchJson(route, options) {
  const response = await fetch(API + route, { cache: "no-store", signal: AbortSignal.timeout(12500), ...options });
  if (!response.ok) throw new Error(String(response.status));
  return response.json();
}

async function waitForBackend() {
  const deadline = Date.now() + 120000;
  while (Date.now() < deadline) {
    try {
      const status = await fetchJson("/demo/public");
      if (status.ready) return status;
    } catch { /* A sleeping service may time out before it is ready. */ }
    await new Promise(resolve => setTimeout(resolve, 2500));
  }
  throw new Error("wake timeout");
}

function ensureBackend() {
  if (backend) return Promise.resolve(backend);
  if (waking) return waking;
  wakeStatus = "starting";
  waking = waitForBackend()
    .then(status => {
      backend = status;
      wakeStatus = "ready";
      return status;
    })
    .catch(error => {
      wakeStatus = "wakeError";
      throw error;
    })
    .finally(() => {
      waking = undefined;
      render();
    });
  render();
  return waking;
}

function formatPrice(price) {
  return new Intl.NumberFormat(siteLanguage === "it" ? "it-IT" : "en-GB", {
    style: "currency", currency: "MXN", currencyDisplay: "code", minimumFractionDigits: 0,
  }).format(price);
}

function productName(product) {
  return PRODUCT_NAMES[product.id]?.[siteLanguage === "it" ? 1 : 0] ?? product.name;
}

function menuGroup(title, items) {
  const section = document.createElement("section");
  section.className = "menu-group";
  const heading = document.createElement("h3");
  heading.textContent = text(title);
  const list = document.createElement("ul");
  list.className = "menu-list";
  for (const { name, price, details, available } of items) {
    const item = document.createElement("li");
    item.className = "menu-item";
    const row = document.createElement("div");
    const label = document.createElement("span");
    const priceLabel = document.createElement("strong");
    label.textContent = name;
    priceLabel.textContent = formatPrice(price);
    row.append(label, priceLabel);
    item.append(row);
    if (details || !available) {
      const description = document.createElement("p");
      description.textContent = [details, !available && text("unavailable")].filter(Boolean).join(" · ");
      item.append(description);
    }
    list.append(item);
  }
  section.append(heading, list);
  return section;
}

function renderMenu() {
  const products = new Map(catalog.products.map(product => [product.id, product]));
  const packages = catalog.packages.map(pkg => ({
    ...pkg,
    name: PACKAGE_NAMES[pkg.id] ? `${siteLanguage === "it" ? "Menu" : "Deal"} ${pkg.id.slice(4)} · ${PACKAGE_NAMES[pkg.id][siteLanguage === "it" ? 1 : 0]}` : pkg.name,
    details: pkg.includes.map(part => {
      const product = products.get(part.productId);
      return product ? `${part.quantity} × ${productName(product)}` : "";
    }).filter(Boolean).join(", "),
  }));
  const items = catalog.products.map(product => ({ ...product, name: productName(product) }));
  byId("menu").replaceChildren(menuGroup("packages", packages), menuGroup("items", items));
}

async function loadMenu() {
  if (catalog || menuStatus === "loadingMenu") return;
  menuStatus = "loadingMenu";
  render();
  try {
    await ensureBackend();
    catalog = await fetchJson("/catalog");
    menuStatus = "";
  } catch {
    menuStatus = "menuError";
  }
  render();
}

byId("site-language").addEventListener("change", event => {
  siteLanguage = event.target.value;
  render();
});
document.querySelectorAll("input[name=agent-language]").forEach(input => input.addEventListener("change", () => {
  agentLanguage = input.value;
  stopSample();
  voiceStatus = "";
  clearReservation();
  render();
}));
byId("wake").addEventListener("click", () => ensureBackend().catch(() => {}));
byId("voice").addEventListener("change", event => {
  stopSample();
  voiceStatus = "";
  selectedVoice[agentLanguage] = event.target.value;
  clearReservation();
  render();
});
byId("preview").addEventListener("click", async () => {
  voiceStatus = "";
  if (audio) {
    stopSample();
    render();
    return;
  }
  const query = new URLSearchParams({ language: agentLanguage, voice: selectedVoice[agentLanguage] });
  const preview = new Audio(`${API}/demo/public/sample?${query}`);
  audio = preview;
  preview.onended = () => {
    if (audio === preview) stopSample();
    render();
  };
  render();
  try {
    await preview.play();
  } catch {
    if (audio !== preview) return;
    stopSample();
    voiceStatus = "sampleError";
    render();
  }
});

function callingNumber() {
  return byId("caller").value.trim().replace(/[\s().-]/g, "").replace(/^00/, "+");
}

byId("caller").addEventListener("input", () => {
  clearReservation();
  render();
});
byId("call-form").addEventListener("submit", async event => {
  event.preventDefault();
  if (callBusy || !backend) return;
  const caller = callingNumber();
  if (!/^\+[1-9]\d{6,14}$/.test(caller)) {
    callStatus = "invalidPhone";
    render();
    return;
  }
  stopSample();
  clearReservation();
  callBusy = true;
  render();
  const language = agentLanguage;
  const voice = selectedVoice[language];
  try {
    const response = await fetchJson("/demo/public/call", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ caller, language, voice }),
    });
    if (caller === callingNumber() && language === agentLanguage && voice === selectedVoice[agentLanguage]) {
      reservation = response;
      callStatus = "reservationReady";
      expiryTimer = setTimeout(() => {
        clearReservation("expired");
        render();
      }, response.expiresInSeconds * 1000);
    }
  } catch {
    callStatus = "reservationError";
  } finally {
    callBusy = false;
    render();
  }
});

const tabs = [...document.querySelectorAll("[role=tab]")];
function selectTab(tab) {
  for (const candidate of tabs) {
    const selected = candidate === tab;
    candidate.setAttribute("aria-selected", String(selected));
    candidate.tabIndex = selected ? 0 : -1;
    byId(candidate.getAttribute("aria-controls")).hidden = !selected;
  }
  if (tab.id === "tab-menu" && backend) void loadMenu();
}
tabs.forEach((tab, index) => {
  tab.addEventListener("click", () => selectTab(tab));
  tab.addEventListener("keydown", event => {
    const target = {
      ArrowLeft: (index - 1 + tabs.length) % tabs.length,
      ArrowRight: (index + 1) % tabs.length,
      Home: 0, End: tabs.length - 1,
    }[event.key];
    if (target === undefined) return;
    event.preventDefault();
    selectTab(tabs[target]);
    tabs[target].focus();
  });
});
byId("menu-load").addEventListener("click", loadMenu);

setInterval(() => {
  if (backend && !document.hidden) void fetchJson("/demo/public").catch(() => {});
}, 4 * 60 * 1000);
render();
