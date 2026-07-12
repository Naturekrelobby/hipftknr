const band = (maxGrams, label, perParcel, perKg) => ({
  maxGrams,
  label,
  perParcel,
  perKg,
});

const standardBands = (values) => [
  band(300, "0–300g（含）", ...values[0]),
  band(500, "301–500g（含）", ...values[1]),
  band(1000, "501–1,000g（含）", ...values[2]),
  band(2000, "1,001–2,000g（含）", ...values[3]),
  band(30000, "2,001–30,000g（含）", ...values[4]),
];

const japanBands = (values) => [
  band(500, "0–500g（含）", ...values[0]),
  band(1000, "501–1,000g（含）", ...values[1]),
  band(2000, "1,001–2,000g（含）", ...values[2]),
  band(5000, "2,001–5,000g（含）", ...values[3]),
  band(10000, "5,001–10,000g（含）", ...values[4]),
  band(20000, "10,001–20,000g（含）", ...values[5]),
  band(30000, "20,001–30,000g（含）", ...values[6]),
];

export const destinations = [
  {
    id: "japan",
    name: "日本",
    currency: "JPY",
    source: "Excel",
    channels: {
      Standard: {
        普货: japanBands([
          [545, 340],
          [560, 340],
          [590, 340],
          [590, 405],
          [590, 415],
          [590, 425],
          [590, 435],
        ]),
        "特货/敏货": japanBands([
          [555, 400],
          [580, 420],
          [610, 420],
          [610, 510],
          [610, 525],
          [610, 535],
          [610, 545],
        ]),
      },
    },
  },
  {
    id: "france",
    name: "法国",
    currency: "EUR",
    source: "Excel",
    channels: {
      Standard: {
        普货: standardBands([
          [3.15, 7.6],
          [3.15, 7.6],
          [3.15, 7.7],
          [3.15, 7.7],
          [3.15, 7.8],
        ]),
        特货: standardBands([
          [3.15, 8],
          [3.15, 8],
          [3.15, 8.1],
          [3.15, 8.1],
          [3.15, 8.1],
        ]),
        敏货: standardBands([
          [3.15, 8.1],
          [3.15, 8.2],
          [3.15, 8.2],
          [3.15, 8.2],
          [3.15, 8.2],
        ]),
      },
    },
  },
  {
    id: "germany",
    name: "德国",
    currency: "EUR",
    source: "Excel",
    channels: {
      Standard: {
        普货: standardBands([
          [2.9, 8.4],
          [2.85, 8.35],
          [2.85, 8.35],
          [2.85, 8.1],
          [2.85, 8],
        ]),
        特货: standardBands([
          [3.1, 8.4],
          [3, 8.4],
          [3, 8.3],
          [3, 8.2],
          [3, 8.1],
        ]),
        敏货: standardBands([
          [3.1, 8.5],
          [3, 8.4],
          [3, 8.4],
          [3, 8.3],
          [3, 8.2],
        ]),
      },
    },
  },
  {
    id: "spain",
    name: "西班牙",
    currency: "EUR",
    source: "Excel",
    channels: {
      Standard: {
        普货: standardBands([
          [2.65, 6.8],
          [2.7, 6.8],
          [2.7, 6.8],
          [2.7, 6.85],
          [2.7, 6.85],
        ]),
        特货: standardBands([
          [2.7, 7.4],
          [2.7, 7.4],
          [2.7, 7.45],
          [2.7, 7.55],
          [2.7, 7.8],
        ]),
        敏货: standardBands([
          [2.85, 7.4],
          [2.75, 7.7],
          [2.75, 7.8],
          [2.75, 8],
          [2.75, 8.2],
        ]),
      },
    },
  },
  {
    id: "spain-remote",
    name: "西班牙（偏远地区）",
    currency: "EUR",
    source: "Excel",
    channels: {
      Standard: {
        普货: standardBands([
          [5.4, 7.1],
          [5.4, 7],
          [5.4, 7],
          [5.4, 6.9],
          [5.4, 6.9],
        ]),
        特货: standardBands([
          [5.45, 7.5],
          [5.45, 7.5],
          [5.45, 7.5],
          [5.45, 7.7],
          [5.45, 7.8],
        ]),
        敏货: standardBands([
          [5.45, 8.1],
          [5.45, 8.1],
          [5.45, 8.1],
          [5.45, 8.1],
          [5.45, 8.1],
        ]),
      },
    },
  },
  {
    id: "italy",
    name: "意大利",
    currency: "EUR",
    source: "Excel",
    channels: {
      Standard: {
        普货: standardBands([
          [3.2, 7.7],
          [3.2, 7.5],
          [3.2, 7.5],
          [3.2, 7.5],
          [3.2, 7.5],
        ]),
        特货: standardBands([
          [3.4, 8.7],
          [3.2, 8.5],
          [3.1, 8.5],
          [3.1, 8.3],
          [3.1, 8.3],
        ]),
        敏货: standardBands([
          [3.4, 8.7],
          [3.3, 8.5],
          [3.3, 8.45],
          [3.3, 8.45],
          [3.3, 8.4],
        ]),
      },
    },
  },
  {
    id: "poland",
    name: "波兰",
    currency: "PLN",
    source: "图片",
    channels: {
      "Home Delivery": {
        普货: standardBands([
          [8.75, 26.25],
          [9.8, 27.35],
          [11.9, 27.35],
          [11.9, 30.5],
          [11.9, 33.65],
        ]),
        特货: standardBands([
          [9.05, 28.9],
          [10.15, 29.45],
          [12.35, 29.45],
          [12.35, 32.75],
          [12.35, 35.95],
        ]),
        敏货: standardBands([
          [9.05, 28.9],
          [10.15, 29.45],
          [12.35, 29.45],
          [12.35, 32.75],
          [12.35, 35.95],
        ]),
      },
      Pudo: {
        普货: standardBands([
          [15.65, 29.45],
          [15.65, 30],
          [15.65, 30],
          [12.35, 32.75],
          [12.35, 32.75],
        ]),
        特货: standardBands([
          [15.65, 29.45],
          [15.65, 30],
          [15.65, 30],
          [12.35, 32.75],
          [12.35, 32.75],
        ]),
        敏货: standardBands([
          [15.65, 29.45],
          [15.65, 30],
          [15.65, 30],
          [12.35, 32.75],
          [12.35, 32.75],
        ]),
      },
    },
  },
  {
    id: "netherlands",
    name: "荷兰",
    currency: "EUR",
    source: "图片",
    channels: {
      Standard: {
        普货: standardBands([
          [3.14, 7.67],
          [3.14, 7.67],
          [2.76, 6.65],
          [2.76, 6.26],
          [2.76, 6.26],
        ]),
        特货: standardBands(Array(5).fill([3.43, 7.6])),
        敏货: standardBands(Array(5).fill([3.43, 7.6])),
      },
    },
  },
  {
    id: "belgium",
    name: "比利时",
    currency: "EUR",
    source: "图片",
    channels: {
      Standard: {
        普货: standardBands([
          [3.02, 11.5],
          [3.02, 11.5],
          [2.76, 9.72],
          [2.76, 9.72],
          [2.76, 9.72],
        ]),
        特货: standardBands([
          [3.02, 12.64],
          [3.02, 12.64],
          [2.76, 10.48],
          [2.76, 10.48],
          [2.76, 10.48],
        ]),
        敏货: standardBands([
          [3.02, 12.64],
          [3.02, 12.64],
          [2.76, 10.48],
          [2.76, 10.48],
          [2.76, 10.48],
        ]),
      },
    },
  },
  {
    id: "austria",
    name: "奥地利",
    currency: "EUR",
    source: "图片",
    channels: {
      Standard: {
        普货: standardBands([
          [3.02, 9.72],
          [3.02, 9.72],
          [3.02, 7.92],
          [3.02, 7.92],
          [3.02, 7.92],
        ]),
        特货: standardBands([
          [3.02, 10.99],
          [3.02, 10.99],
          [3.02, 8.18],
          [3.02, 8.18],
          [3.02, 8.18],
        ]),
        敏货: standardBands([
          [3.02, 11.25],
          [3.02, 11.25],
          [3.02, 8.43],
          [3.02, 8.43],
          [3.02, 8.43],
        ]),
      },
    },
  },
  {
    id: "hungary",
    name: "匈牙利",
    currency: "HUF",
    source: "图片",
    channels: {
      Standard: {
        普货: standardBands([
          [982, 1909],
          [982, 1909],
          [982, 2181],
          [982, 2181],
          [982, 2181],
        ]),
        特货: standardBands([
          [982, 2000],
          [982, 2000],
          [982, 2272],
          [982, 2272],
          [982, 2272],
        ]),
        敏货: standardBands([
          [982, 2000],
          [982, 2000],
          [982, 2272],
          [982, 2272],
          [982, 2272],
        ]),
      },
    },
  },
  {
    id: "czechia",
    name: "捷克",
    currency: "CZK",
    source: "图片",
    channels: {
      "Home Delivery": {
        普货: standardBands([
          [45.5, 168.6],
          [50.2, 168.6],
          [50.2, 174.8],
          [56.1, 174.8],
          [56.1, 180.7],
        ]),
        特货: standardBands([
          [46.9, 168.6],
          [50.2, 171.5],
          [50.2, 177.7],
          [56.1, 177.7],
          [56.1, 180.7],
        ]),
        敏货: standardBands([
          [46.9, 168.6],
          [50.2, 171.5],
          [50.2, 177.7],
          [56.1, 177.7],
          [56.1, 180.7],
        ]),
      },
      Pudo: {
        普货: standardBands([
          [45.5, 168.6],
          [50.2, 168.6],
          [50.2, 174.8],
          [56.1, 174.8],
          [56.1, 180.7],
        ]),
        特货: standardBands([
          [44, 168.6],
          [46.9, 171.5],
          [46.9, 177.7],
          [56.1, 177.7],
          [56.1, 180.7],
        ]),
        敏货: standardBands([
          [44, 168.6],
          [46.9, 171.5],
          [46.9, 177.7],
          [56.1, 177.7],
          [56.1, 180.7],
        ]),
      },
    },
  },
  {
    id: "greece",
    name: "希腊",
    currency: "EUR",
    source: "图片",
    channels: {
      Standard: {
        普货: standardBands(Array(5).fill([2.38, 8.94])),
        特货: standardBands(Array(5).fill([2.38, 9.2])),
        敏货: standardBands(Array(5).fill([2.38, 9.58])),
      },
    },
  },
  {
    id: "portugal",
    name: "葡萄牙",
    currency: "EUR",
    source: "图片",
    channels: {
      Standard: {
        普货: standardBands([
          [3.3, 5.54],
          [3.3, 6.44],
          [3.3, 6.71],
          [3.3, 7.35],
          [3.3, 7.35],
        ]),
        特货: standardBands([
          [3.3, 5.68],
          [3.3, 6.57],
          [3.3, 6.83],
          [3.3, 7.47],
          [3.3, 7.47],
        ]),
        敏货: standardBands([
          [3.3, 5.68],
          [3.3, 6.57],
          [3.3, 6.83],
          [3.3, 7.47],
          [3.3, 7.47],
        ]),
      },
    },
  },
];

export const fallbackExchange = {
  date: "2026-07-10",
  cnyToLocal: {
    CZK: 3.1329,
    EUR: 0.12914,
    HUF: 46.027,
    JPY: 23.894,
    PLN: 0.56145,
  },
};

export const findDestination = (destinationId) =>
  destinations.find(({ id }) => id === destinationId);

export const calculateShipping = ({
  destinationId,
  channel,
  cargoType,
  grams,
}) => {
  const destination = findDestination(destinationId);
  if (!destination) {
    throw new Error("请选择有效目的地");
  }
  if (!Number.isInteger(grams) || grams < 1 || grams > 30000) {
    throw new Error("重量必须是 1–30,000 之间的整数克");
  }
  const rateBands = destination.channels[channel]?.[cargoType];
  if (!rateBands) {
    throw new Error("请选择有效的物流渠道和货物类型");
  }
  const selectedBand = rateBands.find(({ maxGrams }) => grams <= maxGrams);
  if (!selectedBand) {
    throw new Error("当前重量没有对应费率");
  }
  const weightCost = (selectedBand.perKg * grams) / 1000;
  return {
    destination,
    selectedBand,
    weightCost,
    localTotal: selectedBand.perParcel + weightCost,
  };
};
