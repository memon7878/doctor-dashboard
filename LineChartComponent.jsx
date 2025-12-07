import React from "react";
import {
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { month: "Jan", patients: 30 },
  { month: "Feb", patients: 45 },
  { month: "Mar", patients: 60 },
  { month: "Apr", patients: 80 },
  { month: "May", patients: 70 },
];

function LineChartComponent() {
  return (
    <div style={{ width: "32%", height: 300, background: "#fff", padding: 20, borderRadius: 10 }}>
      <h3>Patients Growth</h3>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <Line type="monotone" dataKey="patients" stroke="#8884d8" strokeWidth={3} />
          <CartesianGrid stroke="#ccc" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default LineChartComponent;
