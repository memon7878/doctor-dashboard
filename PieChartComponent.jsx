import React from "react";
import {
  PieChart,
  Pie,
  Tooltip,
  Cell,
  ResponsiveContainer,
} from "recharts";

const data = [
  { name: "Male", value: 60 },
  { name: "Female", value: 40 },
];

const COLORS = ["#0088FE", "#FF8042"];

function PieChartComponent() {
  return (
    <div style={{ width: "32%", height: 300, background: "#fff", padding: 20, borderRadius: 10 }}>
      <h3>Gender Ratio</h3>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            outerRadius={100}
            fill="#8884d8"
            label
          >
            {data.map((entry, index) => (
              <Cell key={index} fill={COLORS[index]} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

export default PieChartComponent;
