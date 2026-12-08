"use strict";

const API = "https://natalia-voice.onrender.com";
const byId = id => document.getElementById(id);
const params = new URLSearchParams(location.search);
const COPY = {
  es: {
    agentLanguage: "Idioma de la llamada", siteLanguage: "Sitio", heroStart: "Llama a",
    heroDescription: "Natalia atiende el teléfono y registra pedidos, citas o solicitudes en los sistemas que ya usa tu equipo.",
    restaurantDescription: "Pregunta por el menú o haz un pedido de prueba.",
    liveTab: "Llamada en vivo", menuTab: "Menú", integrationsTab: "Integraciones", tabList: "Demo en vivo",
    wakeTitle: "Inicia la demo", wakeDescription: "El servicio puede tardar alrededor de un minuto en arrancar.", wakeButton: "Iniciar demo",
    voiceTitle: "Elige una voz", voiceDescription: "Escucha las muestras y elige quién contestará.", play: "Escuchar", stop: "Detener",
    callTitle: "Llama a Natalia", phoneHelp: "Cuando la voz esté lista, llama al número de la demo.", call: "Llamar al", retry: "Reintentar",
    international: "Número de prueba de México. Tu operador puede cobrar la llamada internacional.",
    starting: "Iniciando la demo…", ready: "La demo está lista.", wakeError: "La demo está tardando más de lo habitual. Intenta otra vez.",
    sampleError: "No se pudo reproducir la muestra. Intenta otra vez.", voiceError: "Por ahora no hay voces disponibles en este idioma.",
    saving: "Aplicando la voz…", callReady: "La voz seleccionada está lista para las llamadas nuevas.", selectionError: "No se pudo aplicar la voz.",
    menuKicker: "Menú de la casa", menuDescription: "Precios en pesos mexicanos", menuEuros: "Precios en euros", packages: "Paquetes", unavailable: "Agotado",
    pizza: "Pizzas", alitas: "Alitas", refresco: "Bebidas", extra: "Acompañamientos", postre: "Postres",
    integrationsStart: "¿Qué pasa", during: "durante", integrationsJoin: "y", after: "después", integrationsEnd: "de la llamada?",
    duringHeading: "Durante la llamada", afterHeading: "Después de la llamada", voiceWorkTitle: "Atención y confirmación",
    voiceWorkDescription: "Natalia consulta el menú, responde preguntas y lee el pedido completo antes de confirmar.",
    posTitle: "Punto de venta", posDescription: "En esta demo, el pedido confirmado queda registrado en un punto de venta de prueba.",
    crmTitle: "CRM y base de datos", crmDescription: "Conecta el sistema de tu equipo para guardar los datos y el resumen de cada llamada.",
    messagingTitle: "WhatsApp y correo", messagingDescription: "Envía confirmaciones al cliente o avisos al equipo cuando termine la llamada.",
    calendarTitle: "Calendario", calendarDescription: "Con una agenda conectada, puede consultar horarios y reservar citas o devoluciones de llamada.",
    learnMore: "Conoce qué puede hacer Natalia ↗",
  },
  en: {
    agentLanguage: "Call language", siteLanguage: "Site", heroStart: "Call",
    heroDescription: "Natalia is an AI receptionist that answers calls and records orders, appointments or enquiries in the tools you already use.",
    restaurantDescription: "Ask about the menu or place a test order.",
    liveTab: "Live call", menuTab: "Menu", integrationsTab: "Integrations", tabList: "Live demo",
    wakeTitle: "Start the demo", wakeDescription: "The service may take about a minute to start.", wakeButton: "Start demo",
    voiceTitle: "Choose a voice", voiceDescription: "Play a sample and choose who will answer.", play: "Play", stop: "Stop",
    callTitle: "Call Natalia", phoneHelp: "When the voice is ready, call the demo number.", call: "Call", retry: "Try again",
    international: "Mexican test number. Your carrier may charge for an international call.",
    starting: "Starting the demo…", ready: "The demo is ready.", wakeError: "The demo is taking longer than usual. Try again.",
    sampleError: "The sample couldn’t play. Try again.", voiceError: "Voices for this language are unavailable right now.",
    saving: "Applying the voice…", callReady: "The selected voice is ready for new calls.", selectionError: "Couldn’t apply the selected voice.",
    menuKicker: "House menu", menuDescription: "Prices in Mexican pesos", menuEuros: "Prices in euros", packages: "Pizza deals", unavailable: "Sold out",
    pizza: "Pizzas", alitas: "Chicken wings", refresco: "Drinks", extra: "Sides", postre: "Desserts",
    integrationsStart: "What happens", during: "during", integrationsJoin: "and", after: "after", integrationsEnd: "the call?",
    duringHeading: "During the call", afterHeading: "After the call", voiceWorkTitle: "Answering and confirming",
    voiceWorkDescription: "Natalia checks the menu, answers questions and reads back the order for confirmation.",
    posTitle: "Point of sale", posDescription: "In this demo, Natalia enters the confirmed order into a test point of sale.",
    crmTitle: "CRM and database", crmDescription: "Connect your team’s system to save customer details and a call summary.",
    messagingTitle: "WhatsApp and email", messagingDescription: "Send a customer confirmation or notify your team when the call ends.",
    calendarTitle: "Calendar", calendarDescription: "When a calendar is connected, Natalia can check availability and book appointments or callbacks.",
    learnMore: "See what Natalia can do ↗",
  },
  it: {
    agentLanguage: "Lingua della chiamata", siteLanguage: "Sito", heroStart: "Chiama",
    heroDescription: "Natalia è una receptionist AI che risponde al telefono e registra ordini, appuntamenti e richieste negli strumenti che usi già.",
    restaurantDescription: "Chiedi il menu o fai un ordine di prova.",
    liveTab: "Chiamata dal vivo", menuTab: "Menu", integrationsTab: "Integrazioni", tabList: "Demo dal vivo",
    wakeTitle: "Avvia la demo", wakeDescription: "L’avvio può richiedere circa un minuto.", wakeButton: "Avvia la demo",
    voiceTitle: "Scegli una voce", voiceDescription: "Ascolta le anteprime e scegli chi risponderà.", play: "Ascolta", stop: "Interrompi",
    callTitle: "Chiama Natalia", phoneHelp: "Quando la voce è pronta, chiama il numero della demo.", call: "Chiama", retry: "Riprova",
    international: "Numero di prova messicano. Il tuo operatore potrebbe applicare la tariffa internazionale.",
    starting: "Avvio della demo…", ready: "La demo è pronta.", wakeError: "L’avvio sta richiedendo più tempo. Riprova tra poco.",
    sampleError: "Impossibile riprodurre l’anteprima. Riprova.", voiceError: "Le voci per questa lingua non sono disponibili al momento.",
    saving: "Impostazione della voce…", callReady: "La voce scelta è pronta per le nuove chiamate.", selectionError: "Impossibile impostare la voce.",
    menuKicker: "Menu della casa", menuDescription: "Prezzi in pesos messicani", menuEuros: "Prezzi in euro", packages: "Menu pizza", unavailable: "Esaurito",
    pizza: "Pizze", alitas: "Alette di pollo", refresco: "Bevande", extra: "Contorni", postre: "Dolci",
    integrationsStart: "Cosa succede", during: "durante", integrationsJoin: "e", after: "dopo", integrationsEnd: "la chiamata?",
    duringHeading: "Durante la chiamata", afterHeading: "Dopo la chiamata", voiceWorkTitle: "Risposta e conferma",
    voiceWorkDescription: "Natalia consulta il menu, risponde alle domande e riepiloga l’ordine prima di confermarlo.",
    posTitle: "Sistema di cassa", posDescription: "Nella demo, Natalia inserisce l’ordine confermato in un sistema di cassa di prova.",
    crmTitle: "CRM e database", crmDescription: "Collega il sistema del tuo team per salvare i dati dei clienti e il riepilogo delle chiamate.",
    messagingTitle: "WhatsApp ed email", messagingDescription: "Invia una conferma al cliente o una notifica al team al termine della chiamata.",
    calendarTitle: "Calendario", calendarDescription: "Con un calendario collegato, Natalia verifica la disponibilità e prenota appuntamenti o richiami.",
    learnMore: "Scopri cosa può fare Natalia ↗",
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


const LOCALES = { es: "es-MX", en: "en-GB", it: "it-IT" };
let siteLanguage = Object.hasOwn(LOCALES, params.get("lang")) ? params.get("lang") : "es";
let agentLanguage = params.get("voice") === "it" || (!params.has("voice") && siteLanguage === "it") ? "it" : "es";
const selectedVoice = { es: "natalia", it: "it-1" };
let backend;
let waking;
let wakeStatus = "";
let voiceStatus = "";
let callStatus = "";
let phone;
let selectionNumber = 0;
let selections = Promise.resolve();
let lastMenuPresentation;

const text = key => COPY[siteLanguage][key] ?? "";
const voiceName = ({ label, key }) => {
  if (key === "natalia") return "Natalia";
  const number = key.match(/^(?:voz|it)-(\d+)$/)?.[1];
  return number ? `${{ es: "Voz", en: "Voice", it: "Voce" }[siteLanguage]} ${number}` : label;
};

const picker = new VoicePicker(byId("demo-voices"), {
  labels: () => ({ play: text("play"), stop: text("stop") }),
  fetchSample: (language, voice) => fetch(`${API}/demo/public/sample?${new URLSearchParams({ language, voice, v: "lobos-production" })}`, {
    signal: AbortSignal.timeout(15000),
  }),
  onSelect: voice => {
    selectedVoice[agentLanguage] = voice;
    applyVoice();
  },
  onError: () => {
    voiceStatus = "sampleError";
    render();
  },
});

function render() {
  document.documentElement.lang = siteLanguage;
  document.title = { es: "Prueba a Natalia en vivo", en: "Try Natalia live", it: "Prova Natalia dal vivo" }[siteLanguage] + " | Natem";
  byId("site-language").value = siteLanguage;
  document.querySelectorAll("[data-copy]").forEach(node => { node.textContent = text(node.dataset.copy); });
  document.querySelector("[role=tablist]").setAttribute("aria-label", text("tabList"));
  document.querySelectorAll("input[name=agent-language]").forEach(input => { input.checked = input.value === agentLanguage; });
  const example = byId("sample-question");
  example.lang = agentLanguage;
  example.textContent = agentLanguage === "it" ? "«Quanto costa il pacchetto numero uno?»" : "«¿Cuánto cuesta el paquete número uno?»";

  const voices = backend?.voices[agentLanguage] ?? [];
  if (voices.length && !voices.some(({ key }) => key === selectedVoice[agentLanguage])) {
    selectedVoice[agentLanguage] = voices[0].key;
  }
  picker.setVoices(agentLanguage, voices.map(voice => ({ key: voice.key, label: voiceName(voice) })), selectedVoice[agentLanguage]);
  byId("wake").disabled = Boolean(waking);
  byId("wake").hidden = Boolean(backend);
  byId("wake-help").hidden = Boolean(backend);
  byId("backend-status").textContent = text(wakeStatus);
  byId("voice-status").textContent = text(voiceStatus || (backend && !voices.length ? "voiceError" : ""));
  byId("call-status").textContent = text(callStatus);
  byId("retry-voice").hidden = callStatus !== "selectionError";
  byId("dial").hidden = !phone;
  if (phone) {
    byId("phone-link").href = `tel:${phone}`;
    byId("phone-link").textContent = `${text("call")} ${phone.replace(/^(\+52)(\d{3})(\d{3})(\d{4})$/, "$1 $2 $3 $4")}`;
  }
  const menuPresentation = `${siteLanguage}/${agentLanguage}`;
  if (menuPresentation !== lastMenuPresentation) {
    lastMenuPresentation = menuPresentation;
    byId("menu-currency").textContent = text(agentLanguage === "it" ? "menuEuros" : "menuDescription");
    renderMenu();
  }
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
    } catch { /* Cold starts may time out until the server is ready. */ }
    await new Promise(resolve => setTimeout(resolve, 2500));
  }
  throw new Error("wake timeout");
}

function wake() {
  if (backend || waking) return;
  wakeStatus = "starting";
  waking = waitForBackend()
    .then(status => {
      backend = status;
      wakeStatus = "ready";
      render();
      applyVoice();
    })
    .catch(() => { wakeStatus = "wakeError"; })
    .finally(() => {
      waking = undefined;
      render();
    });
  render();
}

function applyVoice() {
  voiceStatus = "";
  phone = undefined;
  const language = agentLanguage;
  const voice = selectedVoice[language];
  const number = ++selectionNumber;
  if (!backend?.voices[language].some(item => item.key === voice)) {
    callStatus = "";
    render();
    return;
  }

  callStatus = "saving";
  render();
  selections = selections.then(async () => {
    if (number !== selectionNumber) return;
    try {
      const result = await fetchJson("/demo/public/selection", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ language, voice }),
      });
      if (number !== selectionNumber) return;
      if (!/^\+[1-9]\d{6,14}$/.test(result.phone)) throw new Error("no_phone");
      phone = result.phone;
      callStatus = "callReady";
    } catch {
      if (number !== selectionNumber) return;
      callStatus = "selectionError";
    }
    render();
  });
}

function localName(product) {
  if (siteLanguage === "es") return product[1];
  return PRODUCT_NAMES[product[0]]?.[siteLanguage === "it" ? 1 : 0] ?? product[1];
}

function formatPrice(price) {
  const euros = agentLanguage === "it";
  const amount = euros ? Math.round(price * window.LOBOS_MENU.euroCentsPerPeso) / 100 : price;
  return new Intl.NumberFormat(LOCALES[siteLanguage], {
    style: "currency", currency: euros ? "EUR" : "MXN", maximumFractionDigits: 2, minimumFractionDigits: 0, currencyDisplay: "narrowSymbol",
  }).format(amount);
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
    const rule = document.createElement("span");
    rule.className = "menu-price-rule";
    rule.setAttribute("aria-hidden", "true");
    const priceLabel = document.createElement("strong");
    label.textContent = name;
    priceLabel.textContent = formatPrice(price);
    row.append(label, rule, priceLabel);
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
  const products = new Map(window.LOBOS_MENU.products.map(product => [product[0], product]));
  const deals = window.LOBOS_MENU.packages.map(([id, name, price, includes, available]) => {
    const translated = PACKAGE_NAMES[id];
    return {
      name: siteLanguage !== "es" && translated
        ? `${siteLanguage === "it" ? "Menu" : "Deal"} ${id.slice(4)} · ${translated[siteLanguage === "it" ? 1 : 0]}` : name,
      price, available,
      details: includes.map(([productId, number]) => {
        const product = products.get(productId);
        return product ? `${number} × ${localName(product)}` : "";
      }).filter(Boolean).join(" · "),
    };
  });
  const groups = ["pizza", "alitas", "refresco", "extra", "postre"].map(category => menuGroup(category,
    window.LOBOS_MENU.products.filter(product => product[3] === category)
      .map(product => ({ name: localName(product), price: product[2], available: product[4] })),
  ));
  const packages = menuGroup("packages", deals);
  packages.classList.add("menu-deals");
  const items = document.createElement("div");
  items.className = "menu-categories";
  items.append(...groups);
  byId("menu").replaceChildren(packages, items);
}

byId("site-language").addEventListener("change", event => {
  siteLanguage = event.target.value;
  render();
});
document.querySelectorAll("input[name=agent-language]").forEach(input => input.addEventListener("change", () => {
  agentLanguage = input.value;
  render();
  applyVoice();
}));
byId("wake").addEventListener("click", wake);
byId("retry-voice").addEventListener("click", applyVoice);

const tabs = [...document.querySelectorAll("[role=tab]")];
function selectTab(tab) {
  for (const candidate of tabs) {
    const selected = candidate === tab;
    candidate.setAttribute("aria-selected", String(selected));
    candidate.tabIndex = selected ? 0 : -1;
    byId(candidate.getAttribute("aria-controls")).hidden = !selected;
  }
  if (tab.id !== "tab-live") picker.stop();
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

setInterval(() => {
  if (backend && !document.hidden) void fetchJson("/demo/public").catch(() => {});
}, 4 * 60 * 1000);
render();
