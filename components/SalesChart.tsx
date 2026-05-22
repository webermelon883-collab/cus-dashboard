"use client";

import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const data = [
  { month: "Nov", revenue: 62000, sales: 42 },
  { month: "Dec", revenue: 73000, sales: 54 },
  { month: "Jan", revenue: 68000, sales: 47 },
  { month: "Feb", revenue: 81100, sales: 60 },
  { month: "Mar", revenue: 90000, sales: 75 },
  { month: "Apr", revenue: 98500, sales: 82 }
];

export default function SalesChart() {
  return (
    <div className="chart-wrapper">
      <ResponsiveContainer width="100%" height={320}>
        <AreaChart data={data} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
          <defs>
            <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#4f46e5" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="#e5e7eb" strokeDasharray="3 3" />
          <XAxis dataKey="month" tickLine={false} axisLine={false} />
          <YAxis tickFormatter={(value) => `$${value / 1000}k`} tickLine={false} axisLine={false} />
          <Tooltip formatter={(value: number) => [`$${value.toLocaleString()}`, "Revenue"]} />
          <Area type="monotone" dataKey="revenue" stroke="#4f46e5" fill="url(#revenueGradient)" strokeWidth={2} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
