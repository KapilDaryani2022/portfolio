"use client";
import { useState } from "react";

type Lot = { qty: string; price: string };

const formatMoney = (value: number) =>
  `₹${value.toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;

const toNumber = (value: string) => {
  const parsed = parseFloat(value);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
};

const totals = (lots: Lot[]) =>
  lots.reduce(
    (acc, lot) => {
      const qty = toNumber(lot.qty);
      const price = toNumber(lot.price);
      if (!qty || !price) return acc;
      return { shares: acc.shares + qty, invested: acc.invested + qty * price };
    },
    { shares: 0, invested: 0 }
  );

export default function StockAverageCalculator() {
  const [lots, setLots] = useState<Lot[]>([
    { qty: "10", price: "250" },
    { qty: "15", price: "210" },
  ]);
  const [planned, setPlanned] = useState<Lot>({ qty: "", price: "" });

  const current = totals(lots);
  const average = current.shares ? current.invested / current.shares : 0;

  const withPlanned = totals([...lots, planned]);
  const newAverage = withPlanned.shares ? withPlanned.invested / withPlanned.shares : 0;
  const hasPlanned = toNumber(planned.qty) > 0 && toNumber(planned.price) > 0;
  const change = newAverage - average;

  const updateLot = (index: number, field: keyof Lot, value: string) => {
    setLots((prev) => prev.map((lot, i) => (i === index ? { ...lot, [field]: value } : lot)));
  };

  return (
    <div className="tool-demo stock-calc">
      <div className="tool-demo__head">
        <p>Try it</p>
        <span>Live calculator</span>
      </div>

      <div className="stock-calc__rows">
        <div className="stock-calc__labels">
          <span>Qty</span>
          <span>Buy price (₹)</span>
          <span />
        </div>
        {lots.map((lot, index) => (
          <div className="stock-calc__row" key={index}>
            <input
              type="number"
              inputMode="decimal"
              min="0"
              step="any"
              aria-label={`Quantity for buy ${index + 1}`}
              value={lot.qty}
              onChange={(e) => updateLot(index, "qty", e.target.value)}
            />
            <input
              type="number"
              inputMode="decimal"
              min="0"
              step="any"
              aria-label={`Price for buy ${index + 1}`}
              value={lot.price}
              onChange={(e) => updateLot(index, "price", e.target.value)}
            />
            <button
              type="button"
              className="stock-calc__remove"
              aria-label={`Remove buy ${index + 1}`}
              disabled={lots.length === 1}
              onClick={() => setLots((prev) => prev.filter((_, i) => i !== index))}
            >
              ×
            </button>
          </div>
        ))}
        <button
          type="button"
          className="stock-calc__add"
          onClick={() => setLots((prev) => [...prev, { qty: "", price: "" }])}
        >
          + Add buy
        </button>
      </div>

      <div className="stock-calc__result">
        <div>
          <span>Total shares</span>
          <strong>{current.shares.toLocaleString("en-IN")}</strong>
        </div>
        <div>
          <span>Invested</span>
          <strong>{formatMoney(current.invested)}</strong>
        </div>
        <div className="highlight">
          <span>Average price</span>
          <strong>{formatMoney(average)}</strong>
        </div>
      </div>

      <div className="stock-calc__plan">
        <p>What if I buy more?</p>
        <div className="stock-calc__row">
          <input
            type="number"
            inputMode="decimal"
            min="0"
            step="any"
            placeholder="Qty"
            aria-label="Planned quantity"
            value={planned.qty}
            onChange={(e) => setPlanned((prev) => ({ ...prev, qty: e.target.value }))}
          />
          <input
            type="number"
            inputMode="decimal"
            min="0"
            step="any"
            placeholder="Price"
            aria-label="Planned price"
            value={planned.price}
            onChange={(e) => setPlanned((prev) => ({ ...prev, price: e.target.value }))}
          />
        </div>
        {hasPlanned && (
          <p className="stock-calc__new">
            New average <strong>{formatMoney(newAverage)}</strong>
            <em className={change <= 0 ? "down" : "up"}>
              {change <= 0 ? "▼" : "▲"} {formatMoney(Math.abs(change))}
            </em>
          </p>
        )}
      </div>
    </div>
  );
}
