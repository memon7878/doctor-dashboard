import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

const data = [
  { doctor: "Dr A", appointments: 10 },
  { doctor: "Dr B", appointments: 15 },
  { doctor: "Dr C", appointments: 20 },
];

function BarChartComponent() {
  return (
    <div style={{ width: "32%", height: 300, background: "#fff", padding: 20, borderRadius: 10 }}>
      <h3>Appointments Per Doctor</h3>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <CartesianGrid stroke="#ccc" />
          <XAxis dataKey="doctor" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="appointments" fill="#82ca9d" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default BarChartComponent;
