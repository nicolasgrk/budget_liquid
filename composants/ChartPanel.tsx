"use client";

import React, { useState } from "react";
import { Line, Doughnut, Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale, LinearScale, PointElement, LineElement,
  Title, Tooltip, Legend, ArcElement, BarElement, Filler
} from "chart.js";

ChartJS.register(
  CategoryScale, LinearScale, PointElement, LineElement,
  ArcElement, BarElement, Title, Tooltip, Legend, Filler
);

export default function ChartPanel() {
  const [activeChart, setActiveChart] =
    useState<"evolution" | "expenses" | "cashflow">("evolution");

  const evolutionData = {
    labels: ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug"],
    datasets: [{
      label: "Total Balance",
      data: [18000,19500,21000,20500,22000,23500,24000,24819],
      borderColor: "rgba(192,132,252,1)",
      backgroundColor: "rgba(192,132,252,0.1)",
      fill: true, tension: 0.4,
    }]
  };

  const expensesData = {
    labels: ["Food","Transport","Shopping","Bills","Entertainment"],
    datasets: [{
      data: [450,220,850,600,310],
      backgroundColor: ["#fb923c","#3b82f6","#ec4899","#8b5cf6","#10b981"],
      borderWidth: 0
    }]
  };

  const cashflowData = {
    labels: ["Week 1","Week 2","Week 3","Week 4"],
    datasets: [
      { label: "Income", data: [0,3500,0,0], backgroundColor: "#10b981" },
      { label: "Expenses", data: [800,1200,500,930], backgroundColor: "#ef4444" }
    ]
  };

  const chartOptions: any = {
    responsive: true, maintainAspectRatio: false,
    plugins: { legend: { display: false, labels: { color: "#fff" } }, tooltip: { titleColor: "#fff", bodyColor: "#fff" } },
    scales: {
      x: { ticks: { color: "#fff" }, grid: { color: "rgba(255,255,255,0.1)" } },
      y: { ticks: { color: "#fff" }, grid: { color: "rgba(255,255,255,0.1)" } },
    },
  };

  return (
    <div className="glass-panel rounded-2xl p-4 sm:p-6 h-[28rem] flex flex-col">
      <div className="mb-4">
          <p className="text-sm text-muted">Total Balance</p>
          <p className="text-4xl font-bold">$24,819.72</p>

          {/* Segmented control sous le titre */}
          <div className="mt-4 flex justify-center sm:justify-start">
            <fieldset className="segmented glass-panel w-full sm:w-auto">
              <legend className="sr-only">Choisir </legend>

              <label className="segmented__opt">
                <input
                  className="segmented__input"
                  type="radio"
                  name="chart"
                  value="evolution"
                  c-option="1"
                  checked={activeChart === "evolution"}
                  onChange={() => setActiveChart("evolution")}
                />
                Evolution
              </label>

              <label className="segmented__opt">
                <input
                  className="segmented__input"
                  type="radio"
                  name="chart"
                  value="expenses"
                  c-option="2"
                  checked={activeChart === "expenses"}
                  onChange={() => setActiveChart("expenses")}
                />
                Expenses
              </label>

              <label className="segmented__opt">
                <input
                  className="segmented__input"
                  type="radio"
                  name="chart"
                  value="cashflow"
                  c-option="3"
                  checked={activeChart === "cashflow"}
                  onChange={() => setActiveChart("cashflow")}
                />
                Cash Flow
              </label>
            </fieldset>
          </div>
        </div>

      <div className="mt-3 flex-1">
        {activeChart === "evolution" && <Line     options={chartOptions} data={evolutionData} />}
        {activeChart === "expenses"  && <Doughnut options={chartOptions} data={expensesData}  />}
        {activeChart === "cashflow"  && <Bar      options={chartOptions} data={cashflowData}  />}
      </div>
    </div>
  );
}
