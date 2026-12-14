
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend,
  BarChart,
  Bar,
} from "recharts";

import { FaChartPie } from "react-icons/fa6";

const monthlyData = [
  { month: "Jan", income: 17000, expense: 9000 },
  { month: "Feb", income: 27000, expense: 16000 },
  { month: "Mar", income: 20000, expense: 11000 },
  { month: "Apr", income: 26000, expense: 10000 },
  { month: "May", income: 32000, expense: 16000 },
  { month: "Jun", income: 26000, expense: 13000 },
];

const categoryData = [
  { name: "Food", value: 3000, color: "#3B82F6" },
  { name: "Shopping", value: 4500, color: "#FCA5A5" },
  { name: "Travel", value: 2000, color: "#FDE68A" },
  { name: "Bills", value: 1500, color: "#A855F7" },
  { name: "Other", value: 1500, color: "#20C997" },
];

const weeklyData = [
  { day: "Mon", amount: 1200 },
  { day: "Tue", amount: 800 },
  { day: "Wed", amount: 1800 },
  { day: "Thu", amount: 1000 },
  { day: "Fri", amount: 2200 },
  { day: "Sat", amount: 1600 },
  { day: "Sun", amount: 900 },
];

const tooltipStyle = {
  backgroundColor: "#181A2D",
  border: "1px solid #343750",
  borderRadius: "10px",
  color: "#fff",
};

const AnalyticsCharts = () => {
  return (
    <>
      {/* Income vs Expenses */}
      <div className="bg-[#131528] border border-gray-800 rounded-2xl p-5 mb-5">
        <div className="flex justify-between items-center mb-5">
          <div>
            <h2 className="font-semibold text-lg">
              Income vs Expenses
            </h2>
            <p className="text-gray-500 text-sm">
              Monthly financial comparison
            </p>
          </div>

          <FaChartPie className="text-[#7B4EF9] text-xl" />
        </div>

        <div className="w-full h-75">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={monthlyData}>
              <defs>
                <linearGradient
                  id="analyticsIncome"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop
                    offset="0%"
                    stopColor="#20C997"
                    stopOpacity={0.3}
                  />
                  <stop
                    offset="100%"
                    stopColor="#20C997"
                    stopOpacity={0.02}
                  />
                </linearGradient>

                <linearGradient
                  id="analyticsExpense"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop
                    offset="0%"
                    stopColor="#E05285"
                    stopOpacity={0.3}
                  />
                  <stop
                    offset="100%"
                    stopColor="#E05285"
                    stopOpacity={0.02}
                  />
                </linearGradient>
              </defs>

              <CartesianGrid
                stroke="#292D43"
                strokeDasharray="3 3"
              />

              <XAxis
                dataKey="month"
                stroke="#A5A8C3"
                tickLine={false}
                axisLine={false}
              />

              <YAxis
                stroke="#A5A8C3"
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) => `${value / 1000}k`}
              />

              <Tooltip contentStyle={tooltipStyle} />

              <Area
                type="monotone"
                dataKey="income"
                stroke="#20C997"
                fill="url(#analyticsIncome)"
                strokeWidth={3}
              />

              <Area
                type="monotone"
                dataKey="expense"
                stroke="#E05285"
                fill="url(#analyticsExpense)"
                strokeWidth={3}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bottom Analytics */}
      <div className="grid grid-cols-2 gap-5">
        {/* Expense Breakdown */}
        <div className="bg-[#131528] border border-gray-800 rounded-2xl p-5">
          <h2 className="font-semibold text-lg">
            Expense Breakdown
          </h2>
          <p className="text-gray-500 text-sm">
            Spending by category
          </p>

          <div className="h-65 w-full mt-3">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={65}
                  outerRadius={95}
                  paddingAngle={4}
                >
                  {categoryData.map((item) => (
                    <Cell
                      key={item.name}
                      fill={item.color}
                    />
                  ))}
                </Pie>

                <Tooltip contentStyle={tooltipStyle} />

                <Legend
                  formatter={(value) => (
                    <span className="text-gray-300 text-sm">
                      {value}
                    </span>
                  )}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Weekly Spending */}
        <div className="bg-[#131528] border border-gray-800 rounded-2xl p-5">
          <h2 className="font-semibold text-lg">
            Weekly Spending
          </h2>
          <p className="text-gray-500 text-sm">
            Your daily expenses
          </p>

          <div className="h-65 w-full mt-3">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyData}>
                <CartesianGrid
                  stroke="#292D43"
                  strokeDasharray="3 3"
                  vertical={false}
                />

                <XAxis
                  dataKey="day"
                  stroke="#A5A8C3"
                  tickLine={false}
                  axisLine={false}
                />

                <YAxis
                  stroke="#A5A8C3"
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(value) => `${value / 1000}k`}
                />

                <Tooltip contentStyle={tooltipStyle} />

                <Bar
                  dataKey="amount"
                  fill="#7B4EF9"
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </>
  );
};

export default AnalyticsCharts;
