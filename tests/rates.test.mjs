import assert from "node:assert/strict";
import test from "node:test";

import {
  calculateShipping,
  destinations,
  fallbackExchange,
} from "../js/rates.js";

test("includes all destinations from the spreadsheet and image", () => {
  assert.equal(destinations.length, 14);
  assert.deepEqual(
    new Set(destinations.map(({ currency }) => currency)),
    new Set(["JPY", "EUR", "PLN", "HUF", "CZK"]),
  );
});

test("every rate route covers the full range without invalid values", () => {
  for (const destination of destinations) {
    for (const cargoTypes of Object.values(destination.channels)) {
      for (const rateBands of Object.values(cargoTypes)) {
        assert.equal(rateBands.at(-1).maxGrams, 30000);
        let previousMaximum = 0;
        for (const rateBand of rateBands) {
          assert.ok(rateBand.maxGrams > previousMaximum);
          assert.ok(rateBand.perParcel >= 0);
          assert.ok(rateBand.perKg >= 0);
          previousMaximum = rateBand.maxGrams;
        }
      }
    }
  }
});

test("calculates the supplied Italy 300g example exactly", () => {
  const result = calculateShipping({
    destinationId: "italy",
    channel: "Standard",
    cargoType: "普货",
    grams: 300,
  });
  assert.equal(result.selectedBand.maxGrams, 300);
  assert.equal(result.selectedBand.perParcel, 3.2);
  assert.equal(result.weightCost, 2.31);
  assert.equal(result.localTotal, 5.51);
});

test("uses the next band at 301g", () => {
  const result = calculateShipping({
    destinationId: "italy",
    channel: "Standard",
    cargoType: "普货",
    grams: 301,
  });
  assert.equal(result.selectedBand.maxGrams, 500);
  assert.equal(result.selectedBand.perKg, 7.5);
  assert.equal(result.localTotal, 5.4575);
});

test("keeps Japan's 500g first band boundary", () => {
  const atBoundary = calculateShipping({
    destinationId: "japan",
    channel: "Standard",
    cargoType: "普货",
    grams: 500,
  });
  const afterBoundary = calculateShipping({
    destinationId: "japan",
    channel: "Standard",
    cargoType: "普货",
    grams: 501,
  });
  assert.equal(atBoundary.selectedBand.maxGrams, 500);
  assert.equal(afterBoundary.selectedBand.maxGrams, 1000);
});

test("rejects fractional grams and out-of-range weights", () => {
  const input = {
    destinationId: "italy",
    channel: "Standard",
    cargoType: "普货",
  };
  assert.throws(() => calculateShipping({ ...input, grams: 0 }));
  assert.throws(() => calculateShipping({ ...input, grams: 300.5 }));
  assert.throws(() => calculateShipping({ ...input, grams: 30001 }));
});

test("fallback exchange data supports every local currency", () => {
  const currencies = new Set(destinations.map(({ currency }) => currency));
  for (const currency of currencies) {
    assert.ok(fallbackExchange.cnyToLocal[currency] > 0);
  }
});
