import React from "react";
import { Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend
);

const PieChart = ({ transactions }) => {

  if (!transactions || transactions.length === 0) {
    return (
      <div
        style={{
          background: "white",
          padding: "20px",
          marginTop: "20px",
          textAlign: "center",
        }}
      >
        No Data Available
      </div>
    );
  }

  const categories = {};

  transactions.forEach((item) => {
    categories[item.category] =
      (categories[item.category] || 0) +
      Number(item.amount);
  });

  const data = {
    labels: Object.keys(categories),
    datasets: [
      {
        label: "Expenses",
        data: Object.values(categories),
        backgroundColor: [
          "#FF6384",
          "#36A2EB",
          "#FFCE56",
          "#4BC0C0",
          "#9966FF",
          "#FF9F40",
        ],
      },
    ],
  };

  return (
    <div
      style={{
        width: "500px",
        background: "white",
        padding: "20px",
        borderRadius: "10px",
        margin: "20px auto",
      }}
    >
      <h3
        style={{
          textAlign: "center",
          marginBottom: "20px",
        }}
      >
        Expense Distribution
      </h3>

      <Pie data={data} />
    </div>
  );
};

export default PieChart;