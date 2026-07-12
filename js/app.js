import {
  calculateShipping,
  destinations,
  fallbackExchange,
  findDestination,
} from "./rates.js";

const elements = {
  destination: document.querySelector("#destination"),
  channel: document.querySelector("#channel"),
  cargoType: document.querySelector("#cargo-type"),
  grams: document.querySelector("#grams"),
  error: document.querySelector("#form-error"),
  localTotal: document.querySelector("#local-total"),
  cnyTotal: document.querySelector("#cny-total"),
  band: document.querySelector("#matched-band"),
  parcelCost: document.querySelector("#parcel-cost"),
  weightCost: document.querySelector("#weight-cost"),
  formula: document.querySelector("#formula"),
  rateText: document.querySelector("#exchange-rate"),
  rateStatus: document.querySelector("#rate-status"),
  rateTableBody: document.querySelector("#rate-table-body"),
  tableCaption: document.querySelector("#rate-table-caption"),
  refreshRate: document.querySelector("#refresh-rate"),
  quickWeights: document.querySelectorAll("[data-grams]"),
};

let exchange = fallbackExchange;
let exchangeIsLive = false;

const money = (value, currency) =>
  new Intl.NumberFormat("zh-CN", {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);

const number = (value, digits = 2) =>
  new Intl.NumberFormat("zh-CN", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(value);

const setOptions = (select, options, selectedValue) => {
  select.replaceChildren(
    ...options.map(({ value, label }) => {
      const option = document.createElement("option");
      option.value = value;
      option.textContent = label;
      option.selected = value === selectedValue;
      return option;
    }),
  );
};

const currentDestination = () => findDestination(elements.destination.value);

const updateRouteOptions = () => {
  const destination = currentDestination();
  const previousChannel = elements.channel.value;
  const channels = Object.keys(destination.channels);
  const channel = channels.includes(previousChannel) ? previousChannel : channels[0];
  setOptions(
    elements.channel,
    channels.map((value) => ({ value, label: value })),
    channel,
  );
  updateCargoOptions();
};

const updateCargoOptions = () => {
  const destination = currentDestination();
  const previousCargoType = elements.cargoType.value;
  const cargoTypes = Object.keys(destination.channels[elements.channel.value]);
  const cargoType = cargoTypes.includes(previousCargoType)
    ? previousCargoType
    : cargoTypes[0];
  setOptions(
    elements.cargoType,
    cargoTypes.map((value) => ({ value, label: value })),
    cargoType,
  );
  renderRateTable();
  renderResult();
};

const renderRateTable = () => {
  const destination = currentDestination();
  const rateBands =
    destination.channels[elements.channel.value][elements.cargoType.value];
  elements.tableCaption.textContent = `${destination.name} · ${elements.channel.value} · ${elements.cargoType.value} · ${destination.currency}`;
  elements.rateTableBody.replaceChildren(
    ...rateBands.map((rateBand) => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${rateBand.label}</td>
        <td>${number(rateBand.perParcel)} ${destination.currency}</td>
        <td>${number(rateBand.perKg)} ${destination.currency}</td>
      `;
      return row;
    }),
  );
};

const renderExchange = (currency) => {
  const cnyPerLocal = 1 / exchange.cnyToLocal[currency];
  elements.rateText.textContent = `1 ${currency} = ${number(cnyPerLocal, 4)} CNY`;
  elements.rateStatus.textContent = exchangeIsLive
    ? `实时汇率 · ${exchange.date}`
    : `备用汇率 · ${exchange.date}`;
  elements.rateStatus.dataset.live = String(exchangeIsLive);
  return cnyPerLocal;
};

const renderResult = () => {
  try {
    const grams = Number(elements.grams.value);
    const result = calculateShipping({
      destinationId: elements.destination.value,
      channel: elements.channel.value,
      cargoType: elements.cargoType.value,
      grams,
    });
    const { currency } = result.destination;
    const cnyPerLocal = renderExchange(currency);
    const cnyTotal = result.localTotal * cnyPerLocal;
    elements.error.textContent = "";
    elements.localTotal.textContent = money(result.localTotal, currency);
    elements.cnyTotal.textContent = money(cnyTotal, "CNY");
    elements.band.textContent = result.selectedBand.label;
    elements.parcelCost.textContent = money(
      result.selectedBand.perParcel,
      currency,
    );
    elements.weightCost.textContent = money(result.weightCost, currency);
    elements.formula.textContent = `${number(result.selectedBand.perParcel)} + ${number(result.selectedBand.perKg)} ÷ 1,000 × ${grams.toLocaleString("zh-CN")} = ${number(result.localTotal)} ${currency}`;
  } catch (error) {
    elements.error.textContent = error.message;
  }
};

const loadExchangeRates = async () => {
  elements.refreshRate.disabled = true;
  elements.rateStatus.textContent = "正在更新汇率…";
  try {
    const currencies = Object.keys(fallbackExchange.cnyToLocal).join(",");
    const response = await fetch(
      `https://api.frankfurter.dev/v1/latest?base=CNY&symbols=${currencies}`,
      { cache: "no-store" },
    );
    if (!response.ok) {
      throw new Error(`汇率接口返回 ${response.status}`);
    }
    const data = await response.json();
    const isComplete = Object.keys(fallbackExchange.cnyToLocal).every(
      (currency) => Number.isFinite(data.rates?.[currency]),
    );
    if (!isComplete) {
      throw new Error("汇率数据不完整");
    }
    exchange = { date: data.date, cnyToLocal: data.rates };
    exchangeIsLive = true;
  } catch {
    exchange = fallbackExchange;
    exchangeIsLive = false;
  } finally {
    elements.refreshRate.disabled = false;
    renderResult();
  }
};

setOptions(
  elements.destination,
  destinations.map(({ id, name, currency }) => ({
    value: id,
    label: `${name}（${currency}）`,
  })),
  "italy",
);
updateRouteOptions();

elements.destination.addEventListener("change", updateRouteOptions);
elements.channel.addEventListener("change", updateCargoOptions);
elements.cargoType.addEventListener("change", () => {
  renderRateTable();
  renderResult();
});
elements.grams.addEventListener("input", renderResult);
elements.refreshRate.addEventListener("click", loadExchangeRates);
elements.quickWeights.forEach((button) => {
  button.addEventListener("click", () => {
    elements.grams.value = button.dataset.grams;
    renderResult();
  });
});

loadExchangeRates();
